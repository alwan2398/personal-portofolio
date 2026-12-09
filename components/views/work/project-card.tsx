import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  ROUTES,
  TRANSLATIONS,
  WORK_COPY,
  type Language,
  type ProjectCardColor,
  type ProjectItem,
} from "@/constant";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  language: Language;
}

const CARD_COLOR_STYLES: Record<
  ProjectCardColor,
  {
    surface: string;
    divider: string;
    button: string;
  }
> = {
  electric: {
    surface: "bg-electric text-white",
    divider: "bg-white",
    button:
      "border-white text-white hover:bg-white hover:text-electric focus-visible:bg-white focus-visible:text-electric focus-visible:outline-white",
  },
  lime: {
    surface: "bg-lime text-graphite",
    divider: "bg-graphite",
    button:
      "border-graphite text-graphite hover:bg-graphite hover:text-lime focus-visible:bg-graphite focus-visible:text-lime focus-visible:outline-graphite",
  },
  orange: {
    surface: "bg-orange text-graphite",
    divider: "bg-graphite",
    button:
      "border-graphite text-graphite hover:bg-graphite hover:text-orange focus-visible:bg-graphite focus-visible:text-orange focus-visible:outline-graphite",
  },
  graphite: {
    surface: "bg-graphite text-white",
    divider: "bg-white",
    button:
      "border-white text-white hover:bg-white hover:text-graphite focus-visible:bg-white focus-visible:text-graphite focus-visible:outline-white",
  },
};

export function ProjectCard({ project, language }: ProjectCardProps) {
  const palette = CARD_COLOR_STYLES[project.cardColor];
  const viewProjectLabel = TRANSLATIONS[language].work.viewProject;
  const fullName = `${project.nameLineOne} ${project.nameLineTwo}`;

  return (
    <article
      data-project-card={project.slug}
      data-card-color={project.cardColor}
      className={cn(
        "flex w-full flex-col gap-4 rounded-[16px] p-4 antialiased shadow-[0_18px_48px_rgba(26,26,30,0.12)] lg:motion-safe:grid lg:motion-safe:h-(--deck-card-height,auto) lg:motion-safe:w-[min(1100px,88vw)] lg:motion-safe:grid-cols-2 lg:motion-safe:gap-6 lg:motion-safe:p-6 lg:motion-safe:group-data-[card-density=tight]/stack:py-5 lg:motion-safe:group-data-[card-density=compact]/stack:py-4",
        palette.surface,
      )}
    >
      <div className="relative aspect-16/10 w-full overflow-hidden rounded-[12px] bg-black/10 lg:aspect-4/3 lg:motion-safe:order-2 lg:motion-safe:aspect-auto lg:motion-safe:h-full lg:motion-safe:min-h-0">
        <Image
          src={project.coverSrc}
          alt={project.coverAlt[language]}
          fill
          sizes={WORK_COPY.coverSizes}
          className="object-cover"
        />
      </div>

      <div className="flex flex-col lg:motion-safe:order-1 lg:motion-safe:min-h-0 lg:motion-safe:justify-start">
        <h3>
          <span className="block font-primary text-[clamp(2rem,3.4vw,3.25rem)] font-extrabold leading-[0.95] uppercase tracking-[-0.02em]">
            {project.nameLineOne}
          </span>
          <span className="mt-1 block font-secondary text-[clamp(1.25rem,1.8vw,1.75rem)] font-normal leading-tight italic">
            {project.nameLineTwo}
          </span>
        </h3>

        <div
          aria-hidden="true"
          className={cn(
            "mt-3 h-0.5 w-full lg:mt-4 lg:motion-safe:group-data-[card-density=tight]/stack:mt-3 lg:motion-safe:group-data-[card-density=compact]/stack:mt-2.5",
            palette.divider,
          )}
        />

        <p
          data-card-summary
          className="mt-4 font-secondary text-base leading-[1.6] max-lg:group-data-[mobile-clamped=true]/card:line-clamp-5 lg:motion-safe:group-data-[card-density=tight]/stack:mt-3 lg:motion-safe:group-data-[card-density=compact]/stack:mt-2.5 lg:motion-safe:group-data-[card-density=compact]/stack:text-[15px] lg:motion-safe:group-data-[card-density=compact]/stack:leading-normal"
        >
          {project.summary[language]}
        </p>

        <p
          data-card-detail
          className="mt-3 hidden font-secondary text-base leading-[1.6] lg:block lg:motion-safe:group-data-[card-density=tight]/stack:mt-2.5 lg:motion-safe:group-data-[card-density=compact]/stack:mt-2 lg:motion-safe:group-data-[card-density=compact]/stack:text-[15px] lg:motion-safe:group-data-[card-density=compact]/stack:leading-normal"
        >
          {project.paragraphs[language][0]}
        </p>

        <span
          data-card-type
          className="mt-4 block font-primary text-xs font-bold uppercase tracking-[0.08em] lg:motion-safe:group-data-[card-density=tight]/stack:mt-3 lg:motion-safe:group-data-[card-density=compact]/stack:mt-2.5"
        >
          {project.type[language]}
        </span>

        <div className="mt-6 lg:motion-safe:group-data-[card-density=compact]/stack:mt-5">
          <Link
            href={`${ROUTES.project}/${project.slug}`}
            aria-label={`${viewProjectLabel}: ${fullName}`}
            data-card-view-link={project.slug}
            className={cn(
              "group inline-flex h-11 w-full items-center justify-between rounded-full border-[1.5px] bg-transparent px-5 font-primary text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 lg:motion-safe:group-data-[card-density=compact]/stack:h-10",
              palette.button,
            )}
          >
            <span className="whitespace-nowrap">{viewProjectLabel}</span>
            <ArrowUpRight
              size={WORK_COPY.arrowIconSize}
              strokeWidth={WORK_COPY.arrowIconStrokeWidth}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
