"use client";

import { NAV_THEMES, SECTION_IDS, TRANSLATIONS } from "@/constant";
import { useLanguageStore } from "@/stores/language-store";
import { ProjectStack } from "@/components/views/work/project-stack";
import { WorkHeading } from "@/components/views/work/work-heading";

export function Work() {
  const language = useLanguageStore((state) => state.language);
  const t = TRANSLATIONS[language];

  return (
    <section
      id={SECTION_IDS.work}
      data-nav-theme={NAV_THEMES.light}
      aria-label={t.sections.work}
      className="relative w-full bg-background text-graphite"
    >
      <WorkHeading language={language} />
      <ProjectStack language={language} />
    </section>
  );
}
