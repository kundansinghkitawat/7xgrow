"use client";

import Link from "next/link";
import Button from "@/components/ui/Button";
import type { ServiceDetail } from "@/lib/serviceDetails";
import { Bush } from "@/components/Bush";
import { HeroSubHeadings } from "@/components/HeroSubHeadings";
import { Companies } from "@/components/Companies";

type Props = {
  hero: ServiceDetail["hero"];
};

export function ServiceSlugHero({ hero }: Props) {
  const [firstWord, ...restWords] = hero.title.split(" ");

  return (
    <section className="section-style horizontal-padding-style vertical-padding-style min-h-[calc(100svh-60px)] md:min-h-svh flex flex-col justify-center items-center relative isolate ">
      <h1 className="relative flex flex-col select-none w-full md:w-fit">
        <span className="relative z-20 text-sm lg:text-base leading-snug lg:leading-0 self-center text-white font-medium tracking-tight md:mb-4">
          {hero.badge}
        </span>

        <div className="relative z-0 text-5xl lg:text-6xl leading-none md:leading-[1.1] tracking-tight font-semibold text-center">
          <span className="inline-block text-transparent brand-gradient bg-clip-text mr-[1vw] pb-[0.15em] -mb-[0.15em] md:pb-0 md:mb-0">
            {firstWord}{" "}
          </span>
          <span className="md:hidden">
            <br />
          </span>
          <span className="text-white mix-blend-difference text-right">
            {restWords.join(" ")}
          </span>
        </div>
      </h1>

      <Bush />

      {/* hero subheadings */}
      <HeroSubHeadings className="z-30 sm:w-2/3">
        {hero.description}
      </HeroSubHeadings>

      <Companies />

      <div className="">
        <div className="flex justify-center items-center gap-2.5 mt-10">
          <Button>
            <Link href="/contact">{hero.primaryCta}</Link>
          </Button>
          <Button variant="secondary">
            <Link href="/cases">{hero.secondaryCta}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
