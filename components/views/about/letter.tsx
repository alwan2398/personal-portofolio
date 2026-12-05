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
      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[8px]"
      style={{ backgroundImage: ABOUT_LETTER_CONFIG.creaseGradient }}
    />
  );
}

export function Letter() {
  const language = useLanguageStore((state) => state.language);

  const measureRef = useRef<HTMLDivElement>(null);
  const crease1Ref = useRef<HTMLDivElement>(null);
  const crease2Ref = useRef<HTMLDivElement>(null);
  const middlePanelRef = useRef<HTMLDivElement>(null);
  const bottomPanelRef = useRef<HTMLDivElement>(null);
  const middleShadeRef = useRef<HTMLDivElement>(null);
  const bottomShadeRef = useRef<HTMLDivElement>(null);

  const { isReducedMotion, panelHeight, totalHeight, handleImageLoad } =
    useLetterUnfold({
      measureRef,
      crease1Ref,
      crease2Ref,
      middlePanelRef,
      bottomPanelRef,
      middleShadeRef,
      bottomShadeRef,
      language,
    });

  const { photoAlt, paragraphs } = TRANSLATIONS[language].aboutLetter;

  if (isReducedMotion) {
    return (
      <article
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
        <>
          <div
            ref={crease1Ref}
            data-crease-trigger="1"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 h-px"
            style={{ top: `${panelHeight}px` }}
          />
          <div
            ref={crease2Ref}
            data-crease-trigger="2"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 h-px"
            style={{ top: `${panelHeight * 2}px` }}
          />

          <div
            aria-hidden="true"
            className="relative h-full w-full"
            style={{
              perspective: `${ABOUT_LETTER_CONFIG.perspectivePx}px`,
              transformStyle: "preserve-3d",
            }}
          >
            <div
              data-letter-panel="1"
              className="relative w-full overflow-hidden bg-white shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
              style={{ height: `${panelHeight}px`, transform: "translateZ(0px)" }}
            >
              <div className="w-full">
                <LetterContent language={language} />
              </div>
              <PaperGrain />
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
              <div className="absolute inset-0 overflow-hidden bg-white shadow-[0_24px_60px_rgba(0,0,0,0.3)] [backface-visibility:hidden]">
                <div
                  className="w-full"
                  style={{ transform: `translateY(-${panelHeight}px)` }}
                >
                  <LetterContent language={language} decorative />
                </div>
                <PaperGrain />
                <CreaseLine />
                <div
                  ref={middleShadeRef}
                  data-fold-shade="2"
                  className="pointer-events-none absolute inset-0 z-10 bg-graphite opacity-0"
                />
              </div>

              <div className="absolute inset-0 overflow-hidden bg-white [backface-visibility:hidden] [transform:rotateX(180deg)]">
                <PaperGrain />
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
                <div className="absolute inset-0 overflow-hidden bg-white shadow-[0_24px_60px_rgba(0,0,0,0.3)] [backface-visibility:hidden]">
                  <div
                    className="w-full"
                    style={{ transform: `translateY(-${panelHeight * 2}px)` }}
                  >
                    <LetterContent language={language} decorative />
                  </div>
                  <PaperGrain />
                  <CreaseLine />
                  <div
                    ref={bottomShadeRef}
                    data-fold-shade="3"
                    className="pointer-events-none absolute inset-0 z-10 bg-graphite opacity-0"
                  />
                </div>

                <div className="absolute inset-0 overflow-hidden bg-white [backface-visibility:hidden] [transform:rotateX(180deg)]">
                  <PaperGrain />
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </article>
  );
}
