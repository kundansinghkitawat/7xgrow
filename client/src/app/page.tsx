import { Banner } from "@/components/Banner";
import { CTA } from "@/components/CTA";
import { FAQ } from "@/components/FAQ";
import { Hero } from "@/components/Hero";
import { HeroAbout } from "@/components/HeroAbout";
import HeroDashboard from "@/components/HeroDashboard";
import { HeroReview } from "@/components/HeroReview";
import { HeroService } from "@/components/HeroService";
import { heroBannerItems } from "@/lib/bannerItems";
import { heroFaqsItems } from "@/lib/faqItems";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "7xGrow | Digital Marketing Agency in India" },
  description:
    "Grow with SEO, Google Ads, social media and web design. 7xGrow turns traffic into measurable revenue through data-driven digital marketing.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Banner items={heroBannerItems}/>
      <HeroAbout />
      <HeroService />
      <HeroDashboard />
      <HeroReview />
      <FAQ items={heroFaqsItems} />
      <CTA />
    </>
  );
}
