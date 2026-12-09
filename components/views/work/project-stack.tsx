"use client";

import { useRef, type CSSProperties } from "react";
import {
  CARD_STACK_ANIMATION_CONFIG,
  PROJECTS,
  SECTION_IDS,
  type Language,
} from "@/constant";
import { useCardStack } from "@/hooks/use-card-stack";
import { ProjectCard } from "@/components/views/work/project-card";

interface ProjectStackProps {
  language: Language;
}

export function ProjectStack({ language }: ProjectStackProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  useCardStack({ stageRef, language });

  return (
    <div id={SECTION_IDS.workStage} className="w-full">
      <div
        ref={stageRef}
        data-project-stack
        style={
          {
            "--stack-perspective": `${CARD_STACK_ANIMATION_CONFIG.perspectivePx}px`,
          } as CSSProperties
        }
        className="group/stack mx-auto flex w-full flex-col items-center gap-[12svh] px-4 pb-24 [--work-header-h:64px] md:[--work-header-h:80px] lg:motion-safe:relative lg:motion-safe:block lg:motion-safe:h-svh lg:motion-safe:gap-0 lg:motion-safe:p-0 lg:motion-safe:perspective-(--stack-perspective)"
      >
        {PROJECTS.map((project, index) => (
          <div
            key={project.slug}
            data-project-stack-item={project.slug}
            style={
              {
                "--card-index": index,
                "--z-mobile": index + 1,
                "--z-desktop": PROJECTS.length - index,
              } as CSSProperties
            }
            className="group/card sticky top-[calc(var(--work-header-h)+8px)] z-(--z-mobile) w-full max-w-2xl backface-hidden max-lg:data-[mobile-unsticky=true]:relative max-lg:data-[mobile-unsticky=true]:top-auto lg:motion-safe:absolute lg:motion-safe:inset-0 lg:motion-safe:m-auto lg:motion-safe:z-(--z-desktop) lg:motion-safe:h-fit lg:motion-safe:w-fit lg:motion-safe:max-w-none lg:motion-safe:origin-bottom"
          >
            <ProjectCard project={project} language={language} />
          </div>
        ))}
      </div>
    </div>
  );
}
