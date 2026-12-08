"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import { useTransitionRouter } from "next-transition-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  KEYBOARD_KEYS,
  MEDIA_QUERIES,
  MENU_ANIMATION_CONFIG,
  ROUTES,
} from "@/constant";
import { getLenisInstance, scrollToTarget } from "@/lib/scroll";
import { useMenuStore } from "@/stores/menu-store";

interface UseMenuTimelineOptions {
  backdropRef: RefObject<HTMLDivElement | null>;
  overlayRef: RefObject<HTMLDivElement | null>;
  contentRef: RefObject<HTMLDivElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function getMenuFocusableElements(
  overlayEl: HTMLElement | null
): HTMLElement[] {
  const headerEl = document.querySelector<HTMLElement>("[data-site-header]");
  const elements: HTMLElement[] = [];

  if (headerEl) {
    elements.push(
      ...Array.from(headerEl.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
    );
  }
  if (overlayEl) {
    elements.push(
      ...Array.from(overlayEl.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
    );
  }

  return elements.filter(
    (el) => el.tabIndex !== -1 && el.offsetParent !== null
  );
}

export function useMenuTimeline({
  backdropRef,
  overlayRef,
  contentRef,
}: UseMenuTimelineOptions) {
  const router = useTransitionRouter();
  const isOpen = useMenuStore((state) => state.isOpen);
  const instantClose = useMenuStore((state) => state.instantClose);
  const closeMenu = useMenuStore((state) => state.close);
  const setActive = useMenuStore((state) => state.setActive);
  const setPendingTarget = useMenuStore((state) => state.setPendingTarget);

  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const restoreFocusRef = useRef(false);

  const resetMenuElements = useCallback(() => {
    const pageEl = document.querySelector<HTMLElement>(
      MENU_ANIMATION_CONFIG.pageWrapperSelector
    );
    const backdropEl = backdropRef.current;
    const overlayEl = overlayRef.current;
    const contentEl = contentRef.current;

    if (pageEl) {
      gsap.set(pageEl, { clearProps: "transform,clipPath,transformOrigin" });
      pageEl.inert = false;
    }
    if (contentEl) {
      gsap.set(contentEl, { clearProps: "transform,filter,opacity" });
    }
    if (backdropEl) {
      gsap.set(backdropEl, { autoAlpha: 0 });
    }
    if (overlayEl) {
      if (
        document.activeElement instanceof HTMLElement &&
        overlayEl.contains(document.activeElement)
      ) {
        document.activeElement.blur();
      }
      gsap.set(overlayEl, { autoAlpha: 0, pointerEvents: "none" });
    }

    timelineRef.current?.kill();
    timelineRef.current = null;
    setActive(false);
  }, [backdropRef, overlayRef, contentRef, setActive]);

  const finalizeClosed = useCallback(() => {
    resetMenuElements();

    const lenis = getLenisInstance();
    if (lenis) {
      lenis.start();
    }
    ScrollTrigger.refresh();

    if (restoreFocusRef.current) {
      restoreFocusRef.current = false;
      document.querySelector<HTMLElement>("[data-menu-toggle]")?.focus();
    }

    const pendingTarget = useMenuStore.getState().pendingTarget;
    if (!pendingTarget) return;

    if (window.location.pathname === ROUTES.home) {
      setPendingTarget(null);
      window.requestAnimationFrame(() => {
        scrollToTarget(pendingTarget);
      });
    } else {
      const destination =
        pendingTarget === ROUTES.topTarget
          ? ROUTES.home
          : `${ROUTES.home}${pendingTarget}`;
      router.push(destination, { scroll: false });
    }
  }, [resetMenuElements, router, setPendingTarget]);

  useEffect(() => {
    const backdropEl = backdropRef.current;
    const overlayEl = overlayRef.current;
    const contentEl = contentRef.current;
    const pageEl = document.querySelector<HTMLElement>(
      MENU_ANIMATION_CONFIG.pageWrapperSelector
    );

    if (!backdropEl || !overlayEl || !contentEl) return;

    if (isOpen) {
      if (timelineRef.current && timelineRef.current.progress() > 0) {
        timelineRef.current.play();
        return;
      }

      timelineRef.current?.kill();
      timelineRef.current = null;

      getLenisInstance()?.stop();
      if (pageEl) {
        pageEl.inert = true;
      }

      gsap.set(backdropEl, { autoAlpha: 1 });
      gsap.set(overlayEl, { autoAlpha: 1, pointerEvents: "auto" });

      const isReducedMotion = window.matchMedia(
        MEDIA_QUERIES.reducedMotion
      ).matches;
      const isDesktop = window.matchMedia(MEDIA_QUERIES.desktopWidth).matches;

      const tl = gsap.timeline({
        paused: true,
        onReverseComplete: finalizeClosed,
      });

      if (isReducedMotion) {
        tl.fromTo(
          contentEl,
          { opacity: 0 },
          {
            opacity: 1,
            duration: MENU_ANIMATION_CONFIG.reducedDuration,
            ease: MENU_ANIMATION_CONFIG.reducedEase,
          },
          0
        );
      } else {
        const scrollY = window.scrollY;
        const viewportHeight = window.innerHeight;
        const pageHeight = Math.max(
          pageEl?.offsetHeight ?? viewportHeight,
          scrollY + viewportHeight
        );
        const centerY = scrollY + viewportHeight / 2;
        const topInset = scrollY;
        const bottomInset = Math.max(0, pageHeight - (scrollY + viewportHeight));
        const endBottomInset = Math.max(0, pageHeight - centerY);
        const blurPx = isDesktop
          ? MENU_ANIMATION_CONFIG.desktopBlurPx
          : MENU_ANIMATION_CONFIG.mobileBlurPx;

        if (pageEl) {
          // Anchor scale and clip-path to the current viewport center in document space.
          gsap.set(pageEl, {
            transformOrigin: `50% ${centerY}px`,
            clipPath: `inset(${topInset}px 0% ${bottomInset}px 0%)`,
            scale: 1,
          });

          tl.to(
            pageEl,
            {
              clipPath: `inset(${centerY}px 50% ${endBottomInset}px 50%)`,
              scale: MENU_ANIMATION_CONFIG.pageClosedScale,
              duration: MENU_ANIMATION_CONFIG.duration,
              ease: MENU_ANIMATION_CONFIG.ease,
            },
            0
          );
        }

        tl.fromTo(
          contentEl,
          {
            z: MENU_ANIMATION_CONFIG.contentStartZ,
            opacity: 0,
            filter: `blur(${blurPx}px)`,
          },
          {
            z: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: MENU_ANIMATION_CONFIG.duration,
            ease: MENU_ANIMATION_CONFIG.ease,
          },
          MENU_ANIMATION_CONFIG.overlap
        );
      }

      timelineRef.current = tl;
      tl.play(0);
    } else if (instantClose) {
      resetMenuElements();
    } else if (timelineRef.current) {
      timelineRef.current.reverse();
    } else if (useMenuStore.getState().isActive) {
      finalizeClosed();
    }
  }, [
    isOpen,
    instantClose,
    backdropRef,
    overlayRef,
    contentRef,
    finalizeClosed,
    resetMenuElements,
  ]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === KEYBOARD_KEYS.escape) {
        event.preventDefault();
        restoreFocusRef.current = true;
        closeMenu();
        return;
      }

      if (event.key !== KEYBOARD_KEYS.tab) return;

      const focusables = getMenuFocusableElements(overlayRef.current);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeEl = document.activeElement;

      if (event.shiftKey) {
        if (activeEl === first || !focusables.includes(activeEl as HTMLElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (
        activeEl === last ||
        !focusables.includes(activeEl as HTMLElement)
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeMenu, overlayRef]);

  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
      timelineRef.current = null;
      const pageEl = document.querySelector<HTMLElement>(
        MENU_ANIMATION_CONFIG.pageWrapperSelector
      );
      if (pageEl) {
        gsap.set(pageEl, { clearProps: "transform,clipPath,transformOrigin" });
        pageEl.inert = false;
      }
    };
  }, []);
}
