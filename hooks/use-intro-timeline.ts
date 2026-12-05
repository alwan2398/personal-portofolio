"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import {
  INTRO_CLIP,
  INTRO_COLORS,
  INTRO_EASE,
  INTRO_SELECTORS,
  INTRO_TIMING,
  KEYBOARD_KEYS,
  MEDIA_QUERIES,
} from "@/constant";
import { useIntroStore } from "@/stores/intro-store";

gsap.registerPlugin(useGSAP, SplitText, CustomEase);
CustomEase.create(INTRO_EASE.name, INTRO_EASE.curve);

export interface IntroTimelineRefs {
  containerRef: RefObject<HTMLDivElement | null>;
  bgRef: RefObject<HTMLDivElement | null>;
  progressRef: RefObject<HTMLDivElement | null>;
  imageStackRef: RefObject<HTMLDivElement | null>;
  nameRef: RefObject<HTMLParagraphElement | null>;
  descRef: RefObject<HTMLParagraphElement | null>;
  skipRef: RefObject<HTMLButtonElement | null>;
  description: string;
}

interface MonogramTargets {
  centerMDx: number;
  centerMDy: number;
  centerADx: number;
  centerADy: number;
  finalMDx: number;
  finalMDy: number;
  finalADx: number;
  finalADy: number;
  mScaleX: number;
  mScaleY: number;
  aScaleX: number;
  aScaleY: number;
}

function measureMonogramTargets(
  mChar: HTMLElement,
  aChar: HTMLElement
): MonogramTargets {
  const mRect = mChar.getBoundingClientRect();
  const aRect = aChar.getBoundingClientRect();

  const combinedWidth = mRect.width + aRect.width;
  const centerStartX = (window.innerWidth - combinedWidth) / 2;
  const centerMDx = centerStartX - mRect.left;
  const centerMDy = (window.innerHeight - mRect.height) / 2 - mRect.top;
  const centerADx = centerStartX + mRect.width - aRect.left;
  const centerADy = (window.innerHeight - aRect.height) / 2 - aRect.top;

  const navM = document.querySelector<HTMLElement>(
    INTRO_SELECTORS.navbarLogoCharM
  );
  const navA = document.querySelector<HTMLElement>(
    INTRO_SELECTORS.navbarLogoCharA
  );

  if (
    navM &&
    navA &&
    mRect.width > 0 &&
    mRect.height > 0 &&
    aRect.width > 0 &&
    aRect.height > 0
  ) {
    const navMRect = navM.getBoundingClientRect();
    const navARect = navA.getBoundingClientRect();
    return {
      centerMDx,
      centerMDy,
      centerADx,
      centerADy,
      finalMDx: navMRect.left - mRect.left,
      finalMDy: navMRect.top - mRect.top,
      finalADx: navARect.left - aRect.left,
      finalADy: navARect.top - aRect.top,
      mScaleX: navMRect.width / mRect.width,
      mScaleY: navMRect.height / mRect.height,
      aScaleX: navARect.width / aRect.width,
      aScaleY: navARect.height / aRect.height,
    };
  }

  return {
    centerMDx,
    centerMDy,
    centerADx,
    centerADy,
    finalMDx: centerMDx,
    finalMDy: centerMDy,
    finalADx: centerADx,
    finalADy: centerADy,
    mScaleX: 1,
    mScaleY: 1,
    aScaleX: 1,
    aScaleY: 1,
  };
}

