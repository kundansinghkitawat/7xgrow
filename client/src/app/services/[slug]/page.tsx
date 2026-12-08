import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { BoxPointIcon } from "@/components/Icons";
import { CTA } from "@/components/CTA";
import { serviceHref, servicesItems } from "@/lib/servicesItems";
import { getServiceDetail } from "@/lib/serviceDetails";
import { FAQ } from "@/components/FAQ";
import type { FaqItem } from "@/lib/faqItems";
import { ServiceSlugHero } from "../ServiceSlugHero";

// This page depends fully on the slug, so it cannot share a prefetched shell
export const instant = false;

type Props = {
  params: Promise<{ slug: string }>;
};

// Pre-build every service page at build time
export function generateStaticParams() {
  return servicesItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const detail = getServiceDetail(slug);
  if (!detail) return {};
  return {
    title: detail.seo.metaTitle,
    description: detail.seo.metaDescription,
  };
}

// Small helper: the heading used on top of every section
type SectionHeadProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

function SectionHead({ eyebrow, title, description }: SectionHeadProps) {
  return (
    <div className="mb-8 max-w-2xl md:mb-12">
      <span className="text-xs font-medium uppercase tracking-widest text-brand-pink">
        {eyebrow}
      </span>
      <h2 className="mt-2 text-2xl font-semibold leading-tight sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed opacity-60 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

const sectionClass =
  "section-style horizontal-padding-style vertical-margin-style";

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const detail = getServiceDetail(slug);

  if (!detail) notFound();

  const { hero, why, subServices, caseStudies, tools, process, faqs } = detail;

  // Show 3 other services at the bottom of the page
  const related = servicesItems
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  // Add an id to each FAQ, because the FAQ component needs it
  const faqItems: FaqItem[] = faqs.map((item) => ({
    ...item,
  }));

  return (
    <>
      <ServiceSlugHero />
      <FAQ items={faqItems} />
      <CTA />
    </>
  );
}
