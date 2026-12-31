import { Banner } from "@/components/Banner";
import { BoxPointIcon } from "@/components/Icons";
import type { ServiceDetail } from "@/lib/serviceDetails";

type Props = {
  why: ServiceDetail["why"];
};

export function ServiceSlugWhy({ why }: Props) {
  return (
    <section className="section-style horizontal-padding-style vertical-margin-style flex flex-col min-[900px]:flex-row justify-center items-center gap-15 min-[900px]:gap-0 xl:gap-10">
      <div className="text-lg text-left tracking-tight leading-none flex-1 flex flex-col justify-between items-start p-2.5 gap-10">
        

        <div className="text-left">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tighter leading-none mb-5">{why.title}</h2>

          <p className="text-white/50 text-base sm:text-lg tracking-tight leading-snug">
            {why.description}
          </p>
        </div>

        <ul className="flex flex-col gap-1">
          {why.points.map((point) => (
            <li
              key={point}
              className="flex items-center gap-1.5 text-white/50 text-xs md:text-sm lg:text-base"
            >
              <BoxPointIcon
                fill="#757575"
                className="size-3.5 md:size-4.5 shrink-0"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex-1 w-full flex justify-center items-center">
        <Banner items={why.stats} desktopCols={2} mobileCols={2} />
      </div>
    </section>
  );
}
