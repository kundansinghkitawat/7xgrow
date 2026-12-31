import type { CSSProperties } from "react";
import { SectionHeadlineSupport } from "@/components/SectionHeadlineSupport";
import { ToolLogo } from "@/components/ToolLogos";
import { getTool } from "@/lib/toolItems";

type Props = {
  tools: string[];
};

type ToolCardProps = {
  name: string;
};

function ToolCard({ name }: ToolCardProps) {
  const tool = getTool(name);

  return (
    <li
      style={{ "--brand": tool?.color ?? "#FFFFFF" } as CSSProperties}
      className="group/card relative flex w-40 shrink-0 flex-col items-center justify-start gap-2.5 p-5 text-center md:w-48"
    >
      <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-white/30 transition-colors duration-300 group-hover/card:border-(--brand)" />
      <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-white/30 transition-colors duration-300 group-hover/card:border-(--brand)" />

      {/* Fixed box: every logo gets the same space, whatever its shape */}
      <div className="flex h-8 w-10 items-center justify-center text-[#757575] transition-colors duration-300 group-hover/card:text-(--brand)">
        {tool && <ToolLogo toolKey={tool.key} className="h-full w-full" />}
      </div>

      <span className="text-base text-white/50">
        {name}
      </span>
    </li>
  );
}

export function ServiceSlugTools({ tools }: Props) {
  if (tools.length === 0) return null;

  // Repeat the list so one half of the track is always wider than the screen
  const copies = Math.max(1, Math.ceil(10 / tools.length));
  const half = Array.from({ length: copies }, () => tools).flat();

  return (
    <section className="section-style vertical-margin-style">
      <div className="horizontal-padding-style">
        <SectionHeadlineSupport
          heading="Our Arsenal"
          subHeading="We use the world's most advanced data tools to gain your unfair advantage."
        />
      </div>

      <div className="group mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee-x group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          <ul className="flex shrink-0 gap-2.5 pr-2.5">
            {half.map((name, i) => (
              <ToolCard key={`a-${name}-${i}`} name={name} />
            ))}
          </ul>
          <ul className="flex shrink-0 gap-2.5 pr-2.5" aria-hidden="true">
            {half.map((name, i) => (
              <ToolCard key={`b-${name}-${i}`} name={name} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}