export function useIntroTimeline(refs: IntroTimelineRefs) {
  const hasPlayed = useIntroStore((state) => state.hasPlayed);
  const markPlayed = useIntroStore((state) => state.markPlayed);

  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const splitsRef = useRef<SplitText[]>([]);
  const elapsedRef = useRef(0);

  const handleSkip = useCallback(() => {
    timelineRef.current?.kill();
    timelineRef.current = null;
    markPlayed();
  }, [markPlayed]);

  useEffect(() => {
    if (hasPlayed) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === KEYBOARD_KEYS.escape) {
        event.preventDefault();
        handleSkip();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hasPlayed, handleSkip]);

  useEffect(() => {
    if (hasPlayed) return;
    if (window.matchMedia(MEDIA_QUERIES.reducedMotion).matches) return;

    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    const prevHtmlOverflow = htmlEl.style.overflow;
    const prevBodyOverflow = bodyEl.style.overflow;
    const prevBodyTouchAction = bodyEl.style.touchAction;

    window.scrollTo(0, 0);
    htmlEl.style.overflow = "hidden";
    bodyEl.style.overflow = "hidden";
    bodyEl.style.touchAction = "none";

    return () => {
      htmlEl.style.overflow = prevHtmlOverflow;
      bodyEl.style.overflow = prevBodyOverflow;
      bodyEl.style.touchAction = prevBodyTouchAction;
    };
  }, [hasPlayed]);

  useGSAP(
    () => {
      if (hasPlayed) {
        elapsedRef.current = 0;
        return;
      }

      if (window.matchMedia(MEDIA_QUERIES.reducedMotion).matches) {
        markPlayed();
        return;
      }

      let cancelled = false;
      let resizeTimer: number | null = null;
      let lastWidth = window.innerWidth;
      let lastHeight = window.innerHeight;

      const cleanupSplitsAndTimeline = () => {
        timelineRef.current?.kill();
        timelineRef.current = null;
        for (const split of splitsRef.current) {
          split.revert();
        }
        splitsRef.current = [];
      };

      const buildTimeline = (resumeTime = 0) => {
        cleanupSplitsAndTimeline();

        const container = refs.containerRef.current;
        const bgEl = refs.bgRef.current;
        const progressEl = refs.progressRef.current;
        const imageStackEl = refs.imageStackRef.current;
        const nameEl = refs.nameRef.current;
        const descEl = refs.descRef.current;
        const skipEl = refs.skipRef.current;

        if (
          cancelled ||
          !container ||
          !bgEl ||
          !progressEl ||
          !imageStackEl ||
          !nameEl ||
          !descEl
        ) {
          return;
        }

        const frames = Array.from(
          imageStackEl.querySelectorAll<HTMLElement>(INTRO_SELECTORS.frame)
        );
        const images = Array.from(
          imageStackEl.querySelectorAll<HTMLElement>(INTRO_SELECTORS.image)
        );

        gsap.set(bgEl, { clipPath: INTRO_CLIP.full });
        gsap.set(progressEl, { scaleX: 0, transformOrigin: "left center" });
        gsap.set(imageStackEl, { clipPath: INTRO_CLIP.full });
        gsap.set(frames, { clipPath: INTRO_CLIP.hiddenBottom });
        gsap.set(images, { scale: INTRO_TIMING.imagesInitialScale });
        if (skipEl) {
          gsap.set(skipEl, { opacity: 1, pointerEvents: "auto" });
        }

        const descSplit = SplitText.create(descEl, {
          type: "lines",
          mask: "lines",
        });
        const nameSplit = SplitText.create(nameEl, {
          type: "words,chars",
          mask: "chars",
          charsClass: INTRO_SELECTORS.charClass,
        });
        splitsRef.current = [descSplit, nameSplit];

        const charSelector = `.${INTRO_SELECTORS.charClass}`;
        const mChar =
          nameSplit.words[0]?.querySelector<HTMLElement>(charSelector) ?? null;
        const aChar =
          nameSplit.words[1]?.querySelector<HTMLElement>(charSelector) ?? null;

        if (!mChar || !aChar) {
          markPlayed();
          return;
        }

        const exitChars = (nameSplit.chars as HTMLElement[]).filter(
          (char) => char !== mChar && char !== aChar
        );
        const keepMasks = [mChar.parentElement, aChar.parentElement].filter(
          (el): el is HTMLElement => Boolean(el)
        );

        // Measure resting rects before applying SplitText entrance offsets.
        const targets = measureMonogramTargets(mChar, aChar);

        gsap.set(descSplit.lines, { yPercent: 100 });
        gsap.set(nameSplit.chars, {
          yPercent: (index: number) => (index % 2 === 0 ? -100 : 100),
        });
        gsap.set([descEl, nameEl], { opacity: 1 });

        const lineCount = Math.max(1, descSplit.lines.length);
        const descStagger =
          lineCount > 1
            ? Math.min(
                INTRO_TIMING.descMaxStagger,
                INTRO_TIMING.descStaggerBudget / (lineCount - 1)
              )
            : 0;
        const descDuration =
          INTRO_TIMING.descTotalSpan - descStagger * (lineCount - 1);

        const tl = gsap.timeline({
          onComplete: () => {
            if (!cancelled) {
              markPlayed();
            }
          },
        });

        tl.to(
          progressEl,
          {
            scaleX: 1,
            duration: INTRO_TIMING.progressInDuration,
            ease: INTRO_EASE.name,
          },
          INTRO_TIMING.progressInStart
        )
          .set(
            progressEl,
            { transformOrigin: "right center" },
            INTRO_TIMING.progressOutStart
          )
          .to(
            progressEl,
            {
              scaleX: 0,
              duration: INTRO_TIMING.progressOutDuration,
              ease: INTRO_EASE.name,
            },
            INTRO_TIMING.progressOutStart
          )
          .to(
            frames,
            {
              clipPath: INTRO_CLIP.full,
              duration: INTRO_TIMING.imagesDuration,
              stagger: INTRO_TIMING.imagesStagger,
              ease: INTRO_EASE.name,
            },
            INTRO_TIMING.imagesStart
          )
          .to(
            images,
            {
              scale: INTRO_TIMING.imagesFinalScale,
              duration: INTRO_TIMING.imagesDuration,
              stagger: INTRO_TIMING.imagesStagger,
              ease: INTRO_EASE.name,
            },
            INTRO_TIMING.imagesStart
          )
          .to(
            descSplit.lines,
            {
              yPercent: 0,
              duration: descDuration,
              stagger: descStagger,
              ease: INTRO_EASE.name,
            },
            INTRO_TIMING.descStart
          )
          .to(
            nameSplit.chars,
            {
              yPercent: 0,
              duration: INTRO_TIMING.nameDuration,
              stagger: INTRO_TIMING.nameStagger,
              ease: INTRO_EASE.name,
            },
            INTRO_TIMING.nameStart
          )
          .to(
            imageStackEl,
            {
              clipPath: INTRO_CLIP.hiddenTop,
              duration: INTRO_TIMING.imagesExitDuration,
              ease: INTRO_EASE.name,
            },
            INTRO_TIMING.exitStart
          )
          .to(
            descSplit.lines,
            {
              yPercent: -100,
              duration: INTRO_TIMING.descExitDuration,
              stagger: INTRO_TIMING.descExitStagger,
              ease: INTRO_EASE.name,
            },
            INTRO_TIMING.exitStart
          )
          .to(
            exitChars,
            {
              yPercent: (index: number) =>
                index % 2 === 0
                  ? -INTRO_TIMING.charsExitOffsetPercent
                  : INTRO_TIMING.charsExitOffsetPercent,
              duration: INTRO_TIMING.charsExitDuration,
              stagger: INTRO_TIMING.charsExitStagger,
              ease: INTRO_EASE.name,
            },
            INTRO_TIMING.exitStart
          )
          // Unmask M and A and pin origin to top-left so scale and translation stay locked.
          .set(keepMasks, { overflow: "visible" }, INTRO_TIMING.centerStart)
          .set(
            [mChar, aChar],
            { transformOrigin: "0 0" },
            INTRO_TIMING.centerStart
          )
          .to(
            mChar,
            {
              x: targets.centerMDx,
              y: targets.centerMDy,
              duration: INTRO_TIMING.centerDuration,
              ease: INTRO_EASE.name,
            },
            INTRO_TIMING.centerStart
          )
          .to(
            aChar,
            {
              x: targets.centerADx,
              y: targets.centerADy,
              duration: INTRO_TIMING.centerDuration,
              ease: INTRO_EASE.name,
            },
            INTRO_TIMING.centerStart
          )
          .to(
            bgEl,
            {
              clipPath: INTRO_CLIP.hiddenTop,
              duration: INTRO_TIMING.wipeDuration,
              ease: INTRO_EASE.name,
            },
            INTRO_TIMING.wipeStart
          )
          .to(
            mChar,
            {
              x: targets.finalMDx,
              y: targets.finalMDy,
              scaleX: targets.mScaleX,
              scaleY: targets.mScaleY,
              duration: INTRO_TIMING.toNavbarDuration,
              ease: INTRO_EASE.name,
            },
            INTRO_TIMING.toNavbarStart
          )
          .to(
            aChar,
            {
              x: targets.finalADx,
              y: targets.finalADy,
              scaleX: targets.aScaleX,
              scaleY: targets.aScaleY,
              duration: INTRO_TIMING.toNavbarDuration,
              ease: INTRO_EASE.name,
            },
            INTRO_TIMING.toNavbarStart
          )
          // Flip color right as the wipe edge crosses MA so contrast holds on both surfaces.
          .to(
            [mChar, aChar],
            {
              color: INTRO_COLORS.darkText,
              duration: INTRO_TIMING.colorFlipDuration,
              ease: INTRO_EASE.colorFlip,
            },
            INTRO_TIMING.colorFlipStart
          );

        if (skipEl) {
          tl.to(
            skipEl,
            {
              opacity: 0,
              pointerEvents: "none",
              duration: INTRO_TIMING.skipFadeDuration,
              ease: INTRO_EASE.skipFade,
            },
            INTRO_TIMING.wipeStart
          );
        }

        timelineRef.current = tl;
        if (resumeTime > 0) {
          tl.time(resumeTime);
        }
      };

      const fontsReady = document.fonts
        ? document.fonts.ready
        : Promise.resolve();
      void fontsReady.then(() => {
        if (!cancelled) {
          buildTimeline(elapsedRef.current);
        }
      });

      const handleResize = () => {
        if (
          window.innerWidth === lastWidth &&
          window.innerHeight === lastHeight
        ) {
          return;
        }
        lastWidth = window.innerWidth;
        lastHeight = window.innerHeight;

        if (resizeTimer !== null) {
          window.clearTimeout(resizeTimer);
        }
        resizeTimer = window.setTimeout(() => {
          if (cancelled || !timelineRef.current) return;
          const currentTime = timelineRef.current.time();
          buildTimeline(currentTime);
        }, INTRO_TIMING.resizeDebounceMs);
      };

      window.addEventListener("resize", handleResize);

      return () => {
        cancelled = true;
        if (timelineRef.current) {
          elapsedRef.current = timelineRef.current.time();
        }
        if (resizeTimer !== null) {
          window.clearTimeout(resizeTimer);
        }
        window.removeEventListener("resize", handleResize);
        cleanupSplitsAndTimeline();
      };
    },
    {
      scope: refs.containerRef,
      dependencies: [hasPlayed, refs.description],
      revertOnUpdate: true,
    }
  );

  return { hasPlayed, handleSkip };
}
