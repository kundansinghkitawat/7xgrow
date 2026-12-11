export type BlogBlock =
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "numbered"; items: string[] }
  | { type: "quote"; text: string };

export type BlogDetail = {
  blocks: BlogBlock[];
  seo: {
    metaTitle: string;
    metaDescription: string;
  };
};

export const blogDetails: Record<string, BlogDetail> = {
  "how-to-rank-faster-with-technical-seo-2026": {
    seo: {
      metaTitle: "How to Rank Faster with Technical SEO in 2026 | 7xGrow",
      metaDescription:
        "Learn the technical SEO checklist that helps websites rank faster in 2026. Practical tips from 7xGrow.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "You can publish ten great articles a month and still get almost no traffic. When that happens, the problem is rarely the writing. It is usually something underneath: pages Google cannot reach, pages Google chose not to index, or pages so slow that visitors leave before they read a word.",
      },
      { type: "heading", text: "Why Technical SEO Still Matters" },
      {
        type: "paragraph",
        text: "Technical SEO is the foundation of your site. Content and links sit on top of it. If the foundation is cracked, everything above it becomes unstable, no matter how good it looks.",
      },
      {
        type: "paragraph",
        text: "Search engines are better than ever at understanding content, but they still depend on your site to be fast, crawlable and clearly structured. In 2026, with more pages competing for the same queries, small technical gaps decide who ranks first.",
      },
      { type: "subheading", text: "The areas we audit on every project" },
      {
        type: "list",
        items: [
          "Crawlability and indexing",
          "Core Web Vitals and page speed",
          "Mobile usability",
          "Structured data (schema markup)",
          "Canonical tags and duplicate content",
          "Internal linking and site architecture",
        ],
      },
      { type: "heading", text: "Step 1: Make Sure Google Can Crawl Your Site" },
      {
        type: "paragraph",
        text: "If Google cannot reach a page, it cannot rank it. Start with the basics before touching anything advanced.",
      },
      {
        type: "list",
        items: [
          "Check your robots.txt file. One wrong line can block your whole site.",
          "Submit an up-to-date XML sitemap in Google Search Console.",
          "Fix broken internal links and long redirect chains.",
          "Make sure important pages are reachable within three clicks from the homepage.",
        ],
      },
      { type: "heading", text: "Step 2: Fix Indexing Problems" },
      {
        type: "paragraph",
        text: "Open the Pages report in Google Search Console. It shows which pages are indexed and, more importantly, why others are not. Two messages come up again and again: Crawled - currently not indexed, and Discovered - currently not indexed.",
      },
      {
        type: "paragraph",
        text: "Both usually mean Google does not see enough value in the page. Thin content, duplicate pages and weak internal links are the common causes.",
      },
      {
        type: "numbered",
        items: [
          "List every page that should be indexed but is not.",
          "Improve or merge thin pages instead of leaving them as they are.",
          "Link to them from your strongest, most visited pages.",
          "Request indexing again after the changes.",
        ],
      },
      { type: "heading", text: "Step 3: Pass the Core Web Vitals" },
      {
        type: "paragraph",
        text: "Core Web Vitals are Google's way of measuring real user experience. There are three numbers to watch.",
      },
      {
        type: "list",
        items: [
          "LCP (Largest Contentful Paint): how fast the main content appears. Aim for under 2.5 seconds.",
          "INP (Interaction to Next Paint): how quickly the page reacts when someone clicks. Aim for under 200 milliseconds.",
          "CLS (Cumulative Layout Shift): how much the layout jumps while loading. Aim for under 0.1.",
        ],
      },
      {
        type: "quote",
        text: "Speed is not a technical detail. It is the first impression your website makes.",
      },
      { type: "heading", text: "Step 4: Add Structured Data" },
      {
        type: "paragraph",
        text: "Structured data helps search engines understand what a page is about. It can also unlock rich results such as FAQs, reviews and breadcrumbs, which take up more space on the results page and win more clicks.",
      },
      {
        type: "paragraph",
        text: "Start with Organization, Article, BreadcrumbList and FAQPage. Then test every page with Google's Rich Results Test before you publish.",
      },
      { type: "heading", text: "Step 5: Clean Up Duplicate Content" },
      {
        type: "paragraph",
        text: "The same page can often be reached through many URLs: with and without www, with tracking parameters, or with a trailing slash. Without clear signals, Google has to guess which one to rank.",
      },
      {
        type: "list",
        items: [
          "Set a self-referencing canonical tag on every page.",
          "Redirect all versions of your domain to one preferred version.",
          "Use hreflang correctly if your site has more than one language.",
        ],
      },
      { type: "heading", text: "Your 30-Day Action Plan" },
      {
        type: "numbered",
        items: [
          "Week 1: Crawl the site and fix errors in robots.txt, sitemap and redirects.",
          "Week 2: Resolve the indexing issues reported in Search Console.",
          "Week 3: Improve LCP, INP and CLS on your top 10 pages.",
          "Week 4: Add structured data and fix canonical problems.",
        ],
      },
      {
        type: "paragraph",
        text: "Fixing these areas often brings a clear traffic lift within a few months, because you are not creating anything new. You are removing the things that were holding back the work you already did.",
      },
    ],
  },

  "eeat-content-strategy-google-ranking": {
    seo: {
      metaTitle: "E-E-A-T Content Strategy for Better Rankings | 7xGrow",
      metaDescription:
        "Practical guide to implementing E-E-A-T in your content strategy for stronger Google rankings.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Every few months someone says E-E-A-T is just a buzzword. It is not. It is the lens Google's quality raters use to judge whether content deserves to rank, especially on topics where bad advice can hurt people.",
      },
      { type: "heading", text: "What E-E-A-T Really Means" },
      {
        type: "list",
        items: [
          "Experience: the author has actually done the thing they write about.",
          "Expertise: the author has real knowledge or skill in the subject.",
          "Authoritativeness: others in your industry recognize you as a go-to source.",
          "Trust: the page is accurate, honest, and safe to rely on.",
        ],
      },
      {
        type: "paragraph",
        text: "Of the four, trust matters most. A site can look expert and still fail if visitors cannot tell who is behind it or whether the information is correct.",
      },
      { type: "heading", text: "Why It Matters More Every Year" },
      {
        type: "paragraph",
        text: "AI tools made it very cheap to publish thousands of average articles. Because of that, search engines lean harder on signals that are difficult to fake: real people, real results and real reputation.",
      },
      {
        type: "quote",
        text: "When everyone can publish, the content that wins is the content with proof behind it.",
      },
      { type: "heading", text: "How to Show Experience" },
      {
        type: "paragraph",
        text: "Experience is what separates a guide written from research from a guide written by someone who has done the work.",
      },
      {
        type: "list",
        items: [
          "Share what actually happened, including mistakes and what you changed.",
          "Add original screenshots, photos and results instead of stock images.",
          "Use first-hand language such as 'we tested' and 'in our campaign'.",
          "Publish case studies with real numbers and a clear timeline.",
        ],
      },
      { type: "heading", text: "How to Show Expertise" },
      {
        type: "list",
        items: [
          "Put a real author name and a short bio on every article.",
          "Link the author to a full profile page with credentials and past work.",
          "Have specialists review sensitive topics before they go live.",
          "Cite primary sources such as studies and official documentation.",
        ],
      },
      { type: "heading", text: "How to Build Authority" },
      {
        type: "paragraph",
        text: "Authority is earned outside your website. It comes from other people talking about you.",
      },
      {
        type: "numbered",
        items: [
          "Publish original research or data that others want to reference.",
          "Speak on podcasts, webinars and industry events.",
          "Earn mentions and links from respected sites in your niche.",
          "Keep your brand name, profiles and descriptions consistent everywhere.",
        ],
      },
      { type: "heading", text: "How to Strengthen Trust" },
      {
        type: "list",
        items: [
          "Make contact details, About page and company information easy to find.",
          "Use HTTPS and keep the site secure.",
          "Show genuine customer reviews and testimonials.",
          "Write clear privacy, refund and terms pages.",
          "Update old articles and show the last updated date.",
        ],
      },
      { type: "heading", text: "A Simple E-E-A-T Checklist for Every Article" },
      {
        type: "numbered",
        items: [
          "Is there a real author, with a bio and a profile link?",
          "Does the article include something only we could write, like data or a case?",
          "Are the claims backed by sources?",
          "Is the information current?",
          "Would a customer trust this page enough to contact us?",
        ],
      },
      {
        type: "paragraph",
        text: "Brands that treat E-E-A-T as a system and not a one-time fix usually see steadier rankings, and they hold up much better when Google updates its algorithms.",
      },
    ],
  },

  "meta-ads-creative-strategy-lower-cpa": {
    seo: {
      metaTitle: "Meta Ads Creative Strategy to Lower CPA | 7xGrow",
      metaDescription:
        "A practical Meta Ads creative testing system that lowers cost per acquisition.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Most advertisers spend hours adjusting audiences and almost no time on creative. On Meta today, that is backwards. The platform already finds the right people for you. What it cannot do is make those people stop scrolling.",
      },
      { type: "heading", text: "Creative Is the New Targeting" },
      {
        type: "paragraph",
        text: "With broad targeting and automated placements, Meta's algorithm decides who sees your ad. The creative is the signal it uses to learn who your buyers are. A strong ad gets cheaper reach and better results. A weak ad gets expensive impressions.",
      },
      { type: "heading", text: "The Three Parts of a Winning Ad" },
      {
        type: "list",
        items: [
          "Hook: the first two seconds that stop the scroll.",
          "Message: the single idea that makes someone care.",
          "Call to action: one clear next step.",
        ],
      },
      { type: "heading", text: "Our 3-Step Testing System" },
      { type: "subheading", text: "Step 1: Test hooks first" },
      {
        type: "paragraph",
        text: "Keep the body of the video or image the same and change only the opening. Test three to five hooks at once: a question, a bold claim, a problem, a result, a surprising visual. The hook that holds attention longest usually becomes your winner.",
      },
      { type: "subheading", text: "Step 2: Scale the winning angle" },
      {
        type: "paragraph",
        text: "Once you know which angle works, build more ads around it in new formats: a UGC-style video, a static image, a carousel, a short testimonial. You are not changing the idea, only the way it is delivered.",
      },
      { type: "subheading", text: "Step 3: Retarget with proof" },
      {
        type: "paragraph",
        text: "People who watched your video or added to cart are warm. Show them reviews, results, guarantees and answers to common objections. This is usually the cheapest conversion you will buy.",
      },
      { type: "heading", text: "Creative Ideas That Usually Perform" },
      {
        type: "list",
        items: [
          "Customer stories told in the customer's own words",
          "Before and after comparisons",
          "Simple screen recordings that show the product working",
          "Founder videos that explain why the product exists",
          "Myth-busting posts that challenge a common belief",
        ],
      },
      { type: "heading", text: "Metrics That Actually Matter" },
      {
        type: "numbered",
        items: [
          "Hook rate: the share of people who watch the first three seconds.",
          "Hold rate: how many keep watching to the end.",
          "Click-through rate: whether the message matches what they want.",
          "Cost per acquisition: the number that decides if the ad stays or goes.",
        ],
      },
      {
        type: "paragraph",
        text: "Do not judge an ad after a few hours. Give each test enough budget and time to collect real data before you cut it.",
      },
      { type: "heading", text: "Common Mistakes to Avoid" },
      {
        type: "list",
        items: [
          "Testing too many things at once, so you never learn what worked.",
          "Using the same creative for months until fatigue sets in.",
          "Making ads that look like ads instead of native content.",
          "Sending traffic to a landing page that does not match the promise.",
        ],
      },
      {
        type: "paragraph",
        text: "When done properly, creative testing is the cheapest and most reliable way to lower your CPA. Build a habit of testing every week and the results compound over time.",
      },
    ],
  },

  "reduce-cost-per-lead-google-ads": {
    seo: {
      metaTitle: "How to Reduce Cost Per Lead on Google Ads | 7xGrow",
      metaDescription:
        "Practical ways to lower cost per lead on Google Ads without killing volume.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "A high cost per lead feels like a budget problem, but it is almost always a structure problem. Most accounts waste money on the wrong searches, weak ads and landing pages that do not convince. The good news is that these are all fixable.",
      },
      { type: "heading", text: "Why Your CPL Is High" },
      {
        type: "paragraph",
        text: "Google charges you for every click, not every lead. So any click from someone who was never going to buy raises your cost. Cutting that wasted spend is the fastest way to lower CPL.",
      },
      { type: "heading", text: "1. Group Keywords Tightly" },
      {
        type: "paragraph",
        text: "Put closely related keywords in the same ad group, and write ads that mention exactly what people searched for. A tight match raises your Quality Score and lowers what you pay per click.",
      },
      { type: "heading", text: "2. Build a Strong Negative Keyword List" },
      {
        type: "paragraph",
        text: "Check your search terms report every week. Add irrelevant searches as negatives right away. Words like free, jobs, course, DIY and cheap often bring clicks that never turn into leads.",
      },
      { type: "heading", text: "3. Improve Your Quality Score" },
      {
        type: "list",
        items: [
          "Write ads that clearly match the keyword.",
          "Improve expected click-through rate with stronger headlines.",
          "Make sure the landing page matches the ad promise.",
          "Keep the page fast on mobile.",
        ],
      },
      { type: "heading", text: "4. Match the Landing Page to the Ad" },
      {
        type: "paragraph",
        text: "If the ad says 'Free Quote in 24 Hours', the page should say the same thing in the first screen. Visitors leave when they cannot immediately see that they are in the right place.",
      },
      { type: "heading", text: "5. Make the Form Easier" },
      {
        type: "paragraph",
        text: "Every extra field costs you leads. Ask only for what you need to follow up, usually name, phone or email, and one qualifying question. Test short forms against long ones.",
      },
      { type: "heading", text: "6. Fix Your Conversion Tracking" },
      {
        type: "paragraph",
        text: "Smart bidding only works if Google knows what a real lead is. Track form submissions and phone calls, and import offline conversions when you can. Bad tracking teaches the algorithm to chase the wrong people.",
      },
      { type: "heading", text: "7. Adjust Bids by Device, Location and Time" },
      {
        type: "paragraph",
        text: "Look at where your leads actually come from. If mobile converts poorly, or one city produces most of the leads, shift your budget toward what works and reduce the rest.",
      },
      { type: "heading", text: "Quick Weekly Optimization Routine" },
      {
        type: "numbered",
        items: [
          "Review the search terms report and add negatives.",
          "Pause keywords with many clicks and no conversions.",
          "Test one new ad headline in every ad group.",
          "Check conversion tracking is still firing.",
          "Compare CPL by device and location.",
        ],
      },
      {
        type: "paragraph",
        text: "Small structural changes often create the biggest savings. Fix the foundation first, then scale the budget.",
      },
    ],
  },

  "website-speed-and-conversions": {
    seo: {
      metaTitle: "Website Speed and Conversions | 7xGrow",
      metaDescription:
        "Learn how website speed affects conversions and what to fix first.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Visitors decide in seconds whether your website is worth their time. If the page is slow, many of them never see your offer. That is why speed is not just a technical goal. It is a revenue goal.",
      },
      { type: "heading", text: "Speed Is a Conversion Feature" },
      {
        type: "paragraph",
        text: "A slow site hurts you in two ways. People leave before the page loads, and Google ranks slow pages lower. You pay for the traffic through ads or SEO and then lose it at the door.",
      },
      {
        type: "quote",
        text: "Every second you save is a visitor you keep.",
      },
      { type: "heading", text: "What Slows a Website Down" },
      {
        type: "list",
        items: [
          "Large, uncompressed images",
          "Too many fonts and font weights",
          "Heavy JavaScript and third-party scripts",
          "Slow server response time",
          "Render-blocking CSS",
        ],
      },
      { type: "heading", text: "1. Optimize Your Images" },
      {
        type: "paragraph",
        text: "Images are usually the biggest files on a page. Use modern formats like WebP or AVIF, resize them to the size they are shown, and lazy-load anything below the fold. In Next.js, the Image component does most of this for you.",
      },
      { type: "heading", text: "2. Load Fonts Carefully" },
      {
        type: "paragraph",
        text: "Use one or two font families and only the weights you need. Self-host them or use next/font so text appears right away instead of staying invisible while the font downloads.",
      },
      { type: "heading", text: "3. Reduce JavaScript" },
      {
        type: "paragraph",
        text: "Every script has to be downloaded, parsed and run. Remove packages you do not use, split code so each page loads only what it needs, and delay chat widgets and analytics until after the page is usable.",
      },
      { type: "heading", text: "4. Improve Server Response Time" },
      {
        type: "list",
        items: [
          "Host close to your visitors or use a CDN.",
          "Cache pages that do not change often.",
          "Use static generation wherever possible.",
          "Keep database queries fast and simple.",
        ],
      },
      { type: "heading", text: "5. Inline Critical CSS" },
      {
        type: "paragraph",
        text: "Load the styles needed for the first screen immediately, and the rest later. This helps the main content appear faster and stops the page from jumping around.",
      },
      { type: "heading", text: "How to Measure Your Progress" },
      {
        type: "numbered",
        items: [
          "Run PageSpeed Insights on your most important pages.",
          "Check Core Web Vitals in Google Search Console.",
          "Fix the biggest problem first, then test again.",
          "Repeat after every major design or content change.",
        ],
      },
      {
        type: "paragraph",
        text: "Most of our redesigns noticeably improve load time, and the effect shows up in lower bounce rates and more leads. Speed is one of the few improvements that helps every other part of your marketing.",
      },
    ],
  },

  "linkedin-content-strategy-for-b2b": {
    seo: {
      metaTitle: "LinkedIn Content Strategy for B2B Leads | 7xGrow",
      metaDescription:
        "Learn how to use LinkedIn content to generate consistent B2B leads.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "B2B buyers research before they ever talk to sales. Many of them are scrolling LinkedIn during that research. If your name shows up with useful ideas, you are already in the conversation when they are ready to buy.",
      },
      { type: "heading", text: "Why Most LinkedIn Content Fails" },
      {
        type: "paragraph",
        text: "Most company pages post announcements, event photos and generic motivational quotes. Nobody stops for those. People follow accounts that teach them something or make them feel understood.",
      },
      { type: "heading", text: "Start With Your Audience, Not Your Product" },
      {
        type: "paragraph",
        text: "Write down the ten questions your customers ask most before they buy. Each question is a post. When you answer them openly, you build trust before the first sales call.",
      },
      { type: "heading", text: "What Works in 2026" },
      {
        type: "list",
        items: [
          "Founder-led content that shows a real person and a real opinion",
          "Carousels that explain one idea step by step",
          "Short stories about client problems and how they were solved",
          "Employee posts that share what working with you is like",
          "Clear calls to action that are helpful, not pushy",
        ],
      },
      { type: "heading", text: "The Content Mix We Recommend" },
      {
        type: "numbered",
        items: [
          "Education (40%): how-to posts, frameworks and checklists.",
          "Proof (30%): case studies, results and client feedback.",
          "Personality (20%): lessons learned, opinions, behind the scenes.",
          "Offers (10%): demos, audits and ways to work together.",
        ],
      },
      { type: "heading", text: "How to Write a Strong Post" },
      {
        type: "list",
        items: [
          "Open with a hook that fits in the first two lines.",
          "Keep sentences short and paragraphs even shorter.",
          "Share one idea per post.",
          "End with a question or a simple next step.",
        ],
      },
      { type: "heading", text: "Turn Attention Into Demos" },
      {
        type: "paragraph",
        text: "Likes do not pay the bills. Build a path from content to conversation. Offer a free audit, a template or a short call in your featured section and in your posts, and reply to every comment so conversations start in public and move to private messages.",
      },
      { type: "heading", text: "Use Employee Advocacy" },
      {
        type: "paragraph",
        text: "People trust people more than logos. When your team shares and comments on company content in their own words, your reach multiplies without extra ad spend.",
      },
      { type: "heading", text: "A Simple Weekly Routine" },
      {
        type: "numbered",
        items: [
          "Monday: publish an educational post.",
          "Wednesday: publish a case study or client result.",
          "Friday: publish a personal story or lesson.",
          "Every day: spend 15 minutes commenting on prospects' posts.",
        ],
      },
      {
        type: "paragraph",
        text: "Consistency beats perfection. A steady presence over a few months regularly outperforms paid campaigns for many B2B companies, and it keeps working long after a post goes live.",
      },
    ],
  },

  "email-flows-that-print-money": {
    seo: {
      metaTitle: "High-Converting Email Flows | 7xGrow",
      metaDescription:
        "Discover the email automation flows that generate consistent revenue for growing brands.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Campaigns get all the attention because you send them and see the spike. Flows work differently. You build them once, and they keep earning every day while you do other things.",
      },
      { type: "heading", text: "Campaigns vs Flows" },
      {
        type: "paragraph",
        text: "A campaign is a one-time email sent to a list, like a sale announcement. A flow is an automated series triggered by what a customer does, like signing up or leaving items in a cart. Flows reach people at exactly the moment they are most interested.",
      },
      {
        type: "quote",
        text: "Campaigns are loud. Flows are consistent.",
      },
      { type: "heading", text: "The Must-Have Flows" },
      { type: "subheading", text: "1. Welcome series" },
      {
        type: "paragraph",
        text: "New subscribers are the most engaged they will ever be. Send three to four emails: introduce the brand, share your story, show best sellers and offer a small incentive for the first purchase.",
      },
      { type: "subheading", text: "2. Abandoned cart" },
      {
        type: "paragraph",
        text: "Most shoppers do not complete their first visit. Send a reminder after one hour, a follow-up after a day with reviews or answers to common questions, and a final message after three days.",
      },
      { type: "subheading", text: "3. Browse abandonment" },
      {
        type: "paragraph",
        text: "When someone views a product but does not add it to their cart, send a gentle reminder with that product and a few similar ones. Keep it light, because they have not shown strong intent yet.",
      },
      { type: "subheading", text: "4. Post-purchase" },
      {
        type: "paragraph",
        text: "The sale is not the end. Thank the customer, explain how to use the product, ask for a review, and suggest items that go well with what they bought.",
      },
      { type: "subheading", text: "5. Win-back" },
      {
        type: "paragraph",
        text: "Customers who have not purchased in a while can often be brought back. Remind them what they liked, show what is new, and offer a reason to return.",
      },
      { type: "heading", text: "What Makes a Flow Convert" },
      {
        type: "list",
        items: [
          "A clear subject line that promises something useful",
          "One main call to action per email",
          "Social proof such as reviews and ratings",
          "Mobile-friendly design that loads fast",
          "Timing that matches the customer's behavior",
        ],
      },
      { type: "heading", text: "How to Measure Success" },
      {
        type: "numbered",
        items: [
          "Revenue per recipient for each flow.",
          "Conversion rate from email to purchase.",
          "Unsubscribe and spam complaint rates.",
          "Share of total email revenue coming from flows.",
        ],
      },
      {
        type: "paragraph",
        text: "Many e-commerce brands find that a large share of their email revenue comes from flows, even though they send far fewer messages than campaigns. Build the five flows above, review them every quarter, and let them work in the background.",
      },
    ],
  },
};

export function getBlogDetail(slug: string) {
  return blogDetails[slug];
}