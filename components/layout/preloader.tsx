"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  INTRO_CLIP,
  INTRO_IMAGE_SIZES,
  INTRO_IMAGES,
  INTRO_LABELS,
  SITE_NAME,
  TRANSLATIONS,
} from "@/constant";
import { useIntroTimeline } from "@/hooks/use-intro-timeline";
import { useLanguageStore } from "@/stores/language-store";
import { LOGO_BASE_CLASS } from "@/components/layout/logo";
import { cn } from "@/lib/utils";

export function Preloader() {
  const language = useLanguageStore((state) => state.language);
  const t = TRANSLATIONS[language];

  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const imageStackRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);

  const { hasPlayed, handleSkip } = useIntroTimeline({
    containerRef,
    bgRef,
    progressRef,
    imageStackRef,
    nameRef,
    descRef,
    skipRef,
    description: t.introDescription,
  });

  if (hasPlayed) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={INTRO_LABELS.regionAria}
      className="fixed inset-0 z-50 overflow-hidden motion-reduce:hidden"
    >
      <div
        ref={bgRef}
        data-preloader-bg
        className="absolute inset-0 bg-graphite"
        style={{ clipPath: INTRO_CLIP.full }}
      />

      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-20 h-1.5 origin-left scale-x-0 bg-electric"
      />

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-between gap-4 px-4 pt-10 pb-20 sm:px-8 sm:pt-12 md:pb-10">
        <div className="flex w-full flex-1 flex-col items-center justify-center gap-5 sm:gap-7">
          <div
            ref={imageStackRef}
            data-preloader-images
            className="relative aspect-square w-[clamp(144px,min(42vw,32svh),280px)] shrink-0 overflow-hidden"
          >
            {INTRO_IMAGES.map((src) => (
              <div
                key={src}
                data-preloader-frame
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: INTRO_CLIP.hiddenBottom }}
              >
                <div
                  data-preloader-img
                  className="relative h-full w-full scale-200"
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    preload
                    sizes={INTRO_IMAGE_SIZES}
                    className="object-cover object-top"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="w-full max-w-5xl text-center">
            <p
              ref={nameRef}
              className={cn(
                LOGO_BASE_CLASS,
                "text-[clamp(1.85rem,6vw,5.25rem)] text-white opacity-0",
              )}
            >
              {SITE_NAME}
            </p>
          </div>
        </div>

        <div className="w-full max-w-md shrink-0 text-center">
          <p
            ref={descRef}
            className="font-primary text-xs font-medium uppercase leading-relaxed tracking-[0.06em] text-white/90 opacity-0 sm:text-sm"
          >
            {t.introDescription}
          </p>
        </div>
      </div>

      <button
        ref={skipRef}
        type="button"
        data-intro-skip
        onClick={handleSkip}
        aria-label={t.introSkipAria}
        className="fixed right-4 bottom-4 z-60 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border border-white/55 bg-graphite px-4 text-xs font-medium uppercase tracking-[0.08em] text-white transition-colors hover:border-white hover:bg-white/10 active:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6 sm:bottom-6"
      >
        {t.introSkip}
      </button>
    </div>
  );
}
