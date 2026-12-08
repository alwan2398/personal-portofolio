"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  type RefObject,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import {
  MEDIA_QUERIES,
  PROJECT_REVEAL_CONFIG,
  type Language,
} from "@/constant";

gsap.registerPlugin(ScrollTrigger, SplitText);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface UseProjectRevealOptions {
  listRef: RefObject<HTMLDivElement | null>;
  language: Language;
}

interface RowElements {
  line: HTMLElement | null;
  coverMask: HTMLElement | null;
  coverImage: HTMLElement | null;
  nameEls: HTMLElement[];
  metaEls: HTMLElement[];
  p1El: HTMLElement | null;
  p2El: HTMLElement | null;
  allTextEls: HTMLElement[];
  buttonMask: HTMLElement | null;
  button: HTMLElement | null;
}

function queryRowElements(row: HTMLElement): RowElements {
  const { selectors } = PROJECT_REVEAL_CONFIG;
  const line = row.querySelector<HTMLElement>(selectors.line);
  const coverMask = row.querySelector<HTMLElement>(selectors.coverMask);
  const coverImage = row.querySelector<HTMLElement>(selectors.coverImage);
  const nameOne = row.querySelector<HTMLElement>(selectors.nameOne);
  const nameTwo = row.querySelector<HTMLElement>(selectors.nameTwo);
  const typeEl = row.querySelector<HTMLElement>(selectors.type);
  const featureEls = Array.from(
    row.querySelectorAll<HTMLElement>(selectors.feature)
  );
  const p1El = row.querySelector<HTMLElement>(selectors.paragraphOne);
  const p2El = row.querySelector<HTMLElement>(selectors.paragraphTwo);
  const buttonMask = row.querySelector<HTMLElement>(selectors.buttonMask);
  const button = row.querySelector<HTMLElement>(selectors.button);

  const nameEls = [nameOne, nameTwo].filter(
    (el): el is HTMLElement => el !== null
  );
  const metaEls = [typeEl, ...featureEls].filter(
    (el): el is HTMLElement => el !== null
  );
  const allTextEls = [
    ...nameEls,
    ...metaEls,
    ...(p1El ? [p1El] : []),
    ...(p2El ? [p2El] : []),
  ];

  return {
    line,
    coverMask,
    coverImage,
    nameEls,
    metaEls,
    p1El,
    p2El,
    allTextEls,
    buttonMask,
    button,
  };
}

function clearRowProps(row: HTMLElement, els: RowElements) {
  gsap.set(row, { clearProps: "opacity" });
  if (els.line) gsap.set(els.line, { clearProps: "transform" });
  if (els.coverMask) gsap.set(els.coverMask, { clearProps: "clipPath" });
  if (els.coverImage) gsap.set(els.coverImage, { clearProps: "transform" });
  if (els.allTextEls.length > 0) {
    gsap.set(els.allTextEls, { clearProps: "opacity" });
  }
  if (els.buttonMask) gsap.set(els.buttonMask, { clearProps: "overflow" });
  if (els.button) gsap.set(els.button, { clearProps: "transform,opacity" });
}

function splitGroup(
  elements: HTMLElement[],
  registry: SplitText[]
): HTMLElement[] {
  const lines: HTMLElement[] = [];
  for (const el of elements) {
    const split = SplitText.create(el, {
      type: "lines",
      mask: "lines",
    });
    registry.push(split);
    lines.push(...(split.lines as HTMLElement[]));
  }
  return lines;
}

