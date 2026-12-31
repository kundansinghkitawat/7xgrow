import { SectionHeadlineSupport } from "@/components/SectionHeadlineSupport";
import type { ServiceCaseStudy } from "@/lib/serviceDetails";

type Props = {
  items: ServiceCaseStudy[];
};

type CaseStudyCardProps = {
  item: ServiceCaseStudy;
};

const hud =
  "[--c:1rem] md:[--c:1.5rem] [clip-path:polygon(var(--c)_0,calc(100%_-_6rem)_0,calc(100%_-_5rem)_0.75rem,100%_0.75rem,100%_calc(100%_-_var(--c)),calc(100%_-_var(--c))_100%,1rem_100%,0_calc(100%_-_1rem),0_var(--c))]";

function CaseStudyCard({ item }: CaseStudyCardProps) {
  return (
    <article className={`${hud} card-grad-v2 p-[0.1rem]`}>
      <div
        className={`${hud} h-full bg-black px-3.5 py-3 relative flex flex-col justify-between items-start`}
      >
        <span className="bg-white/17 absolute right-1 top-4 px-1.5 py-0.5 text-xs font-medium rounded-md rounded-tr-sm rounded-bl-sm text-white/50">
          {item.category}
        </span>

        {/* All metrics side by side, same style as the old top-left metric */}
        {item.metrics.length > 0 && (
          <dl className="mt-3 flex flex-wrap items-start gap-x-5 gap-y-2 pr-20">
            {item.metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col-reverse items-start"
              >
                <dt className="leading-none text-white/50 text-[0.75rem] tracking-tight">
                  {metric.label}
                </dt>
                <dd className="text-2xl font-number italic-skew leading-none">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <div className="flex flex-col justify-between items-start gap-1.5 text-sm tracking-tight">
          <h4 className="mt-7.5 text-lg font-semibold">{item.title}</h4>
          <p className="leading-snug opacity-60">{item.description}</p>
        </div>
      </div>
    </article>
  );
}

export function ServiceSlugCases({ items }: Props) {
  if (items.length === 0) return null;

  return (
    <section className="section-style horizontal-padding-style vertical-margin-style">
      <SectionHeadlineSupport
        heading="Proven Case Studies"
        subHeading="Real projects, real numbers. See how our strategies turn into measurable growth for the businesses we work with."
      />
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {items.map((item) => (
          <li key={item.title}>
            <CaseStudyCard item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}
