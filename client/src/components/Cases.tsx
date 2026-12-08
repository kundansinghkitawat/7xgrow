"use client";

import { useState } from "react";
import {
  categories,
  caseItems,
  type CaseItem,
  type Category,
} from "@/lib/caseItems";

type CaseCardProps = {
  item: CaseItem;
};

const hud =
  "[--c:1rem] md:[--c:1.5rem] [clip-path:polygon(var(--c)_0,calc(100%_-_6rem)_0,calc(100%_-_5rem)_0.75rem,100%_0.75rem,100%_calc(100%_-_var(--c)),calc(100%_-_var(--c))_100%,1rem_100%,0_calc(100%_-_1rem),0_var(--c))]";

function CaseCard({ item }: CaseCardProps) {
  return (
    <article className={`${hud} card-grad-v2 p-[0.1rem]`}>
      <div
        className={`${hud} h-full bg-black px-3.5 py-3 relative flex flex-col justify-between items-start`}
      >
        <span className="bg-white/17 absolute right-1 top-4 px-1.5 py-0.5 text-xs font-medium rounded-md rounded-tr-sm rounded-bl-sm text-white/50">
          {item.tag}
        </span>

        <div className="mt-3 flex flex-col justify-center items-start">
          <h3 className="text-2xl font-number italic-skew leading-none">
            {item.metric}
          </h3>
          <p className="leading-none text-white/50 text-[0.75rem] tracking-tight">
            {item.metricLabel}
          </p>
        </div>

        <div className="flex flex-col justify-between items-start gap-1.5 text-sm tracking-tight">
          <h4 className="mt-7.5 text-lg font-semibold">{item.title}</h4>
          <p className="leading-snug opacity-60">{item.description}</p>
        </div>
        <span className="text-xs text-white/40 mt-5 underline hover:text-brand-pink font-semibold cursor-pointer">
          Read Case Study
        </span>
      </div>
    </article>
  );
}

export default function Cases() {
  const [active, setActive] = useState<Category>("All Work");

  const filtered =
    active === "All Work"
      ? caseItems
      : caseItems.filter((item) => item.categories.includes(active));

  return (
    <section className="">
      <div className="horizontal-padding-style">
        <div className="relative mx-auto flex max-w-fit flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full bg-background p-1 md:gap-x-5">
          {categories.map((category) => (
            <button
              className={`${active === category ? "bg-brand-pink text-black font-medium border-2 border-brand-pink" : "bg-transparent text-white/40 border-2 border-white/15"} text-center text-sm sm:text-base md:text-lg px-3 py-1 rounded-full tracking-tight cursor-pointer`}
              key={category}
              onClick={() => setActive(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="section-style vertical-margin-style horizontal-padding-style grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {filtered.map((item) => (
          <CaseCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}
