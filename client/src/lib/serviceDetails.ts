import { FaqItem } from "./faqItems";

export type ServiceStat = {
  value: string;
  label: string;
};

export type ServiceSubItem = {
  title: string;
  description: string;
};

export type ServiceCaseStudy = {
  category: string;
  title: string;
  description: string;
  metrics: { label: string; value: string }[];
};

export type ServiceProcessStep = {
  step: string;
  title: string;
  objective: string;
  activities: string;
  outcome: string;
};

export type ServiceDetail = {
  slug: string;
  hero: {
    badge: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  why: {
    title: string;
    description: string;
    points: string[];
    stats: ServiceStat[];
  };
  subServices: ServiceSubItem[];
  caseStudies: ServiceCaseStudy[];
  tools: string[];
  process: ServiceProcessStep[];
  faqs: FaqItem[];
  seo: {
    metaTitle: string;
    metaDescription: string;
  };
};

export const serviceDetails: ServiceDetail[] = [
  // ---------------------------------------------------------------- SEO
  {
    slug: "seo",
    hero: {
      badge: "Advanced SEO Hub",
      title: "Data-Driven SEO for Predictable Growth",
      description:
        "Stop guessing. We use advanced search engineering and the CLARITY framework to drive high-intent revenue.",
      primaryCta: "Claim Your Free Audit",
      secondaryCta: "View Case Studies",
    },
    why: {
      title: "Your Strategic Partner for SEO Dominance",
      description:
        "We bridge the gap between technical search complexity and business ROI.",
      points: [
        "Hindi & Vernacular Search Optimization",
        "Mobile-First Indexing Specialists",
        "E-E-A-T Focused Content Engineering",
      ],
      stats: [
        { value: "350%", label: "Avg Traffic Growth" },
        { value: "850k+", label: "Keywords Ranked" },
        { value: "12+", label: "Industries Served" },
        { value: "$10M+", label: "Revenue Generated" },
      ],
    },
    subServices: [
      {
        title: "Technical SEO",
        description:
          "We fix page speed, canonical errors, hreflang issues and indexing blockers so search engines can crawl your site with ease.",
      },
      {
        title: "On-Page SEO",
        description:
          "Keyword mapping, content structure, internal linking and schema markup tuned for every important page.",
      },
      {
        title: "Off-Page SEO",
        description:
          "Quality backlinks, digital PR and brand mentions that build real authority in your niche.",
      },
      {
        title: "Local SEO",
        description:
          "Google Business Profile, citations and review strategy to win the map pack in your city.",
      },
    ],
    caseStudies: [
      {
        category: "E-commerce",
        title: "Global Brand Revitalization",
        description:
          "Achieved a 420% increase in organic revenue through a technical infrastructure overhaul.",
        metrics: [
          { label: "Traffic", value: "+350%" },
          { label: "ROI", value: "₹1.2Cr" },
        ],
      },
      {
        category: "Fintech",
        title: "SaaS Authority Dominance",
        description:
          "Built a topical authority system ranking 5,000+ high-intent keywords on page one.",
        metrics: [
          { label: "Leads", value: "+210%" },
          { label: "Position", value: "#1" },
        ],
      },
      {
        category: "Real Estate",
        title: "Hyper-Local SEO Surge",
        description:
          "Engineered local search presence resulting in a 15x increase in qualified inquiries.",
        metrics: [
          { label: "Maps", value: "+800%" },
          { label: "Daily Calls", value: "50+" },
        ],
      },
    ],
    tools: [
      "Google Search Console",
      "Ahrefs",
      "SEMrush",
      "Screaming Frog",
      "Google Analytics 4",
      "Moz Pro",
    ],
    process: [
      {
        step: "01",
        title: "Exploration Phase",
        objective: "Map current performance and technical health metrics.",
        activities: "Technical crawl, backlink profiling, UX health assessment.",
        outcome: "Baseline Visibility Report",
      },
      {
        step: "02",
        title: "Strategy Phase",
        objective: "Uncover high-intent market gaps and competitor weaknesses.",
        activities: "Reverse engineering, semantic mapping, intent modeling.",
        outcome: "Keyword Authority Matrix",
      },
      {
        step: "03",
        title: "Implementation",
        objective: "Precise execution of core optimizations.",
        activities: "Schema injection, content rollout, technical patching.",
        outcome: "Visibility Acceleration",
      },
      {
        step: "04",
        title: "Measurable Results",
        objective: "Expand search market share step by step.",
        activities: "International scaling, GEO/AEO optimization, PR outreach.",
        outcome: "Market Leadership ROI",
      },
    ],
    faqs: [
      {
        id: 1,
        question: "What makes 7xGrow different from other SEO agencies?",
        answer:
          "We build growth systems with the CLARITY framework and focus on revenue data, not vanity traffic numbers.",
      },
      {
        id: 2,
        question: "How long does it take to see organic results?",
        answer:
          "Most sites see early movement in 3 months and strong results in 6 to 9 months, depending on competition.",
      },
      {
        id: 3,
        question: "Do you offer month-to-month contracts?",
        answer:
          "Yes. We recommend a 6-month plan for best results, but there is no forced long-term lock-in.",
      },
      {
        id: 4,
        question: "What is AEO and why does it matter now?",
        answer:
          "Answer Engine Optimization helps your content appear directly in AI answers and featured results, where more users now get their information.",
      },
    ],
    seo: {
      metaTitle: "SEO Services in India | 7xGrow",
      metaDescription:
        "Data-driven SEO, technical audits and 12-month growth roadmaps from 7xGrow, a digital marketing agency in Udaipur.",
    },
  },

  // ------------------------------------------------ Social Media Marketing
  {
    slug: "social-media-marketing",
    hero: {
      badge: "Social Growth Studio",
      title: "Social Media That Builds Brands, Not Just Followers",
      description:
        "We turn scrolling audiences into loyal communities with content, creators and community management that actually convert.",
      primaryCta: "Get a Free Social Audit",
      secondaryCta: "See Our Work",
    },
    why: {
      title: "Your Partner for Authentic Brand Presence",
      description:
        "We combine creative storytelling with platform data so every post has a clear job to do.",
      points: [
        "Platform-Native Content for Instagram, LinkedIn and YouTube",
        "Creator and Influencer Network Across India",
        "Monthly Reporting Tied to Leads, Not Likes",
      ],
      stats: [
        { value: "4.2x", label: "Avg Engagement Lift" },
        { value: "30M+", label: "Monthly Reach Managed" },
        { value: "120+", label: "Creators in Network" },
        { value: "85%", label: "Client Retention" },
      ],
    },
    subServices: [
      {
        title: "Audience Analysis",
        description:
          "Deep research into who your buyers are, where they spend time and what makes them engage.",
      },
      {
        title: "Content Strategy",
        description:
          "A monthly content calendar with reels, carousels and stories built around your brand voice.",
      },
      {
        title: "Influencer Outreach",
        description:
          "We find, vet and manage creators who match your audience and budget.",
      },
      {
        title: "Community Management",
        description:
          "Fast replies, comment moderation and DM handling to keep your community active.",
      },
    ],
    caseStudies: [
      {
        category: "D2C Fashion",
        title: "From 2K to 90K Followers",
        description:
          "A reel-first strategy and creator collabs took a new fashion label to a strong, active audience in 8 months.",
        metrics: [
          { label: "Followers", value: "+4400%" },
          { label: "Sales", value: "3.1x" },
        ],
      },
      {
        category: "Restaurant Chain",
        title: "Local Buzz at Scale",
        description:
          "Geo-targeted content and local influencers filled tables across five outlets.",
        metrics: [
          { label: "Footfall", value: "+65%" },
          { label: "Reach", value: "2.4M" },
        ],
      },
      {
        category: "B2B SaaS",
        title: "LinkedIn Authority Engine",
        description:
          "Founder-led content and employee advocacy created a steady stream of demo requests.",
        metrics: [
          { label: "Demos", value: "+180%" },
          { label: "Impressions", value: "1.1M" },
        ],
      },
    ],
    tools: ["Meta Business Suite", "Hootsuite", "Buffer", "Canva", "Sprout Social", "Later"],
    process: [
      {
        step: "01",
        title: "Discovery",
        objective: "Understand your brand, audience and competitors.",
        activities: "Social audit, competitor benchmarking, persona building.",
        outcome: "Social Strategy Blueprint",
      },
      {
        step: "02",
        title: "Planning",
        objective: "Turn strategy into a clear content plan.",
        activities: "Content pillars, calendar creation, creator shortlisting.",
        outcome: "90-Day Content Calendar",
      },
      {
        step: "03",
        title: "Production & Publishing",
        objective: "Create and post content that fits each platform.",
        activities: "Shoots, design, copywriting, scheduling, community replies.",
        outcome: "Consistent Brand Presence",
      },
      {
        step: "04",
        title: "Optimize & Scale",
        objective: "Double down on what works.",
        activities: "Performance review, A/B testing, paid boosting.",
        outcome: "Compounding Engagement",
      },
    ],
    faqs: [
      {
        id: 5,
        question: "Which social platforms do you manage?",
        answer:
          "Instagram, Facebook, LinkedIn, YouTube and X. We pick platforms based on where your buyers actually are.",
      },
      {
        id: 6,
        question: "Do you create the content too?",
        answer:
          "Yes. Our team handles strategy, design, video editing and copywriting, so you do not need extra vendors.",
      },
      {
        id: 7,
        question: "How do you measure success?",
        answer:
          "We track reach, engagement, website clicks and leads, and share a clear monthly report.",
      },
      {
        id: 8,
        question: "Can you run paid social ads as well?",
        answer:
          "Yes. We can boost top-performing posts and run full campaigns on Meta and LinkedIn.",
      },
    ],
    seo: {
      metaTitle: "Social Media Marketing Agency in India | 7xGrow",
      metaDescription:
        "Grow your brand with content strategy, influencer outreach and community management from 7xGrow.",
    },
  },

  // ------------------------------------------------------- Google Ads / PPC
  {
    slug: "google-ads",
    hero: {
      badge: "Performance Ads Lab",
      title: "Google Ads That Capture Intent and Maximize ROI",
      description:
        "We reach buyers at the exact moment they search, and optimize every rupee for lead quality and return.",
      primaryCta: "Get a Free Ads Audit",
      secondaryCta: "View Results",
    },
    why: {
      title: "Your Partner for Profitable Paid Search",
      description:
        "No wasted spend. Every campaign is built around conversion data and clear revenue goals.",
      points: [
        "Google Certified Ads Specialists",
        "Conversion Tracking Set Up the Right Way",
        "Transparent Weekly Spend and ROI Reports",
      ],
      stats: [
        { value: "5.8x", label: "Avg Return on Ad Spend" },
        { value: "42%", label: "Avg Lower Cost Per Lead" },
        { value: "₹25Cr+", label: "Ad Spend Managed" },
        { value: "9+", label: "Industries Served" },
      ],
    },
    subServices: [
      {
        title: "Audience Targeting",
        description:
          "Keyword research, intent segmentation and remarketing lists that reach ready-to-buy users.",
      },
      {
        title: "Ad Copy & Creative",
        description:
          "Responsive search ads, display banners and video creatives tested for click-through and conversions.",
      },
      {
        title: "Bidding Optimization",
        description:
          "Smart bidding strategies and manual controls to lower cost per lead and raise return.",
      },
      {
        title: "Landing Page CRO",
        description:
          "Page tweaks and A/B tests so more clicks turn into enquiries and sales.",
      },
    ],
    caseStudies: [
      {
        category: "Education",
        title: "Admissions on Autopilot",
        description:
          "A restructured search campaign cut cost per admission enquiry nearly in half.",
        metrics: [
          { label: "CPL", value: "-48%" },
          { label: "Leads", value: "+260%" },
        ],
      },
      {
        category: "E-commerce",
        title: "Shopping Ads Scale-Up",
        description:
          "Feed optimization and Performance Max campaigns drove profitable growth in peak season.",
        metrics: [
          { label: "ROAS", value: "6.4x" },
          { label: "Revenue", value: "+310%" },
        ],
      },
      {
        category: "Healthcare",
        title: "Local Clinic Appointments",
        description:
          "Location-based search ads and call tracking filled the appointment calendar.",
        metrics: [
          { label: "Calls", value: "+190%" },
          { label: "Bookings", value: "2.8x" },
        ],
      },
    ],
    tools: [
      "Google Ads",
      "Google Analytics 4",
      "Google Tag Manager",
      "Looker Studio",
      "Optmyzr",
      "Hotjar",
    ],
    process: [
      {
        step: "01",
        title: "Account Audit",
        objective: "Find wasted spend and missed opportunities.",
        activities: "Campaign review, tracking check, competitor analysis.",
        outcome: "Ads Health Report",
      },
      {
        step: "02",
        title: "Campaign Build",
        objective: "Set up campaigns around high-intent keywords.",
        activities: "Keyword grouping, ad writing, extension setup.",
        outcome: "Launch-Ready Campaigns",
      },
      {
        step: "03",
        title: "Test & Optimize",
        objective: "Improve quality score and lower cost per lead.",
        activities: "A/B tests, bid tuning, negative keyword cleanup.",
        outcome: "Efficient Ad Spend",
      },
      {
        step: "04",
        title: "Scale",
        objective: "Grow budget where returns are proven.",
        activities: "New audiences, Performance Max, remarketing.",
        outcome: "Predictable Lead Flow",
      },
    ],
    faqs: [
      {
        id: 9,
        question: "What is the minimum ad budget?",
        answer:
          "We usually recommend starting from ₹50,000 per month in ad spend, but we can plan around your goals.",
      },
      {
        id: 10,
        question: "How soon will I get leads?",
        answer:
          "Most campaigns start producing leads within the first 1 to 2 weeks, and we optimize steadily after that.",
      },
      {
        id: 11,
        question: "Do you charge a percentage of ad spend?",
        answer:
          "We offer a flat management fee, so our fee does not grow just because you spend more.",
      },
      {
        id: 12,
        question: "Will I own my ad account?",
        answer:
          "Yes. The account stays in your name, and you always have full access.",
      },
    ],
    seo: {
      metaTitle: "Google Ads & PPC Management Agency | 7xGrow",
      metaDescription:
        "Capture high-intent leads with data-driven Google Ads and PPC management from 7xGrow.",
    },
  },

  // ----------------------------------------------- Website Design & Dev
  {
    slug: "website-design",
    hero: {
      badge: "Web Engineering Studio",
      title: "Fast, Beautiful Websites Built to Convert",
      description:
        "Performance-first design and development that mixes a premium look with solid technical foundations.",
      primaryCta: "Plan My Website",
      secondaryCta: "View Projects",
    },
    why: {
      title: "Your Partner for High-Performance Web Experiences",
      description:
        "We design with users in mind and build with clean, scalable code.",
      points: [
        "Core Web Vitals Optimized From Day One",
        "SEO-Ready Structure and Clean Markup",
        "Modern Stack: Next.js, React, Shopify and WordPress",
      ],
      stats: [
        { value: "95+", label: "Avg Lighthouse Score" },
        { value: "150+", label: "Websites Launched" },
        { value: "2.3x", label: "Avg Conversion Lift" },
        { value: "4 Weeks", label: "Typical Delivery" },
      ],
    },
    subServices: [
      {
        title: "UI/UX Design",
        description:
          "Wireframes, prototypes and polished interfaces based on real user behavior.",
      },
      {
        title: "Frontend Development",
        description:
          "Responsive, animated and accessible interfaces built with Next.js and React.",
      },
      {
        title: "Shopify & WooCommerce",
        description:
          "Online stores with smooth checkout, product filters and payment integrations.",
      },
      {
        title: "Maintenance & Support",
        description:
          "Updates, security patches and speed checks so your site stays healthy.",
      },
    ],
    caseStudies: [
      {
        category: "D2C Brand",
        title: "Shopify Store Rebuild",
        description:
          "A faster, cleaner storefront with a simpler checkout flow lifted online sales.",
        metrics: [
          { label: "Conversion", value: "+72%" },
          { label: "Load Time", value: "-60%" },
        ],
      },
      {
        category: "Healthcare",
        title: "Clinic Booking Website",
        description:
          "A mobile-first site with online booking brought in more appointments with less phone work.",
        metrics: [
          { label: "Bookings", value: "+140%" },
          { label: "Bounce Rate", value: "-35%" },
        ],
      },
      {
        category: "B2B Services",
        title: "Corporate Site Redesign",
        description:
          "A new brand-led website with case study pages improved lead quality.",
        metrics: [
          { label: "Leads", value: "+95%" },
          { label: "Time on Site", value: "2.1x" },
        ],
      },
    ],
    tools: ["Figma", "Next.js", "React", "Shopify", "WordPress", "Vercel"],
    process: [
      {
        step: "01",
        title: "Discovery",
        objective: "Define goals, audience and site structure.",
        activities: "Stakeholder call, sitemap, content planning.",
        outcome: "Project Brief & Sitemap",
      },
      {
        step: "02",
        title: "Design",
        objective: "Create a clear and attractive interface.",
        activities: "Wireframes, UI design, prototype review.",
        outcome: "Approved Figma Design",
      },
      {
        step: "03",
        title: "Development",
        objective: "Turn the design into a fast, working website.",
        activities: "Frontend build, CMS setup, integrations, testing.",
        outcome: "Staging Website",
      },
      {
        step: "04",
        title: "Launch & Support",
        objective: "Go live smoothly and keep improving.",
        activities: "Final QA, deployment, analytics setup, monitoring.",
        outcome: "Live, Optimized Website",
      },
    ],
    faqs: [
      {
        id: 13,
        question: "How long does a website project take?",
        answer:
          "A typical business website takes 3 to 6 weeks. Larger stores or custom builds may take longer.",
      },
      {
        id: 14,
        question: "Will my website be SEO friendly?",
        answer:
          "Yes. We build with clean code, fast load times and proper metadata, and our SEO team reviews it before launch.",
      },
      {
        id: 15,
        question: "Can I update the content myself?",
        answer:
          "Yes. We set up an easy CMS and train your team to manage text and images.",
      },
      {
        id: 16,
        question: "Do you offer hosting and maintenance?",
        answer:
          "Yes. We offer hosting setup and monthly maintenance plans for updates, backups and security.",
      },
    ],
    seo: {
      metaTitle: "Website Design & Development Company | 7xGrow",
      metaDescription:
        "Performance-first website design, Next.js development and Shopify stores from 7xGrow.",
    },
  },

  // --------------------------------------------------- Content Marketing
  {
    slug: "content-marketing",
    hero: {
      badge: "Content Engine",
      title: "Content That Educates, Inspires and Converts",
      description:
        "We create high-quality content that earns trust, ranks on search and turns readers into customers.",
      primaryCta: "Get a Content Plan",
      secondaryCta: "Read Our Work",
    },
    why: {
      title: "Your Partner for Content With a Purpose",
      description:
        "Every article, video and guide is tied to a clear business goal and a real search need.",
      points: [
        "Subject-Matter Writers Across 12+ Industries",
        "SEO and E-E-A-T Built Into Every Piece",
        "English, Hindi and Regional Language Content",
      ],
      stats: [
        { value: "2,000+", label: "Articles Published" },
        { value: "3.5x", label: "Avg Organic Traffic Lift" },
        { value: "60+", label: "Writers & Editors" },
        { value: "48 hrs", label: "Fast Turnaround Option" },
      ],
    },
    subServices: [
      {
        title: "Copywriting",
        description:
          "Website copy, landing pages and ad text that speak clearly and drive action.",
      },
      {
        title: "Thought Leadership",
        description:
          "Expert articles, whitepapers and founder-led content that build credibility.",
      },
      {
        title: "Content Distribution",
        description:
          "We promote your content through email, social and partner channels to reach more readers.",
      },
      {
        title: "Video & Visual Content",
        description:
          "Explainer videos, infographics and case study visuals that make complex ideas simple.",
      },
    ],
    caseStudies: [
      {
        category: "SaaS",
        title: "Blog That Brings Demos",
        description:
          "A topic-cluster blog strategy turned into a steady source of qualified demo requests.",
        metrics: [
          { label: "Organic Traffic", value: "+280%" },
          { label: "Demos", value: "+120%" },
        ],
      },
      {
        category: "Finance",
        title: "Whitepaper Lead Machine",
        description:
          "Gated research reports positioned the brand as an industry expert.",
        metrics: [
          { label: "Downloads", value: "5,400" },
          { label: "MQLs", value: "+160%" },
        ],
      },
      {
        category: "Travel",
        title: "Destination Guides at Scale",
        description:
          "Hundreds of helpful guides captured long-tail search demand across the country.",
        metrics: [
          { label: "Keywords", value: "12K+" },
          { label: "Bookings", value: "+85%" },
        ],
      },
    ],
    tools: ["Google Docs", "Grammarly", "SurferSEO", "Notion", "Canva", "Ahrefs"],
    process: [
      {
        step: "01",
        title: "Research",
        objective: "Find what your audience searches for and needs.",
        activities: "Keyword research, audience interviews, gap analysis.",
        outcome: "Content Opportunity Map",
      },
      {
        step: "02",
        title: "Plan",
        objective: "Decide topics, formats and publishing rhythm.",
        activities: "Editorial calendar, briefs, tone-of-voice guide.",
        outcome: "Editorial Calendar",
      },
      {
        step: "03",
        title: "Create",
        objective: "Produce accurate and engaging content.",
        activities: "Writing, editing, design, fact-checking.",
        outcome: "Publish-Ready Content",
      },
      {
        step: "04",
        title: "Distribute & Improve",
        objective: "Reach readers and refresh what performs.",
        activities: "Promotion, performance tracking, content updates.",
        outcome: "Growing Organic Reach",
      },
    ],
    faqs: [
      {
        id: 17,
        question: "Who writes the content?",
        answer:
          "Our in-house writers and editors, matched to your industry and reviewed by an SEO specialist.",
      },
      {
        id: 18,
        question: "Can you match our brand voice?",
        answer:
          "Yes. We start with a tone-of-voice guide and share samples before full production.",
      },
      {
        id: 19,
        question: "Do you use AI to write content?",
        answer:
          "We may use AI for research and outlines, but every piece is written, edited and fact-checked by humans.",
      },
      {
        id: 20,
        question: "How many articles do I need per month?",
        answer:
          "It depends on your goals and competition. Most clients start with 8 to 12 pieces monthly.",
      },
    ],
    seo: {
      metaTitle: "Content Marketing Services in India | 7xGrow",
      metaDescription:
        "SEO content, copywriting and thought leadership that drive traffic and leads, from 7xGrow.",
    },
  },

  // -------------------------------------------------- Branding & Creative
  {
    slug: "branding",
    hero: {
      badge: "Brand Identity Studio",
      title: "Brand Identities People Remember",
      description:
        "We craft strategy, visuals and messaging that make your brand stand out in a crowded market.",
      primaryCta: "Start My Brand Project",
      secondaryCta: "View Brand Work",
    },
    why: {
      title: "Your Partner for Distinctive, Consistent Branding",
      description:
        "We connect creative ideas to business goals, so your brand looks great and works hard.",
      points: [
        "Strategy-First Approach Before Any Design",
        "Complete Brand Guidelines Delivered",
        "Creatives Built for Digital and Print",
      ],
      stats: [
        { value: "200+", label: "Brands Created" },
        { value: "98%", label: "Client Satisfaction" },
        { value: "3 Rounds", label: "Included Revisions" },
        { value: "6 Weeks", label: "Typical Brand Project" },
      ],
    },
    subServices: [
      {
        title: "Brand Strategy",
        description:
          "Positioning, audience insight and brand personality that set a clear direction.",
      },
      {
        title: "Visual Identity",
        description:
          "Logo, color palette, typography and design system with usage guidelines.",
      },
      {
        title: "Brand Messaging",
        description:
          "Taglines, brand story and tone of voice that sound like you everywhere.",
      },
      {
        title: "Creative Campaigns",
        description:
          "Ad creatives, packaging and launch visuals that grab attention fast.",
      },
    ],
    caseStudies: [
      {
        category: "Startup",
        title: "Fintech Launch Identity",
        description:
          "A bold, trustworthy identity helped a new fintech app launch with strong recognition.",
        metrics: [
          { label: "Brand Recall", value: "+58%" },
          { label: "App Installs", value: "50K" },
        ],
      },
      {
        category: "Hospitality",
        title: "Boutique Hotel Rebrand",
        description:
          "A refreshed identity and signage raised the premium feel across all guest touchpoints.",
        metrics: [
          { label: "Direct Bookings", value: "+40%" },
          { label: "Reviews", value: "4.8★" },
        ],
      },
      {
        category: "FMCG",
        title: "Packaging Redesign",
        description:
          "New pack design and creatives made the product pop on crowded shelves.",
        metrics: [
          { label: "Shelf Sales", value: "+33%" },
          { label: "Social Reach", value: "3.2M" },
        ],
      },
    ],
    tools: ["Figma", "Adobe Illustrator", "Photoshop", "After Effects", "Canva", "Miro"],
    process: [
      {
        step: "01",
        title: "Brand Discovery",
        objective: "Understand your vision, market and audience.",
        activities: "Workshops, competitor review, customer interviews.",
        outcome: "Brand Strategy Brief",
      },
      {
        step: "02",
        title: "Concept",
        objective: "Explore and shape the creative direction.",
        activities: "Mood boards, logo concepts, style exploration.",
        outcome: "Approved Brand Direction",
      },
      {
        step: "03",
        title: "Design System",
        objective: "Build a complete, flexible identity.",
        activities: "Logo finalization, color, type, templates, guidelines.",
        outcome: "Brand Guidelines Book",
      },
      {
        step: "04",
        title: "Rollout",
        objective: "Apply the brand across every touchpoint.",
        activities: "Stationery, social kits, website, launch creatives.",
        outcome: "Consistent Brand Launch",
      },
    ],
    faqs: [
      {
        id: 21,
        question: "What do I receive at the end of a brand project?",
        answer:
          "Logo files, color and font system, brand guidelines, templates and all source files.",
      },
      {
        id: 22,
        question: "Can you rebrand an existing business?",
        answer:
          "Yes. We review what already works, then refresh your identity without losing existing recognition.",
      },
      {
        id: 23,
        question: "How many logo concepts will I see?",
        answer:
          "Usually 3 distinct concepts, followed by up to 3 rounds of refinement on your chosen direction.",
      },
      {
        id: 24,
        question: "Do you design packaging and print material?",
        answer:
          "Yes. We design packaging, brochures, stationery and other print-ready materials.",
      },
    ],
    seo: {
      metaTitle: "Branding & Creative Agency in India | 7xGrow",
      metaDescription:
        "Brand strategy, logo design and creative campaigns that build memorable brands, from 7xGrow.",
    },
  },

  // ------------------------------------------------------ Email Marketing
  {
    slug: "email-marketing",
    hero: {
      badge: "Lifecycle Marketing Lab",
      title: "Email Marketing That Grows Customer Lifetime Value",
      description:
        "Automated sequences and personal campaigns that keep your brand top of mind and bring buyers back.",
      primaryCta: "Get an Email Audit",
      secondaryCta: "See Examples",
    },
    why: {
      title: "Your Partner for Revenue-Driving Email",
      description:
        "Email is still the highest-ROI channel. We make sure you use it well.",
      points: [
        "Behavior-Based Automation Flows",
        "High-Converting Design and Copy",
        "Deliverability Handled by Experts",
      ],
      stats: [
        { value: "42x", label: "Avg Email ROI" },
        { value: "38%", label: "Avg Open Rate" },
        { value: "25M+", label: "Emails Sent Monthly" },
        { value: "30%", label: "Revenue From Flows" },
      ],
    },
    subServices: [
      {
        title: "Email Campaign Strategy",
        description:
          "Segmentation, offers and send schedules designed around customer behavior.",
      },
      {
        title: "Email Automation",
        description:
          "Welcome, abandoned cart, win-back and post-purchase flows that work around the clock.",
      },
      {
        title: "Newsletter Design",
        description:
          "Clean, mobile-ready templates that match your brand and drive clicks.",
      },
      {
        title: "List Growth & Deliverability",
        description:
          "Signup forms, list hygiene and domain setup so your emails reach the inbox.",
      },
    ],
    caseStudies: [
      {
        category: "E-commerce",
        title: "Abandoned Cart Recovery",
        description:
          "A three-step cart flow brought back shoppers who were about to leave.",
        metrics: [
          { label: "Recovered Revenue", value: "₹48L" },
          { label: "Conversion", value: "+18%" },
        ],
      },
      {
        category: "EdTech",
        title: "Course Launch Sequence",
        description:
          "A timed email series filled a cohort launch with fewer ad dependencies.",
        metrics: [
          { label: "Enrollments", value: "+130%" },
          { label: "Open Rate", value: "46%" },
        ],
      },
      {
        category: "Subscription",
        title: "Churn Win-Back Flow",
        description:
          "Personalized win-back emails reactivated lapsed subscribers.",
        metrics: [
          { label: "Reactivated", value: "22%" },
          { label: "Churn", value: "-15%" },
        ],
      },
    ],
    tools: ["Klaviyo", "Mailchimp", "HubSpot", "ActiveCampaign", "Brevo", "Litmus"],
    process: [
      {
        step: "01",
        title: "Audit",
        objective: "Review your list, tools and current campaigns.",
        activities: "Data check, flow review, deliverability test.",
        outcome: "Email Health Report",
      },
      {
        step: "02",
        title: "Strategy",
        objective: "Plan segments, flows and campaign calendar.",
        activities: "Customer journey mapping, segment building, offer planning.",
        outcome: "Lifecycle Email Roadmap",
      },
      {
        step: "03",
        title: "Build & Launch",
        objective: "Design, write and automate your emails.",
        activities: "Template design, copywriting, flow setup, testing.",
        outcome: "Live Automations",
      },
      {
        step: "04",
        title: "Optimize",
        objective: "Improve results with every send.",
        activities: "A/B tests, send-time tuning, revenue reporting.",
        outcome: "Rising Email Revenue",
      },
    ],
    faqs: [
      {
        id: 25,
        question: "Which email platforms do you work with?",
        answer:
          "Klaviyo, Mailchimp, HubSpot, ActiveCampaign and Brevo. We can also help you pick the best fit.",
      },
      {
        id: 26,
        question: "Can you clean and grow my existing list?",
        answer:
          "Yes. We remove inactive contacts, set up better signup forms and grow your list the right way.",
      },
      {
        id: 27,
        question: "How often should we send emails?",
        answer:
          "Most brands do well with 1 to 3 campaigns weekly plus always-on automation. We test to find your sweet spot.",
      },
      {
        id: 28,
        question: "How do you avoid the spam folder?",
        answer:
          "We set up SPF, DKIM and DMARC, keep your list clean and follow best practices for content and sending.",
      },
    ],
    seo: {
      metaTitle: "Email Marketing Services in India | 7xGrow",
      metaDescription:
        "Email strategy, automation and newsletter design that grow revenue and retention, from 7xGrow.",
    },
  },
];

export function getServiceDetail(slug: string) {
  return serviceDetails.find((item) => item.slug === slug);
}