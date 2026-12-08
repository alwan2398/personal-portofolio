"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LENIS_CONFIG, MEDIA_QUERIES, ROUTES } from "@/constant";
import {
  getLenisInstance,
  scrollToTarget,
  setLenisInstance,
} from "@/lib/scroll";
import { useIntroStore } from "@/stores/intro-store";
import { useMenuStore } from "@/stores/menu-store";
import { useTransitionStore } from "@/stores/transition-store";

gsap.registerPlugin(ScrollTrigger);

export function useLenis() {
  const pathname = usePathname();
  const hasPlayed = useIntroStore((state) => state.hasPlayed);
  const isMenuOpen = useMenuStore((state) => state.isOpen);
  const isMenuActive = useMenuStore((state) => state.isActive);
  const isTransitioning = useTransitionStore((state) => state.isTransitioning);
  const pendingTarget = useMenuStore((state) => state.pendingTarget);
  const setPendingTarget = useMenuStore((state) => state.setPendingTarget);

  const isScrollBlocked =
    (pathname === ROUTES.home && !hasPlayed) ||
    isMenuOpen ||
    isMenuActive ||
    isTransitioning;

  useEffect(() => {
    const motionQuery = window.matchMedia(MEDIA_QUERIES.reducedMotion);

    let lenis: Lenis | null = null;
    let tickCallback: ((time: number) => void) | null = null;

    const teardown = () => {
      if (tickCallback) {
        gsap.ticker.remove(tickCallback);
        tickCallback = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      setLenisInstance(null);
    };

    const setup = () => {
      teardown();
      if (motionQuery.matches) return;

      const instance = new Lenis({
        autoRaf: false,
        lerp: LENIS_CONFIG.lerp,
      });

      instance.on("scroll", ScrollTrigger.update);

      const onTick = (time: number) => {
        instance.raf(time * 1000);
      };

      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      lenis = instance;
      tickCallback = onTick;
      setLenisInstance(instance);

      const stateIntroBlocked =
        window.location.pathname === ROUTES.home &&
        !useIntroStore.getState().hasPlayed;
      const stateMenuOpen = useMenuStore.getState().isOpen;
      if (stateIntroBlocked || stateMenuOpen) {
        instance.stop();
      }
    };

    setup();
    motionQuery.addEventListener("change", setup);

    return () => {
      motionQuery.removeEventListener("change", setup);
      teardown();
    };
  }, []);

  useEffect(() => {
    const lenis = getLenisInstance();
    if (!lenis) return;

    if (isScrollBlocked) {
      lenis.stop();
    } else {
      lenis.start();
      ScrollTrigger.refresh();
    }
  }, [isScrollBlocked]);

  useEffect(() => {
    let rafTwo = 0;
    const rafOne = window.requestAnimationFrame(() => {
      rafTwo = window.requestAnimationFrame(() => {
        getLenisInstance()?.resize();
        ScrollTrigger.refresh();
        if (
          pathname === ROUTES.home &&
          !isScrollBlocked &&
          !useMenuStore.getState().pendingTarget &&
          window.location.hash
        ) {
          scrollToTarget(window.location.hash, { immediate: true });
          ScrollTrigger.update();
        }
      });
    });
    return () => {
      window.cancelAnimationFrame(rafOne);
      if (rafTwo) {
        window.cancelAnimationFrame(rafTwo);
      }
    };
  }, [pathname, isScrollBlocked]);

  useEffect(() => {
    if (
      !pendingTarget ||
      isMenuOpen ||
      isMenuActive ||
      isTransitioning ||
      pathname !== ROUTES.home
    ) {
      return;
    }

    const target = pendingTarget;
    let rafTwo = 0;

    // Clear pendingTarget inside the frame callback so the state update does not cancel the scroll.
    const rafOne = window.requestAnimationFrame(() => {
      rafTwo = window.requestAnimationFrame(() => {
        getLenisInstance()?.resize();
        ScrollTrigger.refresh();
        setPendingTarget(null);
        scrollToTarget(target);
      });
    });

    return () => {
      window.cancelAnimationFrame(rafOne);
      if (rafTwo) {
        window.cancelAnimationFrame(rafTwo);
      }
    };
  }, [
    pendingTarget,
    isMenuOpen,
    isMenuActive,
    isTransitioning,
    pathname,
    setPendingTarget,
  ]);
}
