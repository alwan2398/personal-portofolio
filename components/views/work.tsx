"use client";

import { useRef } from "react";
import { NAV_THEMES, PROJECTS, SECTION_IDS, TRANSLATIONS } from "@/constant";
import { useProjectReveal } from "@/hooks/use-project-reveal";
import { useLanguageStore } from "@/stores/language-store";
import { ProjectRow } from "@/components/views/work/project-row";
import { WorkHeading } from "@/components/views/work/work-heading";

export function Work() {
  const language = useLanguageStore((state) => state.language);
  const t = TRANSLATIONS[language];
  const listRef = useRef<HTMLDivElement>(null);

  useProjectReveal({ listRef, language });

  return (
    <section
      id={SECTION_IDS.work}
      data-nav-theme={NAV_THEMES.light}
      aria-label={t.sections.work}
      className="relative w-full bg-background text-graphite"
    >
      <WorkHeading language={language} />

      <div ref={listRef} className="mx-auto w-full px-4 pb-20 lg:px-10 lg:pb-28">
        {PROJECTS.map((project) => (
          <ProjectRow
            key={project.slug}
            project={project}
            language={language}
          />
        ))}
        <div aria-hidden="true" className="h-0.5 w-full bg-graphite" />
      </div>
    </section>
  );
}
