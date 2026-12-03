import CaseList from "@/components/CaseList";
import { CTA } from "@/components/CTA";

export default function CasesPage() {
  return (
    <>
      <h1 className="hero-h1-single-word-style hero-txt-top-margin-style">
        Cases
      </h1>
      <CaseList />
      <CTA />
    </>
  );
}