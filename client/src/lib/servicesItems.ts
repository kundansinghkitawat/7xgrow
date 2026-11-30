export type ServiceItem = {
  slug: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  points: string[];
};

// internal route: /services/[slug]
export const serviceHref = (slug: string) => `/services/${slug}`;

export const servicesItems: ServiceItem[] = [
  {
    slug: "seo",
    category: "Performance Marketing",
    title: "Search Engine Optimization (SEO)",
    tagline: "SEO Excellence",
    description:
      "Dominate search results with data-driven strategies. We focus on high-impact technical excellence and sustainable growth patterns.",
    points: [
      "Technical SEO",
      "On-Page SEO",
      "Off-Page SEO",
      "Local SEO",
      "International SEO",
      "E-commerce SEO",
      "AEO (Answer Engine Opt)",
      "GEO (Generative Engine Opt)",
    ],
  },
  {
    slug: "social-media-marketing",
    category: "Brand Presence",
    title: "Social Media Marketing",
    tagline: "Community Growth",
    description:
      "Build authority and engage your audience across every platform where they live and breathe digital culture.",
    points: [
      "Audience Analysis",
      "Content Strategy",
      "Influencer Outreach",
      "Community Management",
      "Social Commerce",
      "Viral Marketing",
    ],
  },
  {
    slug: "google-ads",
    category: "Paid Search",
    title: "Google Ads / PPC",
    tagline: "Instant Traffic",
    description:
      "Capture intent at the exact moment of search. We optimize every dollar spent to maximize lead quality and ROI.",
    points: [
      "Audience Targeting",
      "Ad Copy & Creative",
      "Bidding Optimization",
      "Retargeting",
      "Shopping Ads",
      "Conversion Tracking",
    ],
  },
  {
    slug: "website-design",
    category: "Engineering",
    title: "Website Design & Development",
    tagline: "Digital Storefronts",
    description:
      "Performance-first web solutions that combine high-end aesthetic with technical robustness for seamless experiences.",
    points: [
      "UI/UX Design",
      "Frontend Development",
      "Shopify & WooCommerce",
      "Performance Tuning",
      "Accessibility (WCAG)",
      "Interactive Web Apps",
    ],
  },
  {
    slug: "content-marketing",
    category: "Narrative",
    title: "Content Marketing",
    tagline: "Storytelling",
    description:
      "Fuel your brand's engine with high-quality content that educates, inspires, and converts your audience into advocates.",
    points: [
      "Copywriting",
      "Thought Leadership",
      "Content Distribution",
      "Product Descriptions",
      "Video & Podcasting",
    ],
  },
  {
    slug: "branding",
    category: "Identity",
    title: "Branding & Creative",
    tagline: "Visual Impact",
    description:
      "Creating unforgettable brand identities and high-performing creatives that capture attention in a crowded marketplace.",
    points: [
      "Brand Strategy",
      "Visual Identity",
      "Brand Messaging",
      "Brand Guidelines",
      "Voice & Tone Guidelines",
    ],
  },
  {
    slug: "email-marketing",
    category: "Lifecycle",
    title: "Email Marketing",
    tagline: "Retention First",
    description:
      "Maximize customer lifetime value with automated sequences and personalized communication that keeps your brand top of mind.",
    points: [
      "Email Campaign Strategy",
      "Email Automation",
      "Newsletter Design",
      "Lead Nurturing",
      "Customer Segmentation",
      "Drip Campaigns",
      "A/B Testing",
      "Email Deliverability",
    ],
  },
];
