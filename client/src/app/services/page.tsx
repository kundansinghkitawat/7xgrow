import { ChevronIcon, BoxPointIcon } from "@/components/Icons";
import { serviceHref, servicesItems } from "@/lib/servicesItems";
import { CTA } from "@/components/CTA";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Marketing Services",
  description:
    "SEO, Google Ads, social media marketing, website design, content marketing, branding and email marketing, all under one roof.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services" },
};

function Chevron({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 10 Q18 10 21 14 L58 50 L21 86 Q18 90 22 90 L40 90 Q44 90 47 87 L86 52 Q89 50 86 48 L47 13 Q44 10 40 10 Z" />
    </svg>
  );
}

export default function Services() {
  return (
    <>
      <h1 className="hero-h1-single-word-style hero-txt-top-margin-style">
        Services
      </h1>

      <section className="section-style horizontal-padding-style vertical-margin-style !mt-0">
        <div className="">
          <ul className="grid auto-rows-fr grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-(--gap) [--gap:0.625rem] sm:px-7.5">
            {servicesItems.map((item) => (
              <li
                key={item.slug}
                className="group relative min-h-68 overflow-hidden rounded-xl md:rounded-2xl !rounded-bl-3xl !rounded-tr-3xl md:!rounded-bl-4xl md:!rounded-tr-4xl bg-sec-bg text-white sm:-skew-x-12 transition-colors duration-300"
              >
                {/* Premium one-shot shimmer */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
                >
                  <div
                    className="
    absolute -inset-y-[50%] -left-[80%] w-[45%]
    rotate-[20deg]
    bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.015)_30%,rgba(255,255,255,0.055)_50%,rgba(255,255,255,0.015)_70%,transparent_100%)]
    opacity-0
    transition-none
    group-hover:animate-[card-shimmer_1.5s_cubic-bezier(0.15,0.6,0.3,1)_1]
  "
                  />
                </div>

                {/* Chevrons */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[-15%] sm:right-[-25%] bottom-[-25%] h-full flex origin-bottom-right items-end justify-end -space-x-10 md:-space-x-16 pr-3 md:pr-6 sm:skew-x-12"
                >
                  <Chevron className="h-[75%] w-auto shrink-0 text-white/5 transition-colors duration-300 group-hover:text-white/5 scale-75 origin-right relative right-[-20%] sm:right-[-12.5%]" />

                  <Chevron className="h-[75%] w-auto shrink-0 text-white/6 transition-colors duration-300 group-hover:text-white/6" />
                </div>

                {/* Card content */}
                <div className="relative flex h-full flex-col gap-1.5 p-4 sm:pl-6">
                  <span className="block w-fit sm:skew-x-12 origin-left text-xs font-medium text-brand-pink">
                    {item.category}
                  </span>

                  <h2 className="sm:skew-x-12 origin-left text-lg font-semibold leading-none">
                    {item.title}
                  </h2>

                  <p className="sm:skew-x-12 origin-left line-clamp-3 text-sm leading-snug opacity-60 mt-2.5">
                    {item.description}
                  </p>

                  {item.points.length > 0 && (
                    <ul className="mt-2.5 flex flex-col gap-1">
                      {item.points.slice(0, 3).map((point, id) => (
                        <li
                          key={id}
                          className="flex w-fit sm:skew-x-12 origin-left items-center gap-1.5 text-xs opacity-60"
                        >
                          <BoxPointIcon
                            fill="#757575"
                            className="size-3.5 shrink-0"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <Link
                    href={serviceHref(item.slug)}
                    className="absolute bottom-2.5 left-2.5 flex w-fit sm:skew-x-12 items-center p-2.5 text-xs font-semibold bg-[#0c0c0c] rounded-full group/btn hover:bg-white transition-colors duration-300 ease-out"
                  >
                    <ChevronIcon
                      strokeWidth={3}
                      className="size-4.5 text-white/50 transition-all duration-500 ease-out group-hover/btn:-rotate-45 group-hover/btn:text-black"
                    />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA />
    </>
  );
}
