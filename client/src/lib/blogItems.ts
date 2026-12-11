// import { type Category } from "@/lib/caseItems";

// export type BlogCategory = Exclude<Category, "All Work">;

// export type BlogItem = {
//   slug: string;
//   title: string;
//   excerpt: string;
//   category: BlogCategory;
//   author: string;
//   publishedAt: string;
//   readTime: string;
//   coverImage: string;
//   tags: string[];
//   content: string;
//   seo: {
//     metaTitle: string;
//     metaDescription: string;
//   };
// };

// export const serviceBlogCategory: Record<string, BlogCategory> = {
//   seo: "SEO",
//   "social-media-marketing": "Meta Ads",
//   "google-ads": "Google Ads",
//   "website-design": "Web Dev",
//   "content-marketing": "Growth",
//   branding: "Growth",
//   "email-marketing": "E-Commerce",
// };

// export const blogItems: BlogItem[] = [
//   {
//     slug: "how-to-rank-faster-with-technical-seo-2026",
//     title: "How to Rank Faster with Technical SEO in 2026",
//     excerpt:
//       "Most websites lose traffic because of technical issues they never check. Here's the exact checklist we use to fix them fast.",
//     category: "SEO",
//     author: "7xGrow Team",
//     publishedAt: "2026-11-18",
//     readTime: "7 min",
//     coverImage: "/blog.jpg",

//     tags: ["Technical SEO", "Core Web Vitals", "Indexing"],
//     content: `## Why Technical SEO Still Matters\n\nEven the best content fails if Google can't crawl or understand your site properly.\n\n### Key areas we always audit:\n- Crawlability & Indexing\n- Core Web Vitals\n- Mobile usability\n- Structured data\n- Canonical & hreflang issues\n\nFixing these alone often brings a 30-60% traffic lift within 90 days.`,
//     seo: {
//       metaTitle: "How to Rank Faster with Technical SEO in 2026 | 7xGrow",
//       metaDescription:
//         "Learn the technical SEO checklist that helps websites rank faster in 2026. Practical tips from 7xGrow.",
//     },
//   },
//   {
//     slug: "eeat-content-strategy-google-ranking",
//     title: "E-E-A-T Content Strategy: How to Build Trust with Google",
//     excerpt:
//       "Google rewards experience, expertise, authoritativeness and trust. Here's how to actually implement E-E-A-T in your content.",
//     category: "SEO",
//     author: "7xGrow Team",
//     publishedAt: "2026-10-30",
//     readTime: "8 min",
//     coverImage: "/blog.jpg",

//     tags: ["E-E-A-T", "Content SEO", "Trust"],
//     content: `## What is E-E-A-T Really?\n\nIt's not just a buzzword. It's how Google decides which content deserves to rank for competitive keywords.\n\n### Practical ways to improve E-E-A-T:\n- Show real author experience\n- Add original data and case studies\n- Get high-quality brand mentions\n- Keep content updated\n\nBrands that treat E-E-A-T seriously usually see more stable rankings.`,
//     seo: {
//       metaTitle: "E-E-A-T Content Strategy for Better Rankings | 7xGrow",
//       metaDescription:
//         "Practical guide to implementing E-E-A-T in your content strategy for stronger Google rankings.",
//     },
//   },
//   {
//     slug: "meta-ads-creative-strategy-lower-cpa",
//     title: "Meta Ads Creative Strategy That Lowers Your CPA",
//     excerpt:
//       "Stop testing random creatives. Here's the testing system that turns Facebook and Instagram ads into predictable sales.",
//     category: "Meta Ads",
//     author: "7xGrow Team",
//     publishedAt: "2026-11-05",
//     readTime: "6 min",
//     coverImage: "/blog.jpg",

//     tags: ["Meta Ads", "Creatives", "Retargeting"],
//     content: `## Creative Is the New Targeting\n\nMeta's algorithm finds your buyers. Your creative decides if they stop scrolling.\n\n### Our 3-step testing system:\n1. Test 3-5 hooks in the first 2 seconds\n2. Scale the winning angle with new formats\n3. Retarget viewers and cart abandoners\n\nWhen done right, creative testing is the cheapest way to cut CPA.`,
//     seo: {
//       metaTitle: "Meta Ads Creative Strategy to Lower CPA | 7xGrow",
//       metaDescription:
//         "A practical Meta Ads creative testing system that lowers cost per acquisition.",
//     },
//   },
//   {
//     slug: "reduce-cost-per-lead-google-ads",
//     title: "7 Proven Ways to Reduce Cost Per Lead on Google Ads",
//     excerpt:
//       "Tired of high CPLs? These are the exact optimizations that regularly cut cost per lead by 30-50%.",
//     category: "Google Ads",
//     author: "7xGrow Team",
//     publishedAt: "2026-10-22",
//     readTime: "8 min",
//     coverImage: "/blog.jpg",

