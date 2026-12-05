"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { HERO_WEIGHT_CONFIG, MEDIA_QUERIES } from "@/constant";
import { useIntroStore } from "@/stores/intro-store";
import { useMenuStore } from "@/stores/menu-store";

gsap.registerPlugin(SplitText);

interface WeightCharState {
  el: HTMLElement;
  baseWeight: number;
  activeWeight: number;
  currentWeight: number;
  targetWeight: number;
  renderedWeight: number;
  centerX: number;
  centerY: number;
}

interface UseWeightProximityOptions {
  containerRef: RefObject<HTMLElement | null>;
  headlineRef: RefObject<HTMLElement | null>;
}

function cacheCharCenters(items: WeightCharState[]) {
  for (const item of items) {
    if (item.renderedWeight !== item.baseWeight) {
      item.el.style.fontWeight = String(item.baseWeight);
    }
  }

  const scrollX = window.scrollX;
  const scrollY = window.scrollY;

  for (const item of items) {
    const rect = item.el.getBoundingClientRect();
    item.centerX = rect.left + rect.width / 2 + scrollX;
    item.centerY = rect.top + rect.height / 2 + scrollY;
  }

  for (const item of items) {
    if (item.renderedWeight !== item.baseWeight) {
      item.el.style.fontWeight = String(item.renderedWeight);
    }
  }
}

export function useWeightProximity({
  containerRef,
  headlineRef,
}: UseWeightProximityOptions) {
  const hasPlayed = useIntroStore((state) => state.hasPlayed);

  useEffect(() => {
    if (!hasPlayed) return;

    const container = containerRef.current;
    const headline = headlineRef.current;
    if (!container || !headline) return;

    if (
      window.matchMedia(MEDIA_QUERIES.reducedMotion).matches ||
      !window.matchMedia(MEDIA_QUERIES.finePointerHover).matches
    ) {
      return;
    }

    let cancelled = false;
    let split: SplitText | null = null;
    let resizeTimer: number | null = null;
    let items: WeightCharState[] = [];
    let isTickerActive = false;

    const onTick = () => {
      if (useMenuStore.getState().isActive) {
        for (const item of items) {
          item.targetWeight = item.baseWeight;
        }
      }

      const dt = Math.min(
        gsap.ticker.deltaRatio(),
        HERO_WEIGHT_CONFIG.maxDeltaRatio
      );
      const factor = 1 - Math.pow(1 - HERO_WEIGHT_CONFIG.smoothing, dt);

      for (const item of items) {
        const diff = item.targetWeight - item.currentWeight;
        if (Math.abs(diff) < HERO_WEIGHT_CONFIG.snapEpsilon) {
          item.currentWeight = item.targetWeight;
        } else {
          item.currentWeight += diff * factor;
        }

        const rounded = Math.round(item.currentWeight);
        if (rounded !== item.renderedWeight) {
          item.renderedWeight = rounded;
          item.el.style.fontWeight = String(rounded);
        }
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (useMenuStore.getState().isActive) return;

      const pointerX = event.clientX + window.scrollX;
      const pointerY = event.clientY + window.scrollY;

      for (const item of items) {
        const distance = Math.hypot(
          pointerX - item.centerX,
          pointerY - item.centerY
        );
        const proximity = Math.max(
          0,
          Math.min(1, 1 - distance / HERO_WEIGHT_CONFIG.radiusPx)
        );
        item.targetWeight =
          item.baseWeight + (item.activeWeight - item.baseWeight) * proximity;
      }
    };

    const handleMouseLeave = () => {
      for (const item of items) {
        item.targetWeight = item.baseWeight;
      }
    };

    const handleResize = () => {
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      resizeTimer = window.setTimeout(() => {
        if (cancelled || items.length === 0) return;
        cacheCharCenters(items);
      }, HERO_WEIGHT_CONFIG.resizeDebounceMs);
    };

    const fontsReady = document.fonts
      ? document.fonts.ready
      : Promise.resolve();

    void fontsReady.then(() => {
      if (cancelled) return;

      const segments = Array.from(
        headline.querySelectorAll<HTMLElement>(
          HERO_WEIGHT_CONFIG.segmentSelector
        )
      );
      const splitTarget = segments.length > 0 ? segments : headline;

      split = SplitText.create(splitTarget, {
        type: "lines,words,chars",
        charsClass: HERO_WEIGHT_CONFIG.charClass,
        aria: "none",
      });

      const chars = split.chars as HTMLElement[];
      items = chars.map((el) => {
        const group = el.closest<HTMLElement>(
          `[${HERO_WEIGHT_CONFIG.baseWeightAttr}]`
        );
        const rawWeight = group?.getAttribute(
          HERO_WEIGHT_CONFIG.baseWeightAttr
        );
        const baseWeight =
          rawWeight === String(HERO_WEIGHT_CONFIG.lightWeight)
            ? HERO_WEIGHT_CONFIG.lightWeight
            : HERO_WEIGHT_CONFIG.heavyWeight;
        const activeWeight =
          baseWeight === HERO_WEIGHT_CONFIG.heavyWeight
            ? HERO_WEIGHT_CONFIG.lightWeight
            : HERO_WEIGHT_CONFIG.heavyWeight;

        return {
          el,
          baseWeight,
          activeWeight,
          currentWeight: baseWeight,
          targetWeight: baseWeight,
          renderedWeight: baseWeight,
          centerX: 0,
          centerY: 0,
        };
      });

      cacheCharCenters(items);

      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseleave", handleMouseLeave);
      window.addEventListener("resize", handleResize);
      gsap.ticker.add(onTick);
      isTickerActive = true;
    });

    return () => {
      cancelled = true;
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
      if (isTickerActive) {
        gsap.ticker.remove(onTick);
      }
      split?.revert();
      items = [];
    };
  }, [hasPlayed, containerRef, headlineRef]);
}
