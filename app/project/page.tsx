import Link from "next/link";
import { NAV_THEMES, PROJECT_COPY, ROUTES } from "@/constant";

export default function ProjectPage() {
  return (
    <main
      data-nav-theme={NAV_THEMES.light}
      className="flex min-h-[100svh] w-full flex-col items-center justify-center gap-6 bg-background px-6 pt-20 text-center text-foreground"
    >
      <div className="flex max-w-md flex-col items-center gap-3">
        <h1 className="font-primary text-3xl font-bold tracking-tight text-graphite sm:text-4xl">
          {PROJECT_COPY.heading}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {PROJECT_COPY.placeholder}
        </p>
      </div>

      <Link
        href={ROUTES.home}
        className="inline-flex min-h-11 items-center justify-center rounded-md border border-graphite bg-card px-5 text-sm font-medium text-graphite transition-colors hover:bg-graphite hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric"
      >
        {PROJECT_COPY.backToHome}
      </Link>
    </main>
  );
}
