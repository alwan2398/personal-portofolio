import {
  DEFAULT_LANGUAGE,
  NAV_THEMES,
  SECTION_IDS,
  TRANSLATIONS,
} from "@/constant";
import { Preloader } from "@/components/layout/preloader";
import { About } from "@/components/views/about";
import { Hero } from "@/components/views/hero";

const defaultSections = TRANSLATIONS[DEFAULT_LANGUAGE].sections;

export default function Home() {
  return (
    <>
      <Preloader />
      <main>
        <Hero />
        <About />
        <section
          id={SECTION_IDS.work}
          data-nav-theme={NAV_THEMES.light}
          aria-label={defaultSections.work}
          className="min-h-[100svh] w-full bg-background"
        />
        <section
          id={SECTION_IDS.services}
          data-nav-theme={NAV_THEMES.light}
          aria-label={defaultSections.services}
          className="min-h-[100svh] w-full bg-background"
        />
        <section
          id={SECTION_IDS.contact}
          data-nav-theme={NAV_THEMES.dark}
          aria-label={defaultSections.contact}
          className="min-h-[100svh] w-full bg-graphite"
        />
      </main>
    </>
  );
}
