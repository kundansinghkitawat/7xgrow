"use client";

import { useEffect, useRef, useState } from "react";
import { reviewItems, type ReviewItem } from "@/lib/reviewItems";
import { SectionHeadlineSupport } from "./SectionHeadlineSupport";

type Props = {
  items?: ReviewItem[];
};

type CardProps = {
  review: ReviewItem;
};

const COLUMN_COUNT = 4;
const VISIBLE = 3;
// Each half of a column must be tall enough to fill the screen
const MIN_PER_HALF = 8;
// Seconds for one full loop, different per column
const durations = [45, 60, 50, 65];

// 1st column: always, 2nd: sm and up, 3rd and 4th: md and up
const columnVisibility = [
  "",
  "hidden sm:block",
  "hidden md:block",
  "hidden md:block",
];

function ReviewCard({ review }: CardProps) {
  return (
    <figure className="rounded-2xl bg-white/7.5 p-4 text-white">
      <blockquote className="text-sm leading-tight tracking-tight opacity-50">
        {review.text}
      </blockquote>
      <figcaption className="mt-12.5">
        <p className="font-semibold leading-none tracking-tighter">
          {review.name}
        </p>
        <p className="mt-1 text-xs leading-none opacity-70">{review.role}</p>
      </figcaption>
    </figure>
  );
}

export function HeroReview({ items = reviewItems }: Props) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "100px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const columns = Array.from({ length: COLUMN_COUNT }, (_, c) => {
    if (items.length === 0) return [];

    const shift = (c * VISIBLE) % items.length;
    const rotated = [...items.slice(shift), ...items.slice(0, shift)];
    const copies = Math.ceil(MIN_PER_HALF / items.length);

    return Array.from({ length: copies }, () => rotated).flat();
  });

  return (
    <section className="section-style horizontal-padding-style vertical-margin-style">
      <SectionHeadlineSupport
        heading="Endorsed by Industry Leaders"
        subHeading="Real stories from clients who turned searches into customers with our SEO. See how higher rankings, more traffic, and better leads helped their businesses grow."
      />

      <div
        ref={wrapperRef}
        className="relative h-[80svh] overflow-hidden [-webkit-mask-composite:source-in] mask-intersect [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent),linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent),linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]"
      >
        <div className="absolute left-1/2 top-1/2 grid h-[160%] w-4/5 max-w-5xl -translate-x-1/2 -translate-y-1/2 -rotate-12 grid-cols-1 grid-rows-1 gap-4 sm:w-[130%] sm:grid-cols-2 md:grid-cols-4">
          {columns.map((column, c) => (
            <div
              key={c}
              className={`h-full min-w-0 overflow-hidden ${columnVisibility[c]}`}
            >
              <div
                className="flex animate-marquee-y flex-col gap-4 pb-4 will-change-transform motion-reduce:animate-none"
                style={{
                  animationDuration: `${durations[c]}s`,
                  animationDelay: `-${c * 7}s`,
                  animationDirection: c % 2 === 0 ? "normal" : "reverse",
                  animationPlayState: inView ? "running" : "paused",
                }}
              >
                {[0, 1].map((half) =>
                  column.map((review, index) => (
                    <div
                      key={`${half}-${review.id}-${index}`}
                      aria-hidden={half === 1}
                    >
                      <ReviewCard review={review} />
                    </div>
                  )),
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}