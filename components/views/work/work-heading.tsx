"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import {
  MEDIA_QUERIES,
  TRANSLATIONS,
  WORK_COPY,
  WORK_HEADING_ANIMATION_CONFIG,
  type Language,
} from "@/constant";

gsap.registerPlugin(ScrollTrigger, SplitText);

interface WorkHeadingProps {
  language: Language;
}

export function WorkHeading({ language }: WorkHeadingProps) {
  const blockRef = useRef<HTMLDivElement>(null);
  const headingTextRef = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const block = blockRef.current;
    const headingText = headingTextRef.current;
    const subtitle = subtitleRef.current;
    if (!block || !headingText || !subtitle) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        animated: "(prefers-reduced-motion: no-preference)",
        reduced: MEDIA_QUERIES.reducedMotion,
      },
      (context) => {
        if (context.conditions?.reduced) return;

        let cancelled = false;
        let headingSplit: SplitText | null = null;
        let trigger: ScrollTrigger | null = null;
        let tl: gsap.core.Timeline | null = null;

        const fontsReady = document.fonts
          ? document.fonts.ready
          : Promise.resolve();

        void fontsReady.then(() => {
          if (cancelled) return;

          headingSplit = SplitText.create(headingText, {
            type: "chars",
            mask: "chars",
            aria: "none",
          });

          gsap.set(headingSplit.chars, { yPercent: 105 });
          gsap.set(subtitle, {
            y: WORK_HEADING_ANIMATION_CONFIG.subtitleOffsetY,
            opacity: 0,
          });

          tl = gsap.timeline({ paused: true });
          tl.to(headingSplit.chars, {
            yPercent: 0,
            duration: WORK_HEADING_ANIMATION_CONFIG.charDuration,
            stagger: WORK_HEADING_ANIMATION_CONFIG.charStagger,
            ease: WORK_HEADING_ANIMATION_CONFIG.ease,
          }).to(
            subtitle,
            {
              y: 0,
              opacity: 1,
              duration: WORK_HEADING_ANIMATION_CONFIG.subtitleDuration,
              ease: WORK_HEADING_ANIMATION_CONFIG.ease,
            },
            "-=0.35"
          );

          trigger = ScrollTrigger.create({
            trigger: block,
            start: WORK_HEADING_ANIMATION_CONFIG.triggerStart,
            once: true,
            onEnter: () => tl?.play(),
          });

          if (
            trigger.progress > 0 ||
            block.getBoundingClientRect().top <= window.innerHeight * 0.8
          ) {
            tl.progress(1);
          }
        });

        return () => {
          cancelled = true;
          trigger?.kill();
          tl?.kill();
          headingSplit?.revert();
        };
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div
      ref={blockRef}
      data-work-heading
      className="flex min-h-[55svh] w-full flex-col items-center justify-center px-4 pt-24 pb-12 text-center lg:min-h-[65svh] lg:px-10 lg:pt-28 lg:pb-16"
    >
      <h2 className="font-primary text-[clamp(2.75rem,8vw,6.25rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-graphite">
        <span className="sr-only">{WORK_COPY.heading}</span>
        <span ref={headingTextRef} aria-hidden="true" className="inline-block">
          {WORK_COPY.heading}
        </span>
      </h2>

      <p
        ref={subtitleRef}
        className="mt-4 max-w-md font-secondary text-lg leading-relaxed text-muted-foreground sm:mt-5 sm:text-xl"
      >
        {TRANSLATIONS[language].work.subtitle}
      </p>
    </div>
  );
}
