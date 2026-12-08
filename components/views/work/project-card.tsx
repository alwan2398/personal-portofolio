import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ROUTES, WORK_COPY, type ProjectItem } from "@/constant";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  zIndex: number;
  viewProjectLabel: string;
  isActive: boolean;
  isDimmed: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  onFocusCard: () => void;
}

export function ProjectCard({
  project,
  zIndex,
  viewProjectLabel,
  isActive,
  isDimmed,
  onActivate,
  onDeactivate,
  onFocusCard,
}: ProjectCardProps) {
  return (
    <div className="mx-auto grid w-full max-w-90 grid-cols-1 lg:mx-0 lg:h-full lg:max-w-none">
      <div
        data-work-placeholder={project.slug}
        aria-hidden="true"
        className="col-start-1 row-start-1 hidden h-full w-full items-center justify-center rounded-[20px] border border-graphite/20 bg-transparent lg:flex"
      >
        <span
          data-work-initial={project.slug}
          className="select-none font-primary text-[18vw] font-extrabold leading-none text-electric"
        >
          {project.initial}
        </span>
      </div>

      <div
        data-work-card-entry={project.slug}
        style={{ zIndex }}
        className="col-start-1 row-start-1 h-full w-full will-change-transform"
      >
        <div
          data-work-card-motion={project.slug}
          className="h-full w-full will-change-transform"
        >
          <Link
            href={`${ROUTES.project}/${project.slug}`}
            data-work-card-surface={project.slug}
            onMouseEnter={onActivate}
            onMouseLeave={onDeactivate}
            onFocus={() => {
              onFocusCard();
              onActivate();
            }}
            onBlur={onDeactivate}
            className={cn(
              "group relative flex h-full w-full flex-col rounded-[20px] bg-white px-5 py-5 text-graphite shadow-[0_14px_40px_rgba(26,26,30,0.08)] transition-[transform,filter] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric lg:px-7 lg:pt-6 lg:pb-5",
              isActive && "-translate-y-2 brightness-100",
              isDimmed && "brightness-75",
            )}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 left-2.5 h-1.5 w-1.5 rounded-full bg-graphite"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-graphite"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2.5 left-2.5 h-1.5 w-1.5 rounded-full bg-graphite"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 bottom-2.5 h-1.5 w-1.5 rounded-full bg-graphite"
            />

            <div className="w-full lg:flex lg:min-h-0 lg:flex-1 lg:items-center lg:justify-center lg:@container-size">
              <div className="relative isolate aspect-square w-full overflow-hidden rounded-[14px] bg-secondary lg:h-[100cqmin] lg:w-[100cqmin]">
                <Image
                  src={project.coverSrc}
                  alt={project.coverAlt}
                  fill
                  sizes={WORK_COPY.coverSizes}
                  className={cn(
                    "object-cover transition-transform duration-500 ease-out",
                    isActive && "scale-105",
                  )}
                />
              </div>
            </div>

            <div className="mt-5 flex shrink-0 flex-col items-center text-center">
              <span className="font-primary text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
                {project.category}
              </span>

              <h3 className="mt-2 flex flex-col items-center text-graphite">
                <span className="font-primary text-[clamp(1.75rem,8vw,2.5rem)] font-extrabold leading-none uppercase tracking-[-0.03em] lg:text-[clamp(1.75rem,3vw,3rem)]">
                  {project.nameLineOne}
                </span>
                <span className="mt-1.5 font-secondary text-lg font-normal leading-[1.2] italic">
                  {project.nameLineTwo}
                </span>
              </h3>

              <span
                aria-hidden="true"
                className="mt-4 inline-flex min-h-9 items-center justify-center gap-1.5 rounded-full border border-graphite bg-transparent px-4 text-xs font-medium tracking-[0.04em] text-graphite transition-colors group-hover:bg-graphite group-hover:text-white group-focus-visible:bg-graphite group-focus-visible:text-white"
              >
                <span>{viewProjectLabel}</span>
                <ArrowUpRight
                  size={WORK_COPY.buttonIconSize}
                  strokeWidth={WORK_COPY.buttonIconStrokeWidth}
                />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
