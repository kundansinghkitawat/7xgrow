import Cases from "@/components/Cases";
import { CTA } from "@/components/CTA";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies 7xGrow",
  description:
    "Real results from real brands. See how 7xGrow increased traffic, leads and revenue for clients across industries.",
  alternates: { canonical: "/cases" },
  openGraph: { url: "/cases" },
};

export default function CasesPage() {
  return (
    <>
      <h1 className="hero-h1-single-word-style hero-txt-top-margin-style">
        Cases
      </h1>
      <Cases />
      <CTA />
    </>
  );
}