//     tags: ["Google Ads", "PPC", "Lead Generation"],
//     content: `## Why Your CPL is High\n\nMost accounts bleed money because of poor structure and weak landing pages.\n\n### What actually works:\n- Tight keyword grouping\n- Strong negative keyword lists\n- Better Quality Score\n- Landing page message match\n- Proper conversion tracking\n\nSmall structural changes often create the biggest savings.`,
//     seo: {
//       metaTitle: "How to Reduce Cost Per Lead on Google Ads | 7xGrow",
//       metaDescription:
//         "Practical ways to lower cost per lead on Google Ads without killing volume.",
//     },
//   },
//   {
//     slug: "website-speed-and-conversions",
//     title: "Why Website Speed Directly Impacts Your Conversions",
//     excerpt:
//       "A 1-second delay can kill conversions. Here's what actually matters for speed in 2026.",
//     category: "Web Dev",
//     author: "7xGrow Team",
//     publishedAt: "2026-10-08",
//     readTime: "5 min",
//     coverImage: "/blog.jpg",

//     tags: ["Website Speed", "Core Web Vitals", "Next.js"],
//     content: `## Speed is a Conversion Feature\n\nUsers don't wait. Google also rewards fast sites.\n\n### What we optimize:\n- Image formats (WebP/AVIF)\n- Font loading\n- JavaScript execution\n- Server response time\n- Critical CSS\n\nMost of our redesigns improve load time by 40-70%.`,
//     seo: {
//       metaTitle: "Website Speed and Conversions | 7xGrow",
//       metaDescription:
//         "Learn how website speed affects conversions and what to fix first.",
//     },
//   },
//   {
//     slug: "linkedin-content-strategy-for-b2b",
//     title: "LinkedIn Content Strategy That Generates B2B Leads",
//     excerpt:
//       "LinkedIn is still the best organic channel for B2B. Here's how to build a content system that brings demos.",
//     category: "Growth",
//     author: "7xGrow Team",
//     publishedAt: "2026-10-12",
//     readTime: "7 min",
//     coverImage: "/blog.jpg",

//     tags: ["LinkedIn", "B2B", "Lead Generation"],
//     content: `## Why Most LinkedIn Content Fails\n\nToo much corporate talk, too little value.\n\n### What works in 2026:\n- Founder-led content\n- Carousel + storytelling\n- Employee advocacy\n- Clear CTAs without being salesy\n\nConsistent LinkedIn presence regularly outperforms paid for many B2B companies.`,
//     seo: {
//       metaTitle: "LinkedIn Content Strategy for B2B Leads | 7xGrow",
//       metaDescription:
//         "Learn how to use LinkedIn content to generate consistent B2B leads.",
//     },
//   },
//   {
//     slug: "email-flows-that-print-money",
//     title: "Email Flows That Quietly Print Money",
//     excerpt:
//       "While campaigns get the attention, automated flows often generate the most consistent revenue for online stores.",
//     category: "E-Commerce",
//     author: "7xGrow Team",
//     publishedAt: "2026-08-30",
//     readTime: "7 min",
//     coverImage: "/blog.jpg",
//     tags: ["Email Marketing", "Automation", "Klaviyo"],
//     content: `## Campaigns vs Flows\n\nCampaigns are loud. Flows are consistent.\n\n### Must-have flows:\n- Welcome sequence\n- Abandoned cart\n- Post-purchase\n- Win-back\n- Browse abandonment\n\nMost e-commerce brands we work with see 25-40% of email revenue coming from flows.`,
//     seo: {
//       metaTitle: "High-Converting Email Flows | 7xGrow",
//       metaDescription:
//         "Discover the email automation flows that generate consistent revenue for growing brands.",
//     },
//   },
// ];

// export function getBlogPost(slug: string) {
//   return blogItems.find((post) => post.slug === slug);
// }

// export function getBlogPostsByCategory(category: BlogCategory) {
//   return blogItems.filter((post) => post.category === category);
// }

// export function getBlogPostsByService(serviceSlug: string) {
//   const category = serviceBlogCategory[serviceSlug];
//   if (!category) return [];
//   return getBlogPostsByCategory(category);
// }

// export function getAllBlogSlugs() {
//   return blogItems.map((post) => post.slug);
// }




