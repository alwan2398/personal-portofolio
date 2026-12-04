import { type RefObject } from "react";
import { Newsreader } from "next/font/google";
import { HERO_COPY, HERO_WEIGHT_CONFIG } from "@/constant";
import { cn } from "@/lib/utils";

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
});

interface HeadlineProps {
  headlineRef: RefObject<HTMLHeadingElement | null>;
}

export function Headline({ headlineRef }: HeadlineProps) {
  return (
    <h1
      ref={headlineRef}
      className="mx-auto text-center text-[clamp(2.5rem,13.5vw,4.5rem)] uppercase leading-[0.85] tracking-[-0.03em] text-graphite [font-kerning:none] md:text-[clamp(3.6rem,8.25vw,8.25rem)]"
    >
      <span className="sr-only">{HERO_COPY.headlineAria}</span>

      <span aria-hidden="true" className="flex flex-col items-center">
        <span className="flex flex-col items-center md:flex-row md:gap-[0.22em]">
          <span
            data-headline-segment
            data-weight-base={HERO_WEIGHT_CONFIG.heavyWeight}
            className="whitespace-nowrap font-primary font-extrabold"
          >
            {HERO_COPY.wordBuilding}
          </span>
          <span
            data-headline-segment
            data-weight-base={HERO_WEIGHT_CONFIG.heavyWeight}
            className="whitespace-nowrap font-primary font-extrabold"
          >
            {HERO_COPY.wordProducts}
          </span>
        </span>

        <span className="flex flex-col items-center md:flex-row md:items-baseline md:gap-[0.22em]">
          <span className="inline-flex items-baseline gap-[0.22em] whitespace-nowrap">
            <span
              data-headline-segment
              data-weight-base={HERO_WEIGHT_CONFIG.heavyWeight}
              className="whitespace-nowrap font-primary font-extrabold"
            >
              {HERO_COPY.wordNot}
            </span>
            <span
              data-headline-segment
              data-weight-base={HERO_WEIGHT_CONFIG.lightWeight}
              className={cn(
                newsreader.className,
                "whitespace-nowrap font-extralight"
              )}
            >
              {HERO_COPY.wordJust}
            </span>
          </span>
          <span
            data-headline-segment
            data-weight-base={HERO_WEIGHT_CONFIG.lightWeight}
            className={cn(
              newsreader.className,
              "whitespace-nowrap font-extralight"
            )}
          >
            {HERO_COPY.wordPages}
          </span>
        </span>
      </span>
    </h1>
  );
}
