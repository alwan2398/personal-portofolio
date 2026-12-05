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

type FoldLabel =
  (typeof ABOUT_LETTER_CONFIG.labels)[keyof typeof ABOUT_LETTER_CONFIG.labels];

interface UseLetterUnfoldOptions {
  letterRef: RefObject<HTMLElement | null>;
  measureRef: RefObject<HTMLDivElement | null>;
  stageRef: RefObject<HTMLDivElement | null>;
  shadowRef: RefObject<HTMLDivElement | null>;
  middlePanelRef: RefObject<HTMLDivElement | null>;
  bottomPanelRef: RefObject<HTMLDivElement | null>;
  middleFrontShadeRef: RefObject<HTMLDivElement | null>;
  middleBackShadeRef: RefObject<HTMLDivElement | null>;
  bottomFrontShadeRef: RefObject<HTMLDivElement | null>;
  bottomBackShadeRef: RefObject<HTMLDivElement | null>;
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
  letterRef,
  measureRef,
  stageRef,
  shadowRef,
  middlePanelRef,
  bottomPanelRef,
  middleFrontShadeRef,
  middleBackShadeRef,
  bottomFrontShadeRef,
  bottomBackShadeRef,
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

    const letterEl = letterRef.current;
    const stageEl = stageRef.current;
    const shadowEl = shadowRef.current;
    const middlePanel = middlePanelRef.current;
    const bottomPanel = bottomPanelRef.current;
    const middleFrontShade = middleFrontShadeRef.current;
    const middleBackShade = middleBackShadeRef.current;
    const bottomFrontShade = bottomFrontShadeRef.current;
    const bottomBackShade = bottomBackShadeRef.current;

    if (
      !letterEl ||
      !stageEl ||
      !shadowEl ||
      !middlePanel ||
      !bottomPanel ||
      !middleFrontShade ||
      !middleBackShade ||
      !bottomFrontShade ||
      !bottomBackShade
    ) {
      return;
    }

    const middleShades = [middleFrontShade, middleBackShade];
    const bottomShades = [bottomFrontShade, bottomBackShade];
    const halfDuration = ABOUT_LETTER_CONFIG.unfoldDuration / 2;
    const segmentDuration = ABOUT_LETTER_CONFIG.unfoldDuration;

    // Positive Z offsets stack the closed C-fold front-to-back: middle (+6), bottom (+3), top (0).
    gsap.set(stageEl, { rotateZ: ABOUT_LETTER_CONFIG.closedTiltDeg });
    gsap.set(shadowEl, {
      height: panelHeight,
      z: ABOUT_LETTER_CONFIG.shadowZ,
    });
    gsap.set(middlePanel, {
      rotateX: ABOUT_LETTER_CONFIG.foldedAngleDeg,
      z: ABOUT_LETTER_CONFIG.middleFoldedZ,
    });
    gsap.set(bottomPanel, {
      rotateX: ABOUT_LETTER_CONFIG.foldedAngleDeg,
      z: ABOUT_LETTER_CONFIG.bottomFoldedZ,
    });
    gsap.set([...middleShades, ...bottomShades], {
      opacity: ABOUT_LETTER_CONFIG.flatShadeOpacity,
    });

    const masterTl = gsap.timeline({ paused: true });