import { type Category } from "@/lib/caseItems";

export type BlogCategory = Exclude<Category, "All Work">;

export type BlogItem = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  author: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  tags: string[];
};

export const serviceBlogCategory: Record<string, BlogCategory> = {
  seo: "SEO",
  "social-media-marketing": "Meta Ads",
  "google-ads": "Google Ads",
  "website-design": "Web Dev",
  "content-marketing": "Growth",
  branding: "Growth",
  "email-marketing": "E-Commerce",
};

export const blogItems: BlogItem[] = [
  {
    slug: "how-to-rank-faster-with-technical-seo-2026",
    title: "How to Rank Faster with Technical SEO in 2026",
    excerpt:
      "Most websites lose traffic because of technical issues they never check. Here's the exact checklist we use to fix them fast.",
    category: "SEO",
    author: "7xGrow Team",
    publishedAt: "2026-11-18",
    readTime: "7 min",
    coverImage: "/blog.jpg",
    tags: ["Technical SEO", "Core Web Vitals", "Indexing"],
  },
  {
    slug: "eeat-content-strategy-google-ranking",
    title: "E-E-A-T Content Strategy: How to Build Trust with Google",
    excerpt:
      "Google rewards experience, expertise, authoritativeness and trust. Here's how to actually implement E-E-A-T in your content.",
    category: "SEO",
    author: "7xGrow Team",
    publishedAt: "2026-10-30",
    readTime: "8 min",
    coverImage: "/blog.jpg",
    tags: ["E-E-A-T", "Content SEO", "Trust"],
  },
  {
    slug: "meta-ads-creative-strategy-lower-cpa",
    title: "Meta Ads Creative Strategy That Lowers Your CPA",
    excerpt:
      "Stop testing random creatives. Here's the testing system that turns Facebook and Instagram ads into predictable sales.",
    category: "Meta Ads",
    author: "7xGrow Team",
    publishedAt: "2026-11-05",
    readTime: "6 min",
    coverImage: "/blog.jpg",
    tags: ["Meta Ads", "Creatives", "Retargeting"],
  },
  {
    slug: "reduce-cost-per-lead-google-ads",
    title: "7 Proven Ways to Reduce Cost Per Lead on Google Ads",
    excerpt:
      "Tired of high CPLs? These are the exact optimizations that regularly cut cost per lead by 30-50%.",
    category: "Google Ads",
    author: "7xGrow Team",
    publishedAt: "2026-10-22",
    readTime: "8 min",
    coverImage: "/blog.jpg",
    tags: ["Google Ads", "PPC", "Lead Generation"],
  },
  {
    slug: "website-speed-and-conversions",
    title: "Why Website Speed Directly Impacts Your Conversions",
    excerpt:
      "A 1-second delay can kill conversions. Here's what actually matters for speed in 2026.",
    category: "Web Dev",
    author: "7xGrow Team",
    publishedAt: "2026-10-08",
    readTime: "5 min",
    coverImage: "/blog.jpg",
    tags: ["Website Speed", "Core Web Vitals", "Next.js"],
  },
  {
    slug: "linkedin-content-strategy-for-b2b",
    title: "LinkedIn Content Strategy That Generates B2B Leads",
    excerpt:
      "LinkedIn is still the best organic channel for B2B. Here's how to build a content system that brings demos.",
    category: "Growth",
    author: "7xGrow Team",
    publishedAt: "2026-10-12",
    readTime: "7 min",
    coverImage: "/blog.jpg",
    tags: ["LinkedIn", "B2B", "Lead Generation"],
  },
  {
    slug: "email-flows-that-print-money",
    title: "Email Flows That Quietly Print Money",
    excerpt:
      "While campaigns get the attention, automated flows often generate the most consistent revenue for online stores.",
    category: "E-Commerce",
    author: "7xGrow Team",
    publishedAt: "2026-08-30",
    readTime: "7 min",
    coverImage: "/blog.jpg",
    tags: ["Email Marketing", "Automation", "Klaviyo"],
  },
];

export function getBlogPost(slug: string) {
  return blogItems.find((post) => post.slug === slug);
}

export function getBlogPostsByCategory(category: BlogCategory) {
  return blogItems.filter((post) => post.category === category);
}

export function getBlogPostsByService(serviceSlug: string) {
  const category = serviceBlogCategory[serviceSlug];
  if (!category) return [];
  return getBlogPostsByCategory(category);
}

export function getAllBlogSlugs() {
  return blogItems.map((post) => post.slug);
}