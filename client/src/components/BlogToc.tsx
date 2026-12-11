"use client";

import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollToPlugin, CustomEase);

// Custom ease: slow start, fast middle, soft landing
CustomEase.create("tocEase", "0.77, 0, 0.175, 1");

type TocItem = {
  id: string;
  text: string;
};

type Props = {
  items: TocItem[];
};

export function BlogToc({ items }: Props) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    // Mark a heading as active when it enters the upper part of the screen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-100px 0px -65% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;

    setActiveId(id);

    gsap.to(window, {
      duration: 1.2,
      ease: "tocEase",
      scrollTo: { y: target, offsetY: 96 },
      onComplete: () => {
        window.history.replaceState(null, "", `#${id}`);
      },
    });
  }

  return (
    <nav aria-label="Table of contents" className="bg-black">
      <p className="mb-4 text-sm mt-5 font-semibold uppercase tracking-widest text-white/40">
        On this page
      </p>

      <ul className="flex flex-col border-l-3 border-white/10">
        {items.map((item) => {
          const isActive = item.id === activeId;

          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleClick(e, item.id)}
                className={`-ml-0.5 block border-l-2 py-1.5 pl-4 text-sm leading-snug tracking-tight transition-colors duration-200 ${
                  isActive
                    ? "border-white font-medium text-white"
                    : "border-transparent text-white/40 hover:border-white/40 hover:text-white/80"
                }`}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}