import Image from "next/image";
import { ABOUT_COPY, TRANSLATIONS, type Language } from "@/constant";

interface LetterContentProps {
  language: Language;
  decorative?: boolean;
  onImageLoad?: () => void;
}

export function LetterContent({
  language,
  decorative = false,
  onImageLoad,
}: LetterContentProps) {
  const { photoAlt, paragraphs } = TRANSLATIONS[language].aboutLetter;

  return (
    <div className="flex w-full flex-col items-center px-6 py-10 text-graphite sm:px-12 sm:py-14">
      <div className="relative h-20 w-20 overflow-hidden rounded-full sm:h-22 sm:w-22">
        <Image
          src={ABOUT_COPY.photoSrc}
          alt={decorative ? "" : photoAlt}
          fill
          sizes={ABOUT_COPY.photoSizes}
          onLoad={onImageLoad}
          className="object-cover object-top"
        />
      </div>

      <div className="mt-8 flex w-full flex-col gap-5 font-secondary text-[1.0625rem] leading-[1.7] text-graphite sm:mt-10 sm:gap-6 sm:text-[1.125rem]">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-8 flex w-full flex-col items-start gap-1 sm:mt-10">
        <p className="font-secondary text-xl italic text-graphite sm:text-2xl">
          {ABOUT_COPY.signatureName}
        </p>
        <p className="font-primary text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
          {ABOUT_COPY.signatureRole}
        </p>
      </div>
    </div>
  );
}
