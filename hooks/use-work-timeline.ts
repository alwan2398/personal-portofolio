"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import {
  MEDIA_QUERIES,
  WORK_ANIMATION_CONFIG,
  type Language,
} from "@/constant";
import { getLenisInstance } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger, SplitText);

interface UseWorkTimelineOptions {
  headingBlockRef: RefObject<HTMLDivElement | null>;
  headingTextRef: RefObject<HTMLSpanElement | null>;
  subtitleRef: RefObject<HTMLParagraphElement | null>;
  stageRef: RefObject<HTMLDivElement | null>;
  language: Language;
}

function subscribeCanHover(onStoreChange: () => void) {
  const query = window.matchMedia(MEDIA_QUERIES.finePointerHover);
  query.addEventListener("change", onStoreChange);
  return () => query.removeEventListener("change", onStoreChange);
}

function getCanHoverSnapshot() {
  return window.matchMedia(MEDIA_QUERIES.finePointerHover).matches;
}

function getCanHoverServerSnapshot() {
  return false;
}

export function useWorkTimeline({
  headingBlockRef,
  headingTextRef,
  subtitleRef,
  stageRef,
  language,
}: UseWorkTimelineOptions) {
  const canHover = useSyncExternalStore(
    subscribeCanHover,
    getCanHoverSnapshot,
    getCanHoverServerSnapshot
  );
  const [isPinnedMode, setIsPinnedMode] = useState(false);
  const [cardsLanded, setCardsLanded] = useState(true);

  const pinTriggerRef = useRef<ScrollTrigger | null>(null);

  const ensureCardVisible = useCallback((cardIndex: number) => {
    const pinTrigger = pinTriggerRef.current;
    if (!pinTrigger) return;

    const cardLandedProgress =
      WORK_ANIMATION_CONFIG.cardScaleStart +
      cardIndex * WORK_ANIMATION_CONFIG.cardScaleStagger +
      WORK_ANIMATION_CONFIG.cardScaleDuration;

    if (pinTrigger.progress >= cardLandedProgress - 0.01) return;

    const targetScrollY =
      pinTrigger.start +
      (pinTrigger.end - pinTrigger.start) * Math.min(1, cardLandedProgress + 0.01);

    window.scrollTo(0, targetScrollY);
    const lenis = getLenisInstance();
    if (lenis) {
      lenis.scrollTo(targetScrollY, { immediate: true, force: true });
    }
    ScrollTrigger.update();
  }, []);

  useEffect(() => {
    const headingBlock = headingBlockRef.current;
    const headingText = headingTextRef.current;
    const subtitle = subtitleRef.current;
    const stage = stageRef.current;
    if (!headingBlock || !headingText || !subtitle || !stage) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktopPin: WORK_ANIMATION_CONFIG.desktopPinQuery,
        reducedMotion: MEDIA_QUERIES.reducedMotion,
      },
      (context) => {
        const { desktopPin, reducedMotion } = context.conditions ?? {};
        let cancelled = false;
        let headingSplit: SplitText | null = null;
        let headingTrigger: ScrollTrigger | null = null;

        if (!reducedMotion) {
          const fontsReady = document.fonts
            ? document.fonts.ready
            : Promise.resolve();

          void fontsReady.then(() => {
            if (cancelled) return;

            headingSplit = SplitText.create(headingText, {
              type: "chars",
              mask: "chars",
              aria: "none",
            });

            gsap.set(headingSplit.chars, { yPercent: 105 });
            gsap.set(subtitle, {
              y: WORK_ANIMATION_CONFIG.subtitleOffsetY,
              opacity: 0,
            });

            const headingTl = gsap.timeline({ paused: true });
            headingTl
              .to(headingSplit.chars, {
                yPercent: 0,
                duration: WORK_ANIMATION_CONFIG.headingCharDuration,
                stagger: WORK_ANIMATION_CONFIG.headingCharStagger,
                ease: WORK_ANIMATION_CONFIG.headingEase,
              })
              .to(
                subtitle,
                {
                  y: 0,
                  opacity: 1,
                  duration: WORK_ANIMATION_CONFIG.subtitleDuration,
                  ease: WORK_ANIMATION_CONFIG.headingEase,
                },
                "-=0.35"
              );

            headingTrigger = ScrollTrigger.create({
              trigger: headingBlock,
              start: WORK_ANIMATION_CONFIG.headingTriggerStart,
              once: true,
              onEnter: () => headingTl.play(),
            });

            if (
              headingTrigger.progress > 0 ||
              headingBlock.getBoundingClientRect().top <=
                window.innerHeight * 0.8
            ) {
              headingTl.progress(1);
            }
          });
        }

        const placeholders = Array.from(
          stage.querySelectorAll<HTMLElement>(
            WORK_ANIMATION_CONFIG.selectors.placeholder
          )
        );
        const initials = Array.from(
          stage.querySelectorAll<HTMLElement>(
            WORK_ANIMATION_CONFIG.selectors.initial
          )
        );
        const cardEntries = Array.from(
          stage.querySelectorAll<HTMLElement>(
            WORK_ANIMATION_CONFIG.selectors.cardEntry
          )
        );
        const cards = Array.from(
          stage.querySelectorAll<HTMLElement>(
            WORK_ANIMATION_CONFIG.selectors.cardMotion
          )
        );

        if (desktopPin && !reducedMotion) {
          setIsPinnedMode(true);

          const getOffscreenX = () =>
            window.innerWidth + WORK_ANIMATION_CONFIG.cardStartOffsetPaddingPx;

          const getFirstCardPeekX = (card: HTMLElement) => {
            const cardWidth = card.offsetWidth;
            const cardHeight = card.offsetHeight;
            const cardLeft =
              card.parentElement?.parentElement?.offsetLeft ?? 0;
            const scaleInset =
              cardWidth * ((1 - WORK_ANIMATION_CONFIG.cardStartScale) / 2);
            const rotationRad =
              (WORK_ANIMATION_CONFIG.cardStartRotationDeg * Math.PI) / 180;
            const rotationShift =
              cardHeight *
              WORK_ANIMATION_CONFIG.cardStartScale *
              0.5 *
              Math.sin(rotationRad);
            return (
              window.innerWidth -
              WORK_ANIMATION_CONFIG.firstCardPeekPx -
              cardLeft -
              scaleInset +
              rotationShift
            );
          };

          gsap.set(placeholders, {
            y: WORK_ANIMATION_CONFIG.placeholderOffsetY,
            opacity: 0,
          });
          gsap.set(initials, { scale: 0 });
          cards.forEach((card, index) => {
            gsap.set(card, {
              x: () =>
                index === 0 ? getFirstCardPeekX(card) : getOffscreenX(),
              rotation: WORK_ANIMATION_CONFIG.cardStartRotationDeg,
              scale: WORK_ANIMATION_CONFIG.cardStartScale,
            });
          });

          const firstCardEntry = cardEntries[0];
          const firstCard = cards[0];
          if (firstCardEntry && firstCard) {
            gsap.set(firstCardEntry, {
              x: () => getOffscreenX() - getFirstCardPeekX(firstCard),
            });
          }

          const enterTl = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: WORK_ANIMATION_CONFIG.enterStart,
              end: WORK_ANIMATION_CONFIG.enterEnd,
              scrub: WORK_ANIMATION_CONFIG.scrubDuration,
              invalidateOnRefresh: true,
            },
          });

          enterTl
            .to(
              placeholders,
              {
                y: 0,
                opacity: 1,
                duration: WORK_ANIMATION_CONFIG.placeholderDuration,
                stagger: WORK_ANIMATION_CONFIG.placeholderStagger,
                ease: "none",
              },
              0
            )
            .to(
              initials,
              {
                scale: 1,
                duration: WORK_ANIMATION_CONFIG.initialDuration,
                stagger: WORK_ANIMATION_CONFIG.initialStagger,
                ease: "none",
              },
              WORK_ANIMATION_CONFIG.initialStart
            );

          if (firstCardEntry) {
            // Animate entry peek on the outer wrapper so enterTl and pinTl never compete on the same element.
            enterTl.to(
              firstCardEntry,
              {
                x: 0,
                duration: WORK_ANIMATION_CONFIG.firstCardPeekDuration,
                ease: "none",
              },
              WORK_ANIMATION_CONFIG.firstCardPeekStart
            );
          }

          const syncLanded = (progress: number) => {
            setCardsLanded(
              progress >= WORK_ANIMATION_CONFIG.landedProgressThreshold
            );
          };

          // Use pinType "transform" so scaling [data-page-wrapper] for the menu never shifts the pinned stage.
          const pinTl = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: WORK_ANIMATION_CONFIG.pinStart,
              end: WORK_ANIMATION_CONFIG.pinEnd,
              pin: true,
              pinType: "transform",
              scrub: WORK_ANIMATION_CONFIG.scrubDuration,
              invalidateOnRefresh: true,
              onUpdate: (self) => syncLanded(self.progress),
              onRefresh: (self) => syncLanded(self.progress),
            },
          });

          cards.forEach((card, index) => {
            const slideStart =
              WORK_ANIMATION_CONFIG.cardSlideStarts[index] ?? 0;

            pinTl.to(
              card,
              {
                x: 0,
                rotation: 0,
                duration: WORK_ANIMATION_CONFIG.cardSlideDuration,
                ease: "power2.out",
              },
              slideStart
            );

            pinTl.to(
              card,
              {
                scale: 1,
                duration: WORK_ANIMATION_CONFIG.cardScaleDuration,
                ease: "power2.out",
              },
              WORK_ANIMATION_CONFIG.cardScaleStart +
                index * WORK_ANIMATION_CONFIG.cardScaleStagger
            );
          });

          pinTl.to(
            {},
            { duration: WORK_ANIMATION_CONFIG.holdDuration },
            WORK_ANIMATION_CONFIG.holdStart
          );

          pinTriggerRef.current = pinTl.scrollTrigger ?? null;
          if (pinTriggerRef.current) {
            syncLanded(pinTriggerRef.current.progress);
          }
        } else {
          pinTriggerRef.current = null;
          setIsPinnedMode(false);
          setCardsLanded(true);
          gsap.set(placeholders, { display: "none" });

          if (!reducedMotion) {
            cards.forEach((card) => {
              gsap.fromTo(
                card,
                {
                  y: WORK_ANIMATION_CONFIG.fallbackFadeOffsetY,
                  opacity: 0,
                },
                {
                  y: 0,
                  opacity: 1,
                  duration: WORK_ANIMATION_CONFIG.fallbackFadeDuration,
                  ease: WORK_ANIMATION_CONFIG.headingEase,
                  scrollTrigger: {
                    trigger: card,
                    start: WORK_ANIMATION_CONFIG.fallbackStart,
                    once: true,
                  },
                }
              );
            });
          }
        }

        return () => {
          cancelled = true;
          pinTriggerRef.current = null;
          headingTrigger?.kill();
          headingSplit?.revert();
        };
      }
    );

    let refreshRafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            window.cancelAnimationFrame(refreshRafId);
            refreshRafId = window.requestAnimationFrame(() => {
              ScrollTrigger.refresh();
            });
          })
        : null;
    resizeObserver?.observe(stage);

    return () => {
      resizeObserver?.disconnect();
      window.cancelAnimationFrame(refreshRafId);
      mm.revert();
    };
  }, [headingBlockRef, headingTextRef, subtitleRef, stageRef, language]);

  return {
    canHover,
    isPinnedMode,
    cardsLanded,
    ensureCardVisible,
  };
}
