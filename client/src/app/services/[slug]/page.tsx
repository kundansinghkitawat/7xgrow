import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CTA } from "@/components/CTA";
import { servicesItems } from "@/lib/servicesItems";
import { getServiceDetail } from "@/lib/serviceDetails";
import { FAQ } from "@/components/FAQ";
import type { FaqItem } from "@/lib/faqItems";
import { ServiceSlugHero } from "../ServiceSlugHero";
import { ServiceSlugWhy } from "../ServiceSlugWhy";
import { ServiceSlugSubServices } from "../ServiceSlugSubServices";
import { ServiceSlugCases } from "../ServiceSlugCases";
import { ServiceSlugTools } from "../ServiceSlugTools";
import { ServiceSlugProcess } from "../ServiceSlugProcess";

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

  const { metaTitle, metaDescription } = detail.seo;
  const url = `/services/${detail.slug}`;

  return {
    // absolute, because metaTitle already ends with "| 7xGrow"
    title: { absolute: metaTitle },
    description: metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: metaTitle,
      description: metaDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const detail = getServiceDetail(slug);

  if (!detail) notFound();

  const { hero, why, subServices, caseStudies, tools, process, faqs } = detail;

  // Add an id to each FAQ, because the FAQ component needs it
  const faqItems: FaqItem[] = faqs.map((item) => ({
    ...item,
  }));

  return (
    <>
      <ServiceSlugHero hero={hero} />
      <ServiceSlugWhy why={why} />
      <ServiceSlugSubServices items={subServices} />
      <ServiceSlugCases items={caseStudies} />
      <ServiceSlugTools tools={tools} />
      <ServiceSlugProcess items={process} />
      <FAQ items={faqItems} />
      <CTA />
    </>
  );
}