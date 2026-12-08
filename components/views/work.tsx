"use client";

import { useRef, useState } from "react";
import {
  NAV_THEMES,
  PROJECTS,
  SECTION_IDS,
  TRANSLATIONS,
} from "@/constant";
import { useWorkTimeline } from "@/hooks/use-work-timeline";
import { useLanguageStore } from "@/stores/language-store";
import { ProjectCard } from "@/components/views/work/project-card";
import { WorkHeading } from "@/components/views/work/work-heading";

export function Work() {
  const language = useLanguageStore((state) => state.language);
  const t = TRANSLATIONS[language];

  const headingBlockRef = useRef<HTMLDivElement>(null);
  const headingTextRef = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const { canHover, isPinnedMode, cardsLanded, ensureCardVisible } =
    useWorkTimeline({
      headingBlockRef,
      headingTextRef,
      subtitleRef,
      stageRef,
      language,
    });

  const interactiveHoverEnabled = canHover && cardsLanded;

  return (
    <section
      id={SECTION_IDS.work}
      data-nav-theme={NAV_THEMES.light}
      aria-label={t.sections.work}
      className="relative w-full overflow-x-clip bg-background text-graphite"
    >
      <WorkHeading
        headingBlockRef={headingBlockRef}
        headingTextRef={headingTextRef}
        subtitleRef={subtitleRef}
        language={language}
      />

      <div
        ref={stageRef}
        data-work-stage
        data-pinned-mode={isPinnedMode ? "true" : "false"}
        data-cards-landed={cardsLanded ? "true" : "false"}
        className="relative flex w-full items-center justify-center px-4 pb-20 lg:h-svh lg:items-stretch lg:px-7 lg:pt-20 lg:pb-7"
      >
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:mx-0 lg:h-full lg:max-w-none lg:grid-cols-3 lg:gap-3.5">
          {PROJECTS.map((project, index) => {
            const isActive =
              interactiveHoverEnabled && activeSlug === project.slug;
            const isDimmed =
              interactiveHoverEnabled &&
              activeSlug !== null &&
              activeSlug !== project.slug;

            return (
              <ProjectCard
                key={project.slug}
                project={project}
                zIndex={PROJECTS.length - index}
                viewProjectLabel={t.work.viewProject}
                isActive={isActive}
                isDimmed={isDimmed}
                onActivate={() => {
                  if (interactiveHoverEnabled) {
                    setActiveSlug(project.slug);
                  }
                }}
                onDeactivate={() => setActiveSlug(null)}
                onFocusCard={() => ensureCardVisible(index)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
