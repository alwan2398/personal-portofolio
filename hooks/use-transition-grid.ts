"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { MEDIA_QUERIES, TRANSITION_GRID_CONFIG } from "@/constant";

export interface GridDimensions {
  rows: number;
  cols: number;
}

function getViewportGrid(): GridDimensions {
  const isDesktop = window.matchMedia(
    TRANSITION_GRID_CONFIG.desktopQuery
  ).matches;
  return isDesktop
    ? { ...TRANSITION_GRID_CONFIG.desktop }
    : { ...TRANSITION_GRID_CONFIG.mobile };
}

function getRowBlocks(overlay: HTMLElement, rows: number): HTMLElement[][] {
  const grouped: HTMLElement[][] = Array.from({ length: rows }, () => []);
  const blocks = overlay.querySelectorAll<HTMLElement>(
    "[data-transition-block]"
  );

  blocks.forEach((block) => {
    const rowIndex = Number(block.dataset.row);
    if (rowIndex >= 0 && rowIndex < rows) {
      grouped[rowIndex].push(block);
    }
  });

  return grouped;
}

export function useTransitionGrid() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const reducedCurtainRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  const [grid, setGrid] = useState<GridDimensions | null>(null);
  const [projectTitle, setProjectTitle] = useState<string | null>(null);

  const gridRef = useRef<GridDimensions | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const resolvePendingRef = useRef<(() => void) | null>(null);
  const isAnimatingRef = useRef(false);
  const pendingRebuildRef = useRef(false);
  const labelVisibleRef = useRef(false);

  const syncGrid = useCallback(() => {
    const next = getViewportGrid();
    const prev = gridRef.current;
    if (prev && prev.rows === next.rows && prev.cols === next.cols) {
      return;
    }
    gridRef.current = next;
    setGrid(next);
  }, []);

  const killActiveTimeline = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
    if (resolvePendingRef.current) {
      const resolve = resolvePendingRef.current;
      resolvePendingRef.current = null;
      resolve();
    }
  }, []);

  useEffect(() => {
    const initRaf = window.requestAnimationFrame(() => {
      syncGrid();
    });

    let resizeTimer = 0;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (isAnimatingRef.current) {
          pendingRebuildRef.current = true;
          return;
        }
        syncGrid();
      }, TRANSITION_GRID_CONFIG.resizeDebounceMs);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(initRaf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      killActiveTimeline();
    };
  }, [syncGrid, killActiveTimeline]);

  const animateLeave = useCallback(
    (title: string | null): Promise<void> => {
      const overlay = overlayRef.current;
      const reducedCurtain = reducedCurtainRef.current;
      const label = labelRef.current;

      if (!overlay) return Promise.resolve();

      killActiveTimeline();
      isAnimatingRef.current = true;
      overlay.style.pointerEvents = "auto";
      overlay.dataset.transitionState = "covering";
      setProjectTitle(title);

      const isReducedMotion = window.matchMedia(
        MEDIA_QUERIES.reducedMotion
      ).matches;

      return new Promise((resolve) => {
        resolvePendingRef.current = resolve;

        const tl = gsap.timeline({
          onComplete: () => {
            timelineRef.current = null;
            if (resolvePendingRef.current === resolve) {
              resolvePendingRef.current = null;
            }
            overlay.dataset.transitionState = "covered";
            resolve();
          },
        });

        if (isReducedMotion && reducedCurtain) {
          gsap.set(reducedCurtain, { autoAlpha: 0 });
          tl.to(
            reducedCurtain,
            {
              autoAlpha: 1,
              duration: TRANSITION_GRID_CONFIG.reducedDuration,
              ease: TRANSITION_GRID_CONFIG.reducedEase,
            },
            0
          );
        } else {
          const currentGrid = gridRef.current ?? getViewportGrid();
          const rowGroups = getRowBlocks(overlay, currentGrid.rows);

          rowGroups.forEach((rowBlocks, rowIndex) => {
            if (rowBlocks.length === 0) return;
            const isEvenRow = (rowIndex + 1) % 2 === 0;
            gsap.set(rowBlocks, { scaleX: 0 });
            tl.to(
              rowBlocks,
              {
                scaleX: 1,
                duration: TRANSITION_GRID_CONFIG.blockDuration,
                ease: TRANSITION_GRID_CONFIG.blockEase,
                stagger: {
                  each: TRANSITION_GRID_CONFIG.blockStaggerEach,
                  from: isEvenRow ? "start" : "end",
                },
              },
              0
            );
          });
        }

        if (title && label) {
          labelVisibleRef.current = true;
          gsap.set(label, { autoAlpha: 0 });
          tl.to(label, {
            autoAlpha: 1,
            duration: TRANSITION_GRID_CONFIG.labelFadeInDuration,
            ease: TRANSITION_GRID_CONFIG.reducedEase,
          });
        } else if (label) {
          labelVisibleRef.current = false;
          gsap.set(label, { autoAlpha: 0 });
        }

        timelineRef.current = tl;
      });
    },
    [killActiveTimeline]
  );

  const animateEnter = useCallback((): Promise<void> => {
    const overlay = overlayRef.current;
    const reducedCurtain = reducedCurtainRef.current;
    const label = labelRef.current;

    if (!overlay) return Promise.resolve();

    killActiveTimeline();
    isAnimatingRef.current = true;
    overlay.dataset.transitionState = "revealing";

    const isReducedMotion = window.matchMedia(
      MEDIA_QUERIES.reducedMotion
    ).matches;

    return new Promise((resolve) => {
      resolvePendingRef.current = resolve;

      const tl = gsap.timeline({
        onComplete: () => {
          timelineRef.current = null;
          if (resolvePendingRef.current === resolve) {
            resolvePendingRef.current = null;
          }
          overlay.style.pointerEvents = "none";
          overlay.dataset.transitionState = "idle";
          labelVisibleRef.current = false;
          setProjectTitle(null);
          isAnimatingRef.current = false;

          if (pendingRebuildRef.current) {
            pendingRebuildRef.current = false;
            syncGrid();
          }
          resolve();
        },
      });

      let revealStart = 0;

      if (labelVisibleRef.current && label) {
        tl.to(
          label,
          {
            autoAlpha: 0,
            duration: TRANSITION_GRID_CONFIG.labelFadeOutDuration,
            ease: TRANSITION_GRID_CONFIG.reducedEase,
          },
          TRANSITION_GRID_CONFIG.labelHoldDuration
        );
        revealStart =
          TRANSITION_GRID_CONFIG.labelHoldDuration +
          TRANSITION_GRID_CONFIG.labelFadeOutDuration;
      }

      if (isReducedMotion && reducedCurtain) {
        tl.to(
          reducedCurtain,
          {
            autoAlpha: 0,
            duration: TRANSITION_GRID_CONFIG.reducedDuration,
            ease: TRANSITION_GRID_CONFIG.reducedEase,
          },
          revealStart
        );
      } else {
        const currentGrid = gridRef.current ?? getViewportGrid();
        const rowGroups = getRowBlocks(overlay, currentGrid.rows);

        rowGroups.forEach((rowBlocks, rowIndex) => {
          if (rowBlocks.length === 0) return;
          const isEvenRow = (rowIndex + 1) % 2 === 0;
          tl.to(
            rowBlocks,
            {
              scaleX: 0,
              duration: TRANSITION_GRID_CONFIG.blockDuration,
              ease: TRANSITION_GRID_CONFIG.blockEase,
              stagger: {
                each: TRANSITION_GRID_CONFIG.blockStaggerEach,
                from: isEvenRow ? "start" : "end",
              },
            },
            revealStart
          );
        });
      }

      timelineRef.current = tl;
    });
  }, [killActiveTimeline, syncGrid]);

  return {
    overlayRef,
    reducedCurtainRef,
    labelRef,
    grid,
    projectTitle,
    animateLeave,
    animateEnter,
    killActiveTimeline,
  };
}
