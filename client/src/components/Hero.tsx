import { HeroSubHeadings } from "./HeroSubHeadings";
import { Bush } from "./Bush";
import { Companies } from "./Companies";
import { HeroButton } from "./HeroButtons";

export function Hero() {
  const heroSubheadings =
    "We help businesses improve visibility, attract the right audience, and convert traffic into measurable growth through SEO, paid media, and data-driven systems.";

  return (
    <section className="section-style horizontal-padding-style vertical-padding-style min-h-[calc(100svh-60px)] md:min-h-svh flex flex-col justify-center items-center relative isolate ">
      {/* hero headings */}
      <h1 className="relative flex flex-col select-none w-full md:w-fit">
        <span className="relative z-20 text-sm lg:text-base leading-snug lg:leading-0 self-center text-white font-medium tracking-tight">
          Built for Sustainable Growth
        </span>

        <div className="relative z-0 text-6xl sm:text-7xl lg:text-8xl leading-none md:leading-[1.15] tracking-tight font-semibold text-center">
          <span className="inline-block text-transparent brand-gradient bg-clip-text mr-[1vw] pb-[0.15em] -mb-[0.15em] md:pb-0 md:mb-0">
            Digital{" "}
          </span>
          <span className="md:hidden">
            <br />
          </span>
          <span className="text-white mix-blend-difference text-right">
            Marketing
          </span>
        </div>
      </h1>

      {/* colorful bush transparent hero */}
      <Bush />

      {/* hero subheadings */}
      <HeroSubHeadings className="z-30 sm:w-2/3">
        {heroSubheadings}
      </HeroSubHeadings>

      <HeroButton />

      <Companies />
    </section>
  );
}
