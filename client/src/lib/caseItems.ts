export type Category =
  | "All Work"
  | "SEO"
  | "Web Dev"
  | "Google Ads"
  | "Meta Ads"
  | "Growth"
  | "E-Commerce";

export const categories: Category[] = [
  "All Work",
  "SEO",
  "Web Dev",
  "Google Ads",
  "Meta Ads",
  "Growth",
  "E-Commerce",
];

export type CaseItem = {
  tag: string;
  metric: string;
  metricLabel: string;
  title: string;
  description: string;
  categories: Category[];
};

export const caseItems: CaseItem[] = [
  {
    tag: "E-Commerce",
    metric: "4.5x ROAS",
    metricLabel: "in just 30 days",
    title: "Fashion Brand Scaling",
    description:
      "We implemented a full-funnel Meta Ads strategy that retargeted cart abandoners and introduced lookalike audiences, resulting in record-breaking quarterly sales.",
    categories: ["Meta Ads", "E-Commerce"],
  },
  {
    tag: "SaaS SEO",
    metric: "+120% Leads",
    metricLabel: "Organic growth YOY",
    title: "Tech Startup Dominance",
    description:
      "A comprehensive technical SEO audit followed by a pillar content strategy helped this SaaS platform rank #1 for high-intent keywords in a competitive niche.",
    categories: ["SEO"],
  },
  {
    tag: "FinTech",
    metric: "300% Traffic",
    metricLabel: "Increase in qualified users",
    title: "FinTech User Acquisition",
    description:
      "By restructuring their Google Ads account and optimizing landing pages for conversion rate (CRO), we tripled traffic while maintaining CPA targets.",
    categories: ["Google Ads"],
  },
  {
    tag: "Web Dev",
    metric: "2.5s Load",
    metricLabel: "Reduced from 8.4s",
    title: "Enterprise Platform Revamp",
    description:
      "A complete Next.js migration for a legacy real estate platform. We improved core web vitals, resulting in a 40% drop in bounce rate.",
    categories: ["Web Dev"],
  },
  {
    tag: "Email",
    metric: "-50% CPA",
    metricLabel: "Cost per acquisition reduced",
    title: "Health Supplement Automation",
    description:
      "Implementing intelligent email flows for abandoned carts and post-purchase nurturing significantly increased LTV while lowering reliance on paid ads.",
    categories: ["Growth", "E-Commerce"],
  },
  {
    tag: "Consulting",
    metric: "$2M Pipeline",
    metricLabel: "Generated in Q1",
    title: "B2B Lead Generation",
    description:
      "A LinkedIn Ads campaign targeted at C-suite executives, combined with a high-value webinar funnel, filled the sales pipeline for this consulting firm.",
    categories: ["Growth"],
  },
];