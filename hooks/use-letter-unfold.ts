"use client";

import {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_LETTER_CONFIG, MEDIA_QUERIES, type Language } from "@/constant";

gsap.registerPlugin(ScrollTrigger);

interface UseLetterUnfoldOptions {
  measureRef: RefObject<HTMLDivElement | null>;
  crease1Ref: RefObject<HTMLDivElement | null>;
  crease2Ref: RefObject<HTMLDivElement | null>;
  middlePanelRef: RefObject<HTMLDivElement | null>;
  bottomPanelRef: RefObject<HTMLDivElement | null>;
  middleShadeRef: RefObject<HTMLDivElement | null>;
  bottomShadeRef: RefObject<HTMLDivElement | null>;
  language: Language;
}

function subscribeReducedMotion(onStoreChange: () => void) {
  const query = window.matchMedia(MEDIA_QUERIES.reducedMotion);
  query.addEventListener("change", onStoreChange);
  return () => query.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(MEDIA_QUERIES.reducedMotion).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function useLetterUnfold({
  measureRef,
  crease1Ref,
  crease2Ref,
  middlePanelRef,
  bottomPanelRef,
  middleShadeRef,
  bottomShadeRef,
  language,
}: UseLetterUnfoldOptions) {
  const isReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [panelHeight, setPanelHeight] = useState(0);
  const [imageReadyCount, setImageReadyCount] = useState(0);

  const handleImageLoad = useCallback(() => {
    setImageReadyCount((count) => count + 1);
  }, []);

  useEffect(() => {
    if (isReducedMotion) return;

    const measureEl = measureRef.current;
    if (!measureEl) return;

    let cancelled = false;
    let resizeTimer: number | null = null;

    const updateHeight = () => {
      if (cancelled) return;
      // Use offsetHeight so an open menu's scale(0.5) on the page wrapper never halves the measurement.
      const height = measureEl.offsetHeight;
      if (height <= 0) return;

      const nextPanelHeight = Math.ceil(
        height / ABOUT_LETTER_CONFIG.panelCount
      );
      setPanelHeight((prev) =>
        prev === nextPanelHeight ? prev : nextPanelHeight
      );
    };

    const fontsReady = document.fonts
      ? document.fonts.ready
      : Promise.resolve();

    void fontsReady.then(() => {
      if (cancelled) return;
      window.requestAnimationFrame(() => {
        updateHeight();
        ScrollTrigger.refresh();
      });
    });

    const observer = new ResizeObserver(() => {
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      resizeTimer = window.setTimeout(() => {
        updateHeight();
        ScrollTrigger.refresh();
      }, ABOUT_LETTER_CONFIG.resizeDebounceMs);
    });
    observer.observe(measureEl);

    return () => {
      cancelled = true;
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      observer.disconnect();
    };
  }, [isReducedMotion, language, imageReadyCount, measureRef]);

  useEffect(() => {
    if (isReducedMotion || panelHeight <= 0) return;

    const crease1El = crease1Ref.current;
    const crease2El = crease2Ref.current;
    const middlePanel = middlePanelRef.current;
    const bottomPanel = bottomPanelRef.current;
    const middleShade = middleShadeRef.current;
    const bottomShade = bottomShadeRef.current;

    if (
      !crease1El ||
      !crease2El ||
      !middlePanel ||
      !bottomPanel ||
      !middleShade ||
      !bottomShade
    ) {
      return;
    }

    // Offset folded panels along negative Z so nested panels stay strictly behind Panel 1.
    gsap.set(middlePanel, {
      rotateX: ABOUT_LETTER_CONFIG.foldedAngleDeg,
      z: ABOUT_LETTER_CONFIG.middleFoldedZ,
    });
    gsap.set(bottomPanel, {
      rotateX: ABOUT_LETTER_CONFIG.foldedAngleDeg,
      z: ABOUT_LETTER_CONFIG.bottomFoldedZ,
    });
    gsap.set([middleShade, bottomShade], {
      opacity: ABOUT_LETTER_CONFIG.foldedShadeOpacity,
    });

    const fold1Tl = gsap.timeline({ paused: true });
    fold1Tl
      .to(
        middlePanel,
        {
          rotateX: ABOUT_LETTER_CONFIG.openAngleDeg,
          z: ABOUT_LETTER_CONFIG.openZ,
          duration: ABOUT_LETTER_CONFIG.unfoldDuration,
          ease: ABOUT_LETTER_CONFIG.unfoldEase,
        },
        0
      )
      .to(
        middleShade,
        {
          opacity: ABOUT_LETTER_CONFIG.openShadeOpacity,
          duration: ABOUT_LETTER_CONFIG.unfoldDuration,
          ease: ABOUT_LETTER_CONFIG.unfoldEase,
        },
        0
      );

    const fold2Tl = gsap.timeline({ paused: true });
    fold2Tl
      .to(
        bottomPanel,
        {
          rotateX: ABOUT_LETTER_CONFIG.openAngleDeg,
          z: ABOUT_LETTER_CONFIG.openZ,
          duration: ABOUT_LETTER_CONFIG.unfoldDuration,
          ease: ABOUT_LETTER_CONFIG.unfoldEase,
        },
        0
      )
      .to(
        bottomShade,
        {
          opacity: ABOUT_LETTER_CONFIG.openShadeOpacity,
          duration: ABOUT_LETTER_CONFIG.unfoldDuration,
          ease: ABOUT_LETTER_CONFIG.unfoldEase,
        },
        0
      );

    const trigger1 = ScrollTrigger.create({
      trigger: crease1El,
      start: ABOUT_LETTER_CONFIG.triggerStart,
      onEnter: () => fold1Tl.play(),
      onLeaveBack: () => fold1Tl.reverse(),
    });

    const trigger2 = ScrollTrigger.create({
      trigger: crease2El,
      start: ABOUT_LETTER_CONFIG.triggerStart,
      onEnter: () => fold2Tl.play(),
      onLeaveBack: () => fold2Tl.reverse(),
    });

    ScrollTrigger.refresh();

    if (
      trigger1.progress > 0 ||
      crease1El.getBoundingClientRect().top <= window.innerHeight * 0.75
    ) {
      fold1Tl.progress(1);
    }

    if (
      trigger2.progress > 0 ||
      crease2El.getBoundingClientRect().top <= window.innerHeight * 0.75
    ) {
      fold2Tl.progress(1);
    }

    return () => {
      trigger1.kill();
      trigger2.kill();
      fold1Tl.kill();
      fold2Tl.kill();
      gsap.set([middlePanel, bottomPanel], { clearProps: "transform" });
      gsap.set([middleShade, bottomShade], { clearProps: "opacity" });
    };
  }, [
    isReducedMotion,
    panelHeight,
    crease1Ref,
    crease2Ref,
    middlePanelRef,
    bottomPanelRef,
    middleShadeRef,
    bottomShadeRef,
  ]);

  return {
    isReducedMotion,
    panelHeight,
    totalHeight: panelHeight * ABOUT_LETTER_CONFIG.panelCount,
    handleImageLoad,
  };
}
