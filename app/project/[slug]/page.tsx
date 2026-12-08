import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  DEFAULT_LANGUAGE,
  NAV_THEMES,
  PROJECTS,
  ROUTES,
  TRANSLATIONS,
} from "@/constant";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

async function ProjectDetailHeader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const copy = TRANSLATIONS[DEFAULT_LANGUAGE].work;

  return (
    <div className="flex max-w-md flex-col items-center gap-2">
      <span className="font-primary text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
        {project.type[DEFAULT_LANGUAGE]}
      </span>
      <h1 className="font-primary text-3xl font-extrabold tracking-tight text-graphite sm:text-5xl">
        {project.nameLineOne}{" "}
        <span className="font-secondary font-normal italic">
          {project.nameLineTwo}
        </span>
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
        {copy.detailPlaceholder}
      </p>
    </div>
  );
}

export default function ProjectDetailPage({
  params,
}: PageProps<"/project/[slug]">) {
  const copy = TRANSLATIONS[DEFAULT_LANGUAGE].work;

  return (
    <main
      data-nav-theme={NAV_THEMES.light}
      className="flex min-h-svh w-full flex-col items-center justify-center gap-6 bg-background px-6 pt-20 text-center text-foreground"
    >
      <Suspense fallback={<div className="min-h-30 w-full max-w-md" />}>
        <ProjectDetailHeader params={params} />
      </Suspense>

      <Link
        href={`${ROUTES.home}${ROUTES.workAnchor}`}
        className="inline-flex min-h-11 items-center justify-center rounded-md border border-graphite bg-card px-5 text-sm font-medium text-graphite transition-colors hover:bg-graphite hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric"
      >
        {copy.backToWork}
      </Link>
    </main>
  );
}
