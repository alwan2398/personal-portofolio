"use client";

import { useRef } from "react";
import { ABOUT_COPY, ABOUT_LETTER_CONFIG, TRANSLATIONS } from "@/constant";
import { useLetterUnfold } from "@/hooks/use-letter-unfold";
import { useLanguageStore } from "@/stores/language-store";
import { LetterContent } from "@/components/views/about/letter-content";

function PaperGrain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-[0.06]"
      style={{ backgroundImage: ABOUT_LETTER_CONFIG.paperGrainDataUri }}
    />
  );
}

function CreaseLine() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-2"
      style={{ backgroundImage: ABOUT_LETTER_CONFIG.creaseGradient }}
    />
  );
}

export function Letter() {
  const language = useLanguageStore((state) => state.language);

  const letterRef = useRef<HTMLElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const middlePanelRef = useRef<HTMLDivElement>(null);
  const bottomPanelRef = useRef<HTMLDivElement>(null);
  const middleFrontShadeRef = useRef<HTMLDivElement>(null);
  const middleBackShadeRef = useRef<HTMLDivElement>(null);
  const bottomFrontShadeRef = useRef<HTMLDivElement>(null);
  const bottomBackShadeRef = useRef<HTMLDivElement>(null);

  const { isReducedMotion, panelHeight, totalHeight, handleImageLoad } =
    useLetterUnfold({
      letterRef,
      measureRef,
      stageRef,
      shadowRef,
      middlePanelRef,
      bottomPanelRef,
      middleFrontShadeRef,
      middleBackShadeRef,
      bottomFrontShadeRef,
      bottomBackShadeRef,
      language,
    });

  const { photoAlt, paragraphs } = TRANSLATIONS[language].aboutLetter;

  if (isReducedMotion) {
    return (
      <article
        ref={letterRef}
        data-about-letter
        data-letter-mode="flat"
        className="relative w-full overflow-hidden bg-white shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
      >
        <LetterContent language={language} />
        <PaperGrain />
      </article>
    );
  }

  return (
    <article
      ref={letterRef}
      data-about-letter
      data-letter-mode="trifold"
      className="relative w-full"
      style={totalHeight > 0 ? { height: `${totalHeight}px` } : undefined}
    >
      <div className="sr-only">
        <p>{photoAlt}</p>
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        <p>{ABOUT_COPY.signatureName}</p>
        <p>{ABOUT_COPY.signatureRole}</p>
      </div>

      {/* Off-screen height measurer reserves unfolded space before client measurement completes. */}
      <div
        ref={measureRef}
        aria-hidden="true"
        className={
          totalHeight > 0
            ? "pointer-events-none invisible absolute inset-x-0 top-0"
            : "pointer-events-none invisible relative w-full"
        }
      >
        <LetterContent
          language={language}
          decorative
          onImageLoad={handleImageLoad}
        />
      </div>

      {panelHeight > 0 ? (
        <div
          aria-hidden="true"
          className="relative h-full w-full"
          style={{ perspective: `${ABOUT_LETTER_CONFIG.perspectivePx}px` }}
        >
          <div
            ref={stageRef}
            data-letter-stage
            className="relative h-full w-full origin-top"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              ref={shadowRef}
              data-letter-shadow
              className="pointer-events-none absolute inset-x-0 top-0 shadow-[0_24px_60px_rgba(0,0,0,0.38)]"
              style={{ height: `${panelHeight}px` }}
            />

            <div
              data-letter-panel="1"
              className="relative w-full"
              style={{
                height: `${panelHeight}px`,
                transform: "translateZ(0px)",
                transformStyle: "preserve-3d",
              }}
            >
              <div className="absolute inset-0 overflow-hidden bg-white backface-hidden">
                <div className="w-full">
                  <LetterContent language={language} />
                </div>
                <PaperGrain />
              </div>
              <div className="absolute inset-0 overflow-hidden bg-white backface-hidden transform-[rotateX(180deg)]">
                <PaperGrain />
              </div>
            </div>

            <div
              ref={middlePanelRef}
              data-letter-panel="2"
              className="absolute inset-x-0 origin-top"
              style={{
                top: `${panelHeight}px`,
                height: `${panelHeight}px`,
                transformStyle: "preserve-3d",
              }}
            >
              <div className="absolute inset-0 overflow-hidden bg-white backface-hidden">
                <div
                  className="w-full"
                  style={{ transform: `translateY(-${panelHeight}px)` }}
                >
                  <LetterContent language={language} decorative />
                </div>
                <PaperGrain />
                <CreaseLine />
                <div
                  ref={middleFrontShadeRef}
                  data-fold-shade="2-front"
                  className="pointer-events-none absolute inset-0 z-10 bg-graphite opacity-0"
                />
              </div>

              <div className="absolute inset-0 overflow-hidden bg-white backface-hidden transform-[rotateX(180deg)]">
                <PaperGrain />
                <div
                  ref={middleBackShadeRef}
                  data-fold-shade="2-back"
                  className="pointer-events-none absolute inset-0 z-10 bg-graphite opacity-0"
                />
              </div>

              <div
                ref={bottomPanelRef}
                data-letter-panel="3"
                className="absolute inset-x-0 top-full origin-top"
                style={{
                  height: `${panelHeight}px`,
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="absolute inset-0 overflow-hidden bg-white backface-hidden">
                  <div
                    className="w-full"
                    style={{ transform: `translateY(-${panelHeight * 2}px)` }}
                  >
                    <LetterContent language={language} decorative />
                  </div>
                  <PaperGrain />
                  <CreaseLine />
                  <div
                    ref={bottomFrontShadeRef}
                    data-fold-shade="3-front"
                    className="pointer-events-none absolute inset-0 z-10 bg-graphite opacity-0"
                  />
                </div>

                <div className="absolute inset-0 overflow-hidden bg-white backface-hidden transform-[rotateX(180deg)]">
                  <PaperGrain />
                  <div
                    ref={bottomBackShadeRef}
                    data-fold-shade="3-back"
                    className="pointer-events-none absolute inset-0 z-10 bg-graphite opacity-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </article>
  );
}
