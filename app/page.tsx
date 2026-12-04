import { HERO_COPY, SECTION_IDS } from "@/constant";
import { Preloader } from "@/components/layout/preloader";
import { Hero } from "@/components/views/hero";

export default function Home() {
  return (
    <>
      <Preloader />
      <main>
        <Hero />
        <section
          id={SECTION_IDS.work}
          aria-label={HERO_COPY.workSectionAria}
          className="min-h-[100svh] w-full bg-background"
        />
      </main>
    </>
  );
}
