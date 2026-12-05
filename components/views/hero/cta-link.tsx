"use client";

import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import {
  HERO_CTA_CONFIG,
  MEDIA_QUERIES,
  ROUTES,
  TRANSLATIONS,
} from "@/constant";
import { scrollToTarget } from "@/lib/scroll";
import { useLanguageStore } from "@/stores/language-store";

export function CtaLink() {
  const language = useLanguageStore((state) => state.language);
  const waveRef = useRef<SVGSVGElement>(null);
  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);

  const animateWave = useCallback((hidden: boolean) => {
    const wave = waveRef.current;
    if (!wave) return;
    if (window.matchMedia(MEDIA_QUERIES.reducedMotion).matches) return;

    gsap.to(wave, {
      xPercent: hidden
        ? HERO_CTA_CONFIG.hiddenOffsetPercent
        : HERO_CTA_CONFIG.visibleOffsetPercent,
      duration: HERO_CTA_CONFIG.slideDuration,
      ease: HERO_CTA_CONFIG.slideEase,
      overwrite: "auto",
    });
  }, []);

  const syncWave = useCallback(() => {
    animateWave(isHoveredRef.current || isFocusedRef.current);
  }, [animateWave]);

  useEffect(() => {
    const wave = waveRef.current;
    return () => {
      if (wave) {
        gsap.killTweensOf(wave);
      }
    };
  }, []);

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToTarget(ROUTES.workAnchor);
  };

  return (
    <a
      href={ROUTES.workAnchor}
      onClick={handleClick}
      onMouseEnter={() => {
        isHoveredRef.current = true;
        syncWave();
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        syncWave();
      }}
      onFocus={() => {
        isFocusedRef.current = true;
        syncWave();
      }}
      onBlur={() => {
        isFocusedRef.current = false;
        syncWave();
      }}
      className="inline-flex min-h-11 items-center gap-2.5 rounded-sm px-2 text-graphite focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric"
    >
      <span className="inline-flex flex-col items-stretch">
        <span className="font-secondary text-[1.25rem] leading-none tracking-[-0.01em]">
          {TRANSLATIONS[language].heroCta}
        </span>
        <span
          aria-hidden="true"
          className="mt-1 block h-[10px] w-full overflow-hidden"
        >
          <svg
            ref={waveRef}
            data-cta-wave
            viewBox={HERO_CTA_CONFIG.waveViewBox}
            preserveAspectRatio="none"
            fill="none"
            className="block h-full w-full text-electric will-change-transform"
          >
            <path
              d={HERO_CTA_CONFIG.wavePath}
              stroke="currentColor"
              strokeWidth={HERO_CTA_CONFIG.waveStrokeWidth}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </span>
      </span>

      <span
        aria-hidden="true"
        className="mb-1.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[3px] bg-electric text-white"
      >
        <ArrowDown
          size={HERO_CTA_CONFIG.arrowSize}
          strokeWidth={HERO_CTA_CONFIG.arrowStrokeWidth}
          aria-hidden="true"
        />
      </span>
    </a>
  );
}