    masterTl
      .addLabel(ABOUT_LETTER_CONFIG.labels.closed, 0)
      .to(
        middlePanel,
        {
          rotateX: ABOUT_LETTER_CONFIG.openAngleDeg,
          z: ABOUT_LETTER_CONFIG.openZ,
          duration: segmentDuration,
          ease: ABOUT_LETTER_CONFIG.unfoldEase,
        },
        0
      )
      .to(
        stageEl,
        {
          rotateZ: ABOUT_LETTER_CONFIG.halfTiltDeg,
          duration: segmentDuration,
          ease: ABOUT_LETTER_CONFIG.unfoldEase,
        },
        0
      )
      .to(
        shadowEl,
        {
          height: panelHeight * 2,
          duration: segmentDuration,
          ease: ABOUT_LETTER_CONFIG.unfoldEase,
        },
        0
      )
      .to(
        middleShades,
        {
          opacity: ABOUT_LETTER_CONFIG.peakShadeOpacity,
          duration: halfDuration,
          ease: "power1.in",
        },
        0
      )
      .to(
        middleShades,
        {
          opacity: ABOUT_LETTER_CONFIG.flatShadeOpacity,
          duration: halfDuration,
          ease: "power1.out",
        },
        halfDuration
      )
      .addLabel(ABOUT_LETTER_CONFIG.labels.half, segmentDuration)
      .to(
        bottomPanel,
        {
          rotateX: ABOUT_LETTER_CONFIG.openAngleDeg,
          z: ABOUT_LETTER_CONFIG.openZ,
          duration: segmentDuration,
          ease: ABOUT_LETTER_CONFIG.unfoldEase,
        },
        segmentDuration
      )
      .to(
        stageEl,
        {
          rotateZ: ABOUT_LETTER_CONFIG.openTiltDeg,
          duration: segmentDuration,
          ease: ABOUT_LETTER_CONFIG.unfoldEase,
        },
        segmentDuration
      )
      .to(
        shadowEl,
        {
          height: panelHeight * ABOUT_LETTER_CONFIG.panelCount,
          duration: segmentDuration,
          ease: ABOUT_LETTER_CONFIG.unfoldEase,
        },
        segmentDuration
      )
      .to(
        bottomShades,
        {
          opacity: ABOUT_LETTER_CONFIG.peakShadeOpacity,
          duration: halfDuration,
          ease: "power1.in",
        },
        segmentDuration
      )
      .to(
        bottomShades,
        {
          opacity: ABOUT_LETTER_CONFIG.flatShadeOpacity,
          duration: halfDuration,
          ease: "power1.out",
        },
        segmentDuration + halfDuration
      )
      .addLabel(ABOUT_LETTER_CONFIG.labels.open, segmentDuration * 2);

    let activeTween: gsap.core.Tween | null = null;
    const goToState = (label: FoldLabel) => {
      activeTween?.kill();
      activeTween = masterTl.tweenTo(label, { ease: "none" });
    };

    const trigger1 = ScrollTrigger.create({
      trigger: letterEl,
      start: ABOUT_LETTER_CONFIG.state1Start,
      onEnter: () => goToState(ABOUT_LETTER_CONFIG.labels.half),
      onLeaveBack: () => goToState(ABOUT_LETTER_CONFIG.labels.closed),
    });

    const trigger2 = ScrollTrigger.create({
      trigger: letterEl,
      start: ABOUT_LETTER_CONFIG.state2Start,
      onEnter: () => goToState(ABOUT_LETTER_CONFIG.labels.open),
      onLeaveBack: () => goToState(ABOUT_LETTER_CONFIG.labels.half),
    });

    ScrollTrigger.refresh();

    const letterTop = letterEl.getBoundingClientRect().top;
    if (
      trigger2.progress > 0 ||
      letterTop <= window.innerHeight * ABOUT_LETTER_CONFIG.state2ViewportRatio
    ) {
      masterTl.seek(ABOUT_LETTER_CONFIG.labels.open);
    } else if (
      trigger1.progress > 0 ||
      letterTop <= window.innerHeight * ABOUT_LETTER_CONFIG.state1ViewportRatio
    ) {
      masterTl.seek(ABOUT_LETTER_CONFIG.labels.half);
    } else {
      masterTl.seek(ABOUT_LETTER_CONFIG.labels.closed);
    }

    return () => {
      activeTween?.kill();
      trigger1.kill();
      trigger2.kill();
      masterTl.kill();
      gsap.set([stageEl, middlePanel, bottomPanel], { clearProps: "transform" });
      gsap.set(shadowEl, { clearProps: "height,transform" });
      gsap.set([...middleShades, ...bottomShades], { clearProps: "opacity" });
    };
  }, [
    isReducedMotion,
    panelHeight,
    letterRef,
    stageRef,
    shadowRef,
    middlePanelRef,
    bottomPanelRef,
    middleFrontShadeRef,
    middleBackShadeRef,
    bottomFrontShadeRef,
    bottomBackShadeRef,
  ]);

  return {
    isReducedMotion,
    panelHeight,
    totalHeight: panelHeight * ABOUT_LETTER_CONFIG.panelCount,
    handleImageLoad,
  };
}
