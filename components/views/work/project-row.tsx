import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  ROUTES,
  TRANSLATIONS,
  WORK_COPY,
  type Language,
  type ProjectItem,
} from "@/constant";

interface ProjectRowProps {
  project: ProjectItem;
  language: Language;
}

export function ProjectRow({ project, language }: ProjectRowProps) {
  const features = project.features[language];
  const [paragraphOne, paragraphTwo] = project.paragraphs[language];
  const viewProjectLabel = `${TRANSLATIONS[language].work.viewProjectPrefix}: ${project.nameLineOne} ${project.nameLineTwo}`;

  return (
    <article data-project-row={project.slug} className="relative">
      <div
        data-row-line
        aria-hidden="true"
        className="h-0.5 w-full origin-left bg-graphite"
      />

      <div className="flex flex-col py-10 lg:grid lg:grid-cols-12 lg:gap-x-8 lg:py-16">
        <div className="lg:col-span-3">
          <div
            data-row-cover-mask
            className="aspect-square w-full overflow-hidden rounded-[12px] bg-white p-1 shadow-[0_10px_30px_rgba(26,26,30,0.08)]"
          >
            <div className="relative h-full w-full overflow-hidden rounded-[8px] bg-secondary">
              <Image
                src={project.coverSrc}
                alt={project.coverAlt[language]}
                fill
                sizes={WORK_COPY.coverSizes}
                data-row-cover-image
                className="object-cover will-change-transform"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col lg:col-span-3 lg:mt-0 lg:justify-between">
          <h3>
            <span
              data-row-name-one
              className="block font-primary text-[clamp(1.75rem,2.6vw,2.5rem)] font-extrabold leading-none uppercase tracking-[-0.02em] text-graphite"
            >
              {project.nameLineOne}
            </span>
            <span
              data-row-name-two
              className="mt-1.5 block font-secondary text-2xl font-normal leading-tight italic text-graphite"
            >
              {project.nameLineTwo}
            </span>
          </h3>

          <div className="mt-5 lg:mt-0">
            <span
              key={language}
              data-row-type
              className="block font-primary text-xs font-medium tracking-[0.04em] text-muted-foreground"
            >
              {project.type[language]}
            </span>
            <ul className="mt-1.5 space-y-0.5">
              {features.map((feature) => (
                <li
                  key={feature}
                  data-row-feature
                  className="font-primary text-sm font-bold leading-snug text-graphite"
                >
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col lg:col-span-6 lg:mt-0 lg:justify-between">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-8">
            <p
              key={`${language}-p1`}
              data-row-p1
              className="text-left font-secondary text-[17px] leading-[1.65] text-graphite"
            >
              {paragraphOne}
            </p>
            <p
              key={`${language}-p2`}
              data-row-p2
              className="text-left font-secondary text-[17px] leading-[1.65] text-graphite"
            >
              {paragraphTwo}
            </p>
          </div>

          <div data-row-button-mask className="mt-6 flex justify-end lg:mt-8">
            <Link
              href={`${ROUTES.project}/${project.slug}`}
              aria-label={viewProjectLabel}
              data-row-button
              data-project-pill
              className="group inline-flex h-11 w-23 items-center justify-center rounded-full border-[1.5px] border-graphite bg-transparent text-graphite transition-colors duration-200 hover:bg-graphite hover:text-background focus-visible:bg-graphite focus-visible:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric"
            >
              <ArrowUpRight
                size={WORK_COPY.arrowIconSize}
                strokeWidth={WORK_COPY.arrowIconStrokeWidth}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
