import { SectionHeadlineSupport } from "@/components/SectionHeadlineSupport";
import type { ServiceProcessStep } from "@/lib/serviceDetails";

type Props = {
  items: ServiceProcessStep[];
};

const HEADER_H = 3; // rem
const TOP_OFFSET = 5; // rem

export function ServiceSlugProcess({ items }: Props) {
  if (items.length === 0) return null;

  return (
    <section className="w-full section-style horizontal-padding-style vertical-margin-style text-white">
      <SectionHeadlineSupport
        heading="Our Process"
        subHeading="A clear, step-by-step approach that turns your goals into measurable results, with no guesswork along the way."
      />

      <ol className="flex w-full flex-col pr-1.5 md:pr-0">
        {items.map((item, index) => (
          <li
            key={item.step}
            className="sticky"
            style={{ top: `${TOP_OFFSET + index * HEADER_H}rem` }}
          >
            <div className="relative overflow-y-clip">
              <div className="absolute inset-0 origin-bottom-left -skew-x-3 md:-skew-x-6 border-b-[0.15rem] border-l-[0.15rem] border-solid bg-black [border-image:linear-gradient(to_bottom_right,#3a3a3a,transparent)_1]" />

              <span className="absolute right-0 bottom-0 text-6xl tracking-tight leading-none font-thin text-right font-number italic-skew text-[#3a3a3a]/60">
                {index + 1}
              </span>

              {/* content */}
              <div className="relative py-2.5 pl-6 pr-4 md:pl-8">
                <div
                  className="flex items-center"
                  style={{ height: `${HEADER_H}rem` }}
                >
                  <div className="flex items-baseline gap-3.5 pb-2.5">
                    <h3 className="text-white/50 font-semibold text-nowrap leading-0 tracking-tight text-xs md:text-sm lg:text-base">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <dl className="mt-3.5 grid grid-cols-1 gap-x-6 gap-y-3.5 pr-10 md:grid-cols-3 md:pr-16">
                  {[
                    { label: "Objective", value: item.objective },
                    { label: "Activities", value: item.activities },
                    { label: "Outcome", value: item.outcome },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex flex-col gap-1">
                      <dt className="text-xs font-semibold tracking-tight text-white md:text-sm">
                        {label}
                      </dt>
                      <dd className="text-xs leading-snug tracking-tight text-white/50 md:text-sm">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}