"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";
import gsap from "gsap";
import { HERO_CURSOR_CONFIG, INTRO_IMAGES, MEDIA_QUERIES } from "@/constant";
import { useIntroStore } from "@/stores/intro-store";
import { useMenuStore } from "@/stores/menu-store";

interface UseCursorImageOptions {
  containerRef: RefObject<HTMLElement | null>;
  cardRef: RefObject<HTMLDivElement | null>;
}

function subscribeCursorEligibility(onStoreChange: () => void) {
  const desktopQuery = window.matchMedia(MEDIA_QUERIES.desktopFinePointer);
  const motionQuery = window.matchMedia(MEDIA_QUERIES.reducedMotion);

  desktopQuery.addEventListener("change", onStoreChange);
  motionQuery.addEventListener("change", onStoreChange);

  return () => {
    desktopQuery.removeEventListener("change", onStoreChange);
    motionQuery.removeEventListener("change", onStoreChange);
  };
}

function getCursorEligibilitySnapshot() {
  return (
    window.matchMedia(MEDIA_QUERIES.desktopFinePointer).matches &&
    !window.matchMedia(MEDIA_QUERIES.reducedMotion).matches
  );
}

function getCursorEligibilityServerSnapshot() {
  return false;
}

export function useCursorImage({
  containerRef,
  cardRef,
}: UseCursorImageOptions) {
  const hasPlayed = useIntroStore((state) => state.hasPlayed);
  const isMenuActive = useMenuStore((state) => state.isActive);
  const isEnabled = useSyncExternalStore(
    subscribeCursorEligibility,
    getCursorEligibilitySnapshot,
    getCursorEligibilityServerSnapshot
  );
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!isEnabled || !hasPlayed || isMenuActive) return;

    const container = containerRef.current;
    const card = cardRef.current;
    if (!container || !card) return;

    gsap.set(card, {
      autoAlpha: 0,
      scale: HERO_CURSOR_CONFIG.hiddenScale,
      xPercent: -50,
      yPercent: -50,
      rotation: HERO_CURSOR_CONFIG.tiltsDeg[0],
    });

    const xTo = gsap.quickTo(card, "x", {
      duration: HERO_CURSOR_CONFIG.followDuration,
      ease: HERO_CURSOR_CONFIG.followEase,
    });
    const yTo = gsap.quickTo(card, "y", {
      duration: HERO_CURSOR_CONFIG.followDuration,
      ease: HERO_CURSOR_CONFIG.followEase,
    });
    const rotateTo = gsap.quickTo(card, "rotation", {
      duration: HERO_CURSOR_CONFIG.rotateDuration,
      ease: HERO_CURSOR_CONFIG.rotateEase,
    });

    let hasEntered = false;
    let prevX = 0;
    let prevY = 0;
    let travelDistance = 0;
    let imageIndex = 0;
    let tiltIndex = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const relX = event.clientX - rect.left;
      const relY = event.clientY - rect.top;

      if (!hasEntered) {
        hasEntered = true;
        prevX = relX;
        prevY = relY;
        travelDistance = 0;

        // Snap quickTo on entry so the preview appears at the pointer instead of flying in from (0, 0).
        xTo(relX, relX);
        yTo(relY, relY);
        rotateTo(
          HERO_CURSOR_CONFIG.tiltsDeg[tiltIndex],
          HERO_CURSOR_CONFIG.tiltsDeg[tiltIndex]
        );
        gsap.to(card, {
          autoAlpha: 1,
          scale: HERO_CURSOR_CONFIG.visibleScale,
          duration: HERO_CURSOR_CONFIG.fadeDuration,
          ease: HERO_CURSOR_CONFIG.fadeEase,
          overwrite: "auto",
        });
        return;
      }

      xTo(relX);
      yTo(relY);

      travelDistance += Math.hypot(relX - prevX, relY - prevY);
      prevX = relX;
      prevY = relY;

      if (travelDistance >= HERO_CURSOR_CONFIG.swapDistancePx) {
        travelDistance %= HERO_CURSOR_CONFIG.swapDistancePx;
        imageIndex = (imageIndex + 1) % INTRO_IMAGES.length;
        tiltIndex = (tiltIndex + 1) % HERO_CURSOR_CONFIG.tiltsDeg.length;
        setActiveIndex(imageIndex);
        rotateTo(HERO_CURSOR_CONFIG.tiltsDeg[tiltIndex]);
      }
    };

    const handleMouseLeave = () => {
      hasEntered = false;
      travelDistance = 0;
      gsap.to(card, {
        autoAlpha: 0,
        scale: HERO_CURSOR_CONFIG.hiddenScale,
        duration: HERO_CURSOR_CONFIG.fadeDuration,
        ease: HERO_CURSOR_CONFIG.fadeEase,
        overwrite: "auto",
      });
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      gsap.killTweensOf(card);
      gsap.set(card, { autoAlpha: 0, scale: HERO_CURSOR_CONFIG.hiddenScale });
    };
  }, [isEnabled, hasPlayed, isMenuActive, containerRef, cardRef]);

  return { activeIndex, isEnabled };
}
