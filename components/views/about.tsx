import { ABOUT_COPY, NAV_THEMES, SECTION_IDS } from "@/constant";
import { Letter } from "@/components/views/about/letter";

export function About() {
  return (
    <section
      id={SECTION_IDS.about}
      data-nav-theme={NAV_THEMES.dark}
      aria-label={ABOUT_COPY.headlineAria}
      className="relative w-full overflow-x-clip bg-graphite text-white"
    >
      <div className="relative mx-auto grid w-full grid-cols-1 px-4 pt-28 pb-24 md:pt-36 md:pb-32">
        <h2 className="col-start-1 row-start-1 self-start select-none text-center font-primary text-[clamp(3.1rem,17.5vw,16.5rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.03em] text-white">
          <span className="sr-only">{ABOUT_COPY.headlineAria}</span>
          <span aria-hidden="true" className="block whitespace-nowrap">
            {ABOUT_COPY.headlineLines[0]}
          </span>
          <span aria-hidden="true" className="block whitespace-nowrap">
            {ABOUT_COPY.headlineLines[1]}
          </span>
          <span aria-hidden="true" className="block whitespace-nowrap">
            {ABOUT_COPY.headlineLines[2]}
          </span>
        </h2>

        <div className="relative z-10 col-start-1 row-start-1 mx-auto w-full max-w-[640px] pt-8 md:pt-12">
          <Letter />
        </div>
      </div>
    </section>
  );
}
