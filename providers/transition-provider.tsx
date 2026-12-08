"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { TransitionRouter } from "next-transition-router";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS, ROUTES, TRANSITION_GRID_CONFIG } from "@/constant";
import { useTransitionGrid } from "@/hooks/use-transition-grid";
import { getLenisInstance } from "@/lib/scroll";
import { useIntroStore } from "@/stores/intro-store";
import { useMenuStore } from "@/stores/menu-store";
import { useTransitionStore } from "@/stores/transition-store";
import { TransitionGrid } from "@/components/layout/transition-grid";

interface TransitionProviderProps {
  children: ReactNode;
}

function nextFrame(): Promise<void> {
  return new Promise((resolve) => {
    window.requestAnimationFrame(() => resolve());
  });
}

function normalizePathname(href?: string): string | null {
  if (!href) return null;
  try {
    const parsed = new URL(href, window.location.origin);
    return parsed.pathname;
  } catch {
    return null;
  }
}

function getProjectTitleFromPath(href?: string): string | null {
  const path = normalizePathname(href);
  if (!path || !path.startsWith(`${ROUTES.project}/`)) return null;

  const slug = path.slice(`${ROUTES.project}/`.length).split("/")[0];
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) return null;

  return `${project.nameLineOne} ${project.nameLineTwo}`;
}

export function TransitionProvider({ children }: TransitionProviderProps) {
  const pathname = usePathname();
  const {
    overlayRef,
    reducedCurtainRef,
    labelRef,
    grid,
    projectTitle,
    animateLeave,
    animateEnter,
    killActiveTimeline,
  } = useTransitionGrid();

  const isRouterTransitionRef = useRef(false);
  const prevPathnameRef = useRef(pathname);

  const closeMenuIfOpen = useCallback(async () => {
    const menuState = useMenuStore.getState();
    if (menuState.isOpen || menuState.isActive) {
      menuState.closeImmediately();
      await nextFrame();
    }
  }, []);

  const handleLeave = useCallback(
    async (next: () => void, from?: string, to?: string) => {
      const fromPath = normalizePathname(from ?? window.location.pathname);
      const toPath = normalizePathname(to);

      if (!toPath || fromPath === toPath) {
        next();
        return;
      }

      isRouterTransitionRef.current = true;
      useIntroStore.getState().markPlayed();

      await closeMenuIfOpen();

      useTransitionStore.getState().setTransitioning(true);
      getLenisInstance()?.stop();

      const title = getProjectTitleFromPath(toPath);
      await animateLeave(title);

      window.scrollTo(0, 0);
      getLenisInstance()?.scrollTo(0, { immediate: true, force: true });
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill(true));

      next();
    },
    [animateLeave, closeMenuIfOpen]
  );

  const handleEnter = useCallback(
    async (next: () => void) => {
      await nextFrame();
      await nextFrame();

      window.dispatchEvent(new Event(TRANSITION_GRID_CONFIG.settledEventName));

      await animateEnter();

      useTransitionStore.getState().setTransitioning(false);
      const lenis = getLenisInstance();
      lenis?.resize();
      lenis?.start();
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event(TRANSITION_GRID_CONFIG.settledEventName));

      isRouterTransitionRef.current = false;
      next();
    },
    [animateEnter]
  );

  useEffect(() => {
    const prevPath = prevPathnameRef.current;
    prevPathnameRef.current = pathname;

    if (prevPath === pathname || isRouterTransitionRef.current) {
      return;
    }

    let cancelled = false;

    // Browser back/forward (popstate) bypasses TransitionRouter click interception, so run the shutter here.
    const runPopstateTransition = async () => {
      isRouterTransitionRef.current = true;
      useIntroStore.getState().markPlayed();

      await closeMenuIfOpen();
      if (cancelled) return;

      useTransitionStore.getState().setTransitioning(true);
      getLenisInstance()?.stop();

      const title = getProjectTitleFromPath(pathname);
      await animateLeave(title);
      if (cancelled) return;

      window.scrollTo(0, 0);
      getLenisInstance()?.scrollTo(0, { immediate: true, force: true });
      await nextFrame();
      if (cancelled) return;

      window.dispatchEvent(new Event(TRANSITION_GRID_CONFIG.settledEventName));

      await animateEnter();
      if (cancelled) return;

      useTransitionStore.getState().setTransitioning(false);
      const lenis = getLenisInstance();
      lenis?.resize();
      lenis?.start();
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event(TRANSITION_GRID_CONFIG.settledEventName));

      isRouterTransitionRef.current = false;
    };

    void runPopstateTransition();

    return () => {
      cancelled = true;
    };
  }, [pathname, animateLeave, animateEnter, closeMenuIfOpen]);

  useEffect(() => {
    return () => {
      killActiveTimeline();
      useTransitionStore.getState().setTransitioning(false);
    };
  }, [killActiveTimeline]);

  return (
    <TransitionRouter auto leave={handleLeave} enter={handleEnter}>
      {children}
      <TransitionGrid
        overlayRef={overlayRef}
        reducedCurtainRef={reducedCurtainRef}
        labelRef={labelRef}
        grid={grid}
        projectTitle={projectTitle}
      />
    </TransitionRouter>
  );
}
