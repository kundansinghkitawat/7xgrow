"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { ServiceSubItem } from "@/lib/serviceDetails";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  items: ServiceSubItem[];
};

export function ServiceSlugSubServices({ items }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const cards = cardRefs.current.filter(
        (el): el is HTMLDivElement => el !== null,
      );
      const total = cards.length;
      if (total === 0) return;

      // p is the current "position" in the stack (0 = first card in front)
      const render = (p: number) => {
        cards.forEach((card, i) => {
          const d = i - p;
          const ad = Math.abs(d);

          const scale =
            ad <= 1 ? 1 - 0.2 * ad : Math.max(0.6, 0.8 - 0.2 * (ad - 1));

          const opacity =
            ad <= 1 ? 1 - 0.5 * ad : Math.max(0, 0.5 - 0.5 * (ad - 1));

          gsap.set(card, {
            xPercent: d * 95,
            scale,
            opacity,
            zIndex: Math.round(100 - ad * 10),
          });
        });
      };

      render(0);

      const state = { p: 0 };

      gsap.to(state, {
        p: total - 1,
        ease: "none",
        onUpdate: () => render(state.p),
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "center center",
          end: `+=${window.innerHeight * (total - 1)}`,
          pin: true,
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [items.length] },
  );

  if (items.length === 0) return null;

  return (
    <div
      ref={sectionRef}
      className="flex w-full items-center justify-center overflow-x-clip horizontal-padding-style vertical-margin-style"
    >
      <div className="relative aspect-2/3 w-[min(100%,calc(65svh*2/3))]">
        {items.map((item, i) => (
          <div
            key={item.title}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="@container absolute inset-0 overflow-hidden rounded-[2.5rem] card-grad-v1 text-white will-change-transform"
          >
            <div className="relative flex h-full flex-col justify-end gap-3 p-6">
              <span className="pointer-events-none absolute left-1/2 top-1/2 w-full -translate-x-1/2 -translate-y-1/2 select-none bg-[linear-gradient(to_bottom,rgba(255,255,255,0.12)_60%,transparent)] bg-clip-text text-center text-[100cqw] font-thin leading-none tracking-tighter text-transparent">
                {i + 1}
              </span>

              <h3 className="relative text-xl md:text-2xl font-semibold leading-none tracking-tighter">
                {item.title}
              </h3>
              <p className="relative text-sm leading-tight tracking-tight opacity-70">
                {item.description}
              </p>
              <Link
                href="/contact"
                className="relative w-fit text-sm font-medium underline underline-offset-4 hover:text-brand-pink"
              >
                Book demo
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}