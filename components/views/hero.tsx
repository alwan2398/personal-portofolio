"use client";

import { useRef } from "react";
import { HERO_COPY, NAV_THEMES, SITE_NAME } from "@/constant";
import { useCursorImage } from "@/hooks/use-cursor-image";
import { useWeightProximity } from "@/hooks/use-weight-proximity";
import { CtaLink } from "@/components/views/hero/cta-link";
import { CursorImage } from "@/components/views/hero/cursor-image";
import { Headline } from "@/components/views/hero/headline";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useWeightProximity({ containerRef: heroRef, headlineRef });
  const { activeIndex, isEnabled } = useCursorImage({
    containerRef: heroRef,
    cardRef,
  });

  return (
    <section
      ref={heroRef}
      data-nav-theme={NAV_THEMES.light}
      aria-label={SITE_NAME}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-background px-4 pt-20 pb-12 text-graphite sm:px-8"
    >
      {isEnabled ? (
        <CursorImage cardRef={cardRef} activeIndex={activeIndex} />
      ) : null}

      <div className="relative z-10 flex w-full flex-col items-center text-center">
        <p className="font-secondary text-[clamp(1.375rem,2.4vw,2.125rem)] leading-none tracking-[-0.02em] text-graphite">
          <span className="block">{HERO_COPY.subtitleLineOne}</span>
          <span className="block">{HERO_COPY.subtitleLineTwo}</span>
        </p>

        <div className="mt-6 w-full">
          <Headline headlineRef={headlineRef} />
        </div>

        <div className="mt-6">
          <CtaLink />
        </div>
      </div>
    </section>
  );
}
