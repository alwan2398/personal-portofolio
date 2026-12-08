import { type RefObject } from "react";
import { TRANSLATIONS, WORK_COPY, type Language } from "@/constant";

interface WorkHeadingProps {
  headingBlockRef: RefObject<HTMLDivElement | null>;
  headingTextRef: RefObject<HTMLSpanElement | null>;
  subtitleRef: RefObject<HTMLParagraphElement | null>;
  language: Language;
}

export function WorkHeading({
  headingBlockRef,
  headingTextRef,
  subtitleRef,
  language,
}: WorkHeadingProps) {
  return (
    <div
      ref={headingBlockRef}
      data-work-heading
      className="flex min-h-[70svh] w-full flex-col items-center justify-center px-6 pt-20 text-center md:px-10"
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
