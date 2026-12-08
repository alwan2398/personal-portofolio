import { TRANSLATIONS, WORK_COPY, type Language } from "@/constant";

interface WorkHeadingProps {
  language: Language;
}

export function WorkHeading({ language }: WorkHeadingProps) {
  return (
    <div
      data-work-heading
      className="flex min-h-[55svh] w-full flex-col items-center justify-center px-4 pt-24 pb-12 text-center lg:min-h-[65svh] lg:px-10 lg:pt-28 lg:pb-16"
    >
      <h2 className="font-primary text-[clamp(2.75rem,8vw,6.25rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-graphite">
        {WORK_COPY.heading}
      </h2>

      <p className="mt-4 max-w-md font-secondary text-lg leading-relaxed text-muted-foreground sm:mt-5 sm:text-xl">
        {TRANSLATIONS[language].work.subtitle}
      </p>
    </div>
  );
}