export function useProjectReveal({
  listRef,
  language,
}: UseProjectRevealOptions) {
  const revealedSlugsRef = useRef<Set<string>>(new Set());

  useIsomorphicLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: PROJECT_REVEAL_CONFIG.desktopQuery,
        mobile: PROJECT_REVEAL_CONFIG.mobileQuery,
        reducedMotion: MEDIA_QUERIES.reducedMotion,
      },
      (context) => {
        const { desktop, reducedMotion } = context.conditions ?? {};
        const scale = desktop ? 1 : PROJECT_REVEAL_CONFIG.mobileDurationScale;

        let cancelled = false;
        const activeTimelines: gsap.core.Timeline[] = [];
        const activeTriggers: ScrollTrigger[] = [];
        const activeSplits: SplitText[] = [];

        const rows = Array.from(
          list.querySelectorAll<HTMLElement>(PROJECT_REVEAL_CONFIG.selectors.row)
        );
        const pendingRows: Array<{
          row: HTMLElement;
          slug: string;
          els: RowElements;
        }> = [];

        for (const row of rows) {
          const slug = row.dataset.projectRow ?? "";
          const els = queryRowElements(row);

          if (revealedSlugsRef.current.has(slug)) {
            row.dataset.rowRevealed = "true";
            clearRowProps(row, els);
            continue;
          }

          if (reducedMotion) {
            gsap.set(row, { opacity: 0 });
            const tl = gsap.timeline({
              paused: true,
              onComplete: () => {
                revealedSlugsRef.current.add(slug);
                row.dataset.rowRevealed = "true";
                gsap.set(row, { clearProps: "opacity" });
              },
            });

            tl.to(row, {
              opacity: 1,
              duration: PROJECT_REVEAL_CONFIG.reducedFadeDuration,
              ease: PROJECT_REVEAL_CONFIG.reducedFadeEase,
            });

            const trigger = ScrollTrigger.create({
              trigger: row,
              start: PROJECT_REVEAL_CONFIG.triggerStart,
              once: true,
              onEnter: () => tl.play(),
            });

            activeTimelines.push(tl);
            activeTriggers.push(trigger);

            const rect = row.getBoundingClientRect();
            if (rect.bottom < 0) {
              tl.progress(1);
            } else if (rect.top <= window.innerHeight * 0.8) {
              tl.play();
            }
          } else {
            // Set hidden initial state synchronously before paint so content never flashes.
            if (els.line) gsap.set(els.line, { scaleX: 0 });
            if (els.coverMask) {
              gsap.set(els.coverMask, {
                clipPath: PROJECT_REVEAL_CONFIG.coverHiddenClipPath,
              });
            }
            if (els.coverImage) {
              gsap.set(els.coverImage, {
                yPercent: PROJECT_REVEAL_CONFIG.coverImageStartYPercent,
                scale: PROJECT_REVEAL_CONFIG.coverImageStartScale,
              });
            }
            if (els.allTextEls.length > 0) {
              gsap.set(els.allTextEls, { opacity: 0 });
            }
            if (els.buttonMask) {
              gsap.set(els.buttonMask, { overflow: "clip" });
            }
            if (els.button) {
              gsap.set(els.button, {
                yPercent: PROJECT_REVEAL_CONFIG.buttonStartYPercent,
                opacity: 0,
              });
            }

            pendingRows.push({ row, slug, els });
          }
        }

        if (!reducedMotion && pendingRows.length > 0) {
          const fontsReady = document.fonts
            ? document.fonts.ready
            : Promise.resolve();

          void fontsReady.then(() => {
            if (cancelled) return;

            for (const { row, slug, els } of pendingRows) {
              if (revealedSlugsRef.current.has(slug)) {
                row.dataset.rowRevealed = "true";
                clearRowProps(row, els);
                continue;
              }

              const rowSplits: SplitText[] = [];
              const nameLines = splitGroup(els.nameEls, rowSplits);
              const metaLines = splitGroup(els.metaEls, rowSplits);
              const p1Lines = els.p1El
                ? splitGroup([els.p1El], rowSplits)
                : [];
              const p2Lines = els.p2El
                ? splitGroup([els.p2El], rowSplits)
                : [];
              activeSplits.push(...rowSplits);

              const allLines = [
                ...nameLines,
                ...metaLines,
                ...p1Lines,
                ...p2Lines,
              ];
              gsap.set(allLines, {
                yPercent: PROJECT_REVEAL_CONFIG.textStartYPercent,
              });
              gsap.set(els.allTextEls, { opacity: 1 });

              const tl = gsap.timeline({
                paused: true,
                onComplete: () => {
                  revealedSlugsRef.current.add(slug);
                  row.dataset.rowRevealed = "true";
                  rowSplits.forEach((split) => split.revert());
                  rowSplits.length = 0;
                  clearRowProps(row, els);
                },
              });

              if (els.line) {
                tl.to(
                  els.line,
                  {
                    scaleX: 1,
                    duration: PROJECT_REVEAL_CONFIG.lineDuration * scale,
                    ease: PROJECT_REVEAL_CONFIG.lineEase,
                  },
                  0
                );
              }

              if (els.coverMask) {
                tl.fromTo(
                  els.coverMask,
                  { clipPath: PROJECT_REVEAL_CONFIG.coverHiddenClipPath },
                  {
                    clipPath: PROJECT_REVEAL_CONFIG.coverVisibleClipPath,
                    duration: PROJECT_REVEAL_CONFIG.coverClipDuration * scale,
                    ease: PROJECT_REVEAL_CONFIG.coverEase,
                  },
                  PROJECT_REVEAL_CONFIG.coverStartOffset * scale
                );
              }

              if (els.coverImage) {
                tl.to(
                  els.coverImage,
                  {
                    yPercent: 0,
                    scale: 1,
                    duration: PROJECT_REVEAL_CONFIG.coverImageDuration * scale,
                    ease: PROJECT_REVEAL_CONFIG.coverEase,
                  },
                  PROJECT_REVEAL_CONFIG.coverStartOffset * scale
                );
              }

              if (nameLines.length > 0) {
                tl.to(
                  nameLines,
                  {
                    yPercent: 0,
                    duration: PROJECT_REVEAL_CONFIG.textDuration * scale,
                    stagger: PROJECT_REVEAL_CONFIG.textStagger * scale,
                    ease: PROJECT_REVEAL_CONFIG.textEase,
                  },
                  PROJECT_REVEAL_CONFIG.nameStartOffset * scale
                );
              }

              if (metaLines.length > 0) {
                tl.to(
                  metaLines,
                  {
                    yPercent: 0,
                    duration: PROJECT_REVEAL_CONFIG.textDuration * scale,
                    stagger: PROJECT_REVEAL_CONFIG.textStagger * scale,
                    ease: PROJECT_REVEAL_CONFIG.textEase,
                  },
                  PROJECT_REVEAL_CONFIG.metaStartOffset * scale
                );
              }

              if (p1Lines.length > 0) {
                tl.to(
                  p1Lines,
                  {
                    yPercent: 0,
                    duration: PROJECT_REVEAL_CONFIG.textDuration * scale,
                    stagger: PROJECT_REVEAL_CONFIG.textStagger * scale,
                    ease: PROJECT_REVEAL_CONFIG.textEase,
                  },
                  PROJECT_REVEAL_CONFIG.paragraphOneStartOffset * scale
                );
              }

              if (p2Lines.length > 0) {
                tl.to(
                  p2Lines,
                  {
                    yPercent: 0,
                    duration: PROJECT_REVEAL_CONFIG.textDuration * scale,
                    stagger: PROJECT_REVEAL_CONFIG.textStagger * scale,
                    ease: PROJECT_REVEAL_CONFIG.textEase,
                  },
                  PROJECT_REVEAL_CONFIG.paragraphTwoStartOffset * scale
                );
              }

              if (els.button) {
                tl.to(
                  els.button,
                  {
                    yPercent: 0,
                    opacity: 1,
                    duration: PROJECT_REVEAL_CONFIG.buttonDuration * scale,
                    ease: PROJECT_REVEAL_CONFIG.textEase,
                  },
                  PROJECT_REVEAL_CONFIG.buttonStartOffset * scale
                );
              }

              const trigger = ScrollTrigger.create({
                trigger: row,
                start: PROJECT_REVEAL_CONFIG.triggerStart,
                once: true,
                onEnter: () => tl.play(),
              });

              activeTimelines.push(tl);
              activeTriggers.push(trigger);

              const rect = row.getBoundingClientRect();
              if (rect.bottom < 0) {
                tl.progress(1);
              } else if (rect.top <= window.innerHeight * 0.8) {
                tl.play();
              }
            }

            ScrollTrigger.refresh();
          });
        }

        const images = Array.from(list.querySelectorAll<HTMLImageElement>("img"));
        let refreshRaf = 0;
        const scheduleRefresh = () => {
          window.cancelAnimationFrame(refreshRaf);
          refreshRaf = window.requestAnimationFrame(() => {
            if (!cancelled) {
              ScrollTrigger.refresh();
            }
          });
        };

        for (const img of images) {
          if (!img.complete) {
            img.addEventListener("load", scheduleRefresh, { once: true });
          }
        }

        scheduleRefresh();

        return () => {
          cancelled = true;
          window.cancelAnimationFrame(refreshRaf);
          for (const img of images) {
            img.removeEventListener("load", scheduleRefresh);
          }
          activeTriggers.forEach((trigger) => trigger.kill());
          activeTimelines.forEach((tl) => tl.kill());
          activeSplits.forEach((split) => split.revert());
        };
      }
    );

    return () => {
      mm.revert();
    };
  }, [listRef, language]);
}
