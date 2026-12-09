"use client";

import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CARD_STACK_ANIMATION_CONFIG,
  TRANSITION_GRID_CONFIG,
  type Language,
} from "@/constant";

gsap.registerPlugin(ScrollTrigger);

interface UseCardStackOptions {
  stageRef: RefObject<HTMLDivElement | null>;
  language: Language;
}

type CardDensity = "normal" | "tight" | "compact";

function applyFrontInteractivity(
  items: HTMLElement[],
  frontIndex: number,
  options?: { setWillChange?: boolean }
) {
  items.forEach((item, index) => {
    const isFront = index === frontIndex;
    if (
      !isFront &&
      document.activeElement instanceof HTMLElement &&
      item.contains(document.activeElement)
    ) {
      document.activeElement.blur();
    }
    item.inert = !isFront;
    item.style.pointerEvents = isFront ? "auto" : "none";
    item.setAttribute("aria-hidden", isFront ? "false" : "true");

    if (options?.setWillChange) {
      item.style.willChange =
        isFront || index === frontIndex + 1 ? "transform" : "";
    }
  });
}

export function useCardStack({ stageRef, language }: UseCardStackOptions) {
  const hasMountedRef = useRef(false);
  const syncHeightRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const mm = gsap.matchMedia();

    mm.add(CARD_STACK_ANIMATION_CONFIG.desktopQuery, () => {
      const items = Array.from(
        stage.querySelectorAll<HTMLElement>(
          CARD_STACK_ANIMATION_CONFIG.selectors.item
        )
      );
      const cards = Array.from(
        stage.querySelectorAll<HTMLElement>(
          CARD_STACK_ANIMATION_CONFIG.selectors.card
        )
      );
      if (items.length === 0) return;

      const cardCount = items.length;
      const segmentSize = 1 / cardCount;
      let cancelled = false;
      let lastFrontIndex = -1;

      const measureCardsAtDensity = (density: CardDensity): number => {
        stage.dataset.cardDensity = density;
        stage.style.removeProperty("--deck-card-height");
        let tallest = 0;
        for (const card of cards) {
          tallest = Math.max(tallest, card.offsetHeight);
        }
        return Math.ceil(tallest);
      };

      const syncCardHeights = () => {
        if (cards.length === 0) return;
        const cap = Math.min(
          CARD_STACK_ANIMATION_CONFIG.maxCardHeightPx,
          Math.max(
            CARD_STACK_ANIMATION_CONFIG.minCardHeightCapPx,
            window.innerHeight -
              CARD_STACK_ANIMATION_CONFIG.viewportHeightReservePx
          )
        );

        let height = measureCardsAtDensity("normal");
        if (height > cap) {
          height = measureCardsAtDensity("tight");
        }
        if (height > cap) {
          height = measureCardsAtDensity("compact");
        }

        stage.style.setProperty("--deck-card-height", `${height}px`);
      };

      syncHeightRef.current = syncCardHeights;

      const applyDeckState = (rawProgress: number) => {
        const progress = gsap.utils.clamp(0, 1, rawProgress);
        const activeIndex = Math.min(
          Math.floor(progress / segmentSize),
          cardCount - 1
        );
        const rawSegment = (progress - activeIndex * segmentSize) / segmentSize;
        const segmentProgress = gsap.utils.clamp(0, 1, rawSegment);
        const isAllExited =
          activeIndex === cardCount - 1 &&
          segmentProgress >= CARD_STACK_ANIMATION_CONFIG.exitCompleteEpsilon;
        // Hand interactivity to the incoming card once the exiting card clears the lower button area.
        const interactiveIndex = isAllExited
          ? cardCount
          : segmentProgress >= CARD_STACK_ANIMATION_CONFIG.frontHandoffProgress
            ? activeIndex + 1
            : activeIndex;
        const stageHeight = stage.offsetHeight || window.innerHeight;
        const exitY = -Math.round(
          stageHeight * CARD_STACK_ANIMATION_CONFIG.exitYStageFactor
        );

        stage.dataset.activeCardIndex = String(interactiveIndex);

        if (interactiveIndex !== lastFrontIndex) {
          lastFrontIndex = interactiveIndex;
          applyFrontInteractivity(items, interactiveIndex, {
            setWillChange: true,
          });
        }

        items.forEach((item, index) => {
          if (index < activeIndex || (index === activeIndex && isAllExited)) {
            item.style.visibility = "hidden";
            item.style.transform = `translate3d(0, ${exitY}px, 0) rotateX(${CARD_STACK_ANIMATION_CONFIG.exitRotationXDeg}deg)`;
            return;
          }

          item.style.visibility = "";

          if (index === activeIndex) {
            if (
              segmentProgress <= CARD_STACK_ANIMATION_CONFIG.restProgressEpsilon
            ) {
              // Clear transform at rest so browser renders crisp native 2D text.
              item.style.transform = "";
            } else {
              const y = Math.round(exitY * segmentProgress);
              const rotX = Number(
                (
                  CARD_STACK_ANIMATION_CONFIG.exitRotationXDeg * segmentProgress
                ).toFixed(2)
              );
              item.style.transform = `translate3d(0, ${y}px, 0) rotateX(${rotX}deg)`;
            }
            return;
          }

          const behindIndex = index - activeIndex;
          const effectiveIndex = behindIndex - segmentProgress;
          const y = Math.round(
            CARD_STACK_ANIMATION_CONFIG.stackOffsetY * effectiveIndex
          );
          const scale = Number(
            (
              1 -
              CARD_STACK_ANIMATION_CONFIG.stackScaleStep * effectiveIndex
            ).toFixed(3)
          );

          if (y === 0 && scale === 1) {
            item.style.transform = "";
          } else {
            item.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`;
          }
        });
      };

      stage.dataset.stackPinnedMode = "true";
      syncCardHeights();
      applyDeckState(0);

      // Animate a scrubbed proxy with pinType "transform" so menu scaling never shifts the pinned stage.
      const proxy = { progress: 0 };
      const tween = gsap.to(proxy, {
        progress: 1,
        ease: "none",
        onUpdate: () => applyDeckState(proxy.progress),
        scrollTrigger: {
          trigger: stage,
          start: CARD_STACK_ANIMATION_CONFIG.pinStart,
          end: () =>
            `+=${cardCount * CARD_STACK_ANIMATION_CONFIG.scrollPerCardPercent}%`,
          pin: true,
          pinType: "transform",
          pinSpacing: true,
          scrub: CARD_STACK_ANIMATION_CONFIG.scrub,
          invalidateOnRefresh: true,
          refreshPriority: CARD_STACK_ANIMATION_CONFIG.refreshPriority,
          onRefresh: (self) => {
            lastFrontIndex = -1;
            proxy.progress = self.progress;
            applyDeckState(self.progress);
          },
        },
      });

      let refreshRaf = 0;
      const scheduleRefresh = () => {
        window.cancelAnimationFrame(refreshRaf);
        refreshRaf = window.requestAnimationFrame(() => {
          if (!cancelled) {
            syncCardHeights();
            ScrollTrigger.refresh();
          }
        });
      };

      const fontsReady = document.fonts
        ? document.fonts.ready
        : Promise.resolve();
      void fontsReady.then(scheduleRefresh);

      const images = Array.from(stage.querySelectorAll<HTMLImageElement>("img"));
      for (const img of images) {
        if (!img.complete) {
          img.addEventListener("load", scheduleRefresh, { once: true });
        }
      }

      let resizeTimer = 0;
      const handleResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(
          scheduleRefresh,
          CARD_STACK_ANIMATION_CONFIG.resizeDebounceMs
        );
      };
      const handlePageReturn = () => {
        lastFrontIndex = -1;
        scheduleRefresh();
      };
      window.addEventListener("resize", handleResize);
      window.addEventListener("pageshow", handlePageReturn);
      window.addEventListener(
        TRANSITION_GRID_CONFIG.settledEventName,
        handlePageReturn
      );

      scheduleRefresh();

      return () => {
        cancelled = true;
        window.cancelAnimationFrame(refreshRaf);
        window.clearTimeout(resizeTimer);
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("pageshow", handlePageReturn);
        window.removeEventListener(
          TRANSITION_GRID_CONFIG.settledEventName,
          handlePageReturn
        );
        for (const img of images) {
          img.removeEventListener("load", scheduleRefresh);
        }
        tween.scrollTrigger?.kill();
        tween.kill();

        syncHeightRef.current = null;
        delete stage.dataset.stackPinnedMode;
        delete stage.dataset.activeCardIndex;
        delete stage.dataset.cardDensity;
        stage.style.removeProperty("--deck-card-height");

        for (const item of items) {
          item.style.transform = "";
          item.style.visibility = "";
          item.style.willChange = "";
          item.style.pointerEvents = "";
          item.inert = false;
          item.removeAttribute("aria-hidden");
        }
      };
    });

    mm.add(CARD_STACK_ANIMATION_CONFIG.mobileQuery, () => {
      const items = Array.from(
        stage.querySelectorAll<HTMLElement>(
          CARD_STACK_ANIMATION_CONFIG.selectors.item
        )
      );
      if (items.length === 0) return;

      let cancelled = false;
      let lastMobileFrontIndex = -1;

      const syncMobileFront = () => {
        const thresholdY =
          window.innerHeight *
          CARD_STACK_ANIMATION_CONFIG.mobileFrontViewportRatio;
        let frontIndex = 0;

        items.forEach((item, index) => {
          if (item.getBoundingClientRect().top <= thresholdY) {
            frontIndex = index;
          }
        });

        stage.dataset.activeCardIndex = String(frontIndex);
        if (frontIndex !== lastMobileFrontIndex) {
          lastMobileFrontIndex = frontIndex;
          applyFrontInteractivity(items, frontIndex);
        }
      };

      const syncMobileCards = () => {
        const headerEl = document.querySelector<HTMLElement>(
          CARD_STACK_ANIMATION_CONFIG.selectors.header
        );
        const headerHeight =
          headerEl?.offsetHeight ||
          CARD_STACK_ANIMATION_CONFIG.mobileFallbackHeaderPx;
        const maxStickyHeight = Math.floor(
          window.innerHeight -
            headerHeight -
            CARD_STACK_ANIMATION_CONFIG.mobileStickyReservePx
        );

        for (const item of items) {
          const card = item.querySelector<HTMLElement>(
            CARD_STACK_ANIMATION_CONFIG.selectors.card
          );
          if (!card) continue;

          delete item.dataset.mobileClamped;
          delete item.dataset.mobileUnsticky;

          let cardHeight = card.offsetHeight;
          if (cardHeight > maxStickyHeight) {
            item.dataset.mobileClamped = "true";
            cardHeight = card.offsetHeight;
          }
          if (cardHeight > maxStickyHeight) {
            item.dataset.mobileUnsticky = "true";
          }
        }

        lastMobileFrontIndex = -1;
        syncMobileFront();
      };

      syncHeightRef.current = syncMobileCards;
      syncMobileCards();

      let refreshRaf = 0;
      const scheduleMobileSync = () => {
        window.cancelAnimationFrame(refreshRaf);
        refreshRaf = window.requestAnimationFrame(() => {
          if (!cancelled) {
            syncMobileCards();
          }
        });
      };

      let scrollRaf = 0;
      const handleScroll = () => {
        window.cancelAnimationFrame(scrollRaf);
        scrollRaf = window.requestAnimationFrame(() => {
          if (!cancelled) {
            syncMobileFront();
          }
        });
      };

      const fontsReady = document.fonts
        ? document.fonts.ready
        : Promise.resolve();
      void fontsReady.then(scheduleMobileSync);

      let resizeTimer = 0;
      const handleResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(
          scheduleMobileSync,
          CARD_STACK_ANIMATION_CONFIG.resizeDebounceMs
        );
      };
      const handleMobileReturn = () => {
        lastMobileFrontIndex = -1;
        scheduleMobileSync();
      };
      window.addEventListener("resize", handleResize);
      window.addEventListener("scroll", handleScroll, { passive: true });
      window.addEventListener("pageshow", handleMobileReturn);
      window.addEventListener(
        TRANSITION_GRID_CONFIG.settledEventName,
        handleMobileReturn
      );

      return () => {
        cancelled = true;
        syncHeightRef.current = null;
        window.cancelAnimationFrame(refreshRaf);
        window.cancelAnimationFrame(scrollRaf);
        window.clearTimeout(resizeTimer);
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("pageshow", handleMobileReturn);
        window.removeEventListener(
          TRANSITION_GRID_CONFIG.settledEventName,
          handleMobileReturn
        );
        delete stage.dataset.activeCardIndex;
        for (const item of items) {
          delete item.dataset.mobileClamped;
          delete item.dataset.mobileUnsticky;
          item.style.pointerEvents = "";
          item.inert = false;
          item.removeAttribute("aria-hidden");
        }
      };
    });

    return () => {
      mm.revert();
    };
  }, [stageRef]);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    let rafTwo = 0;
    const rafOne = window.requestAnimationFrame(() => {
      rafTwo = window.requestAnimationFrame(() => {
        syncHeightRef.current?.();
        ScrollTrigger.refresh();
      });
    });

    return () => {
      window.cancelAnimationFrame(rafOne);
      if (rafTwo) {
        window.cancelAnimationFrame(rafTwo);
      }
    };
  }, [language]);
}
