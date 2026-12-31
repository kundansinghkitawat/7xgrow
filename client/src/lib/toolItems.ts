export type ToolKey =
  | "google-search-console"
  | "semrush"
  | "google-analytics"
  | "meta"
  | "hootsuite"
  | "buffer"
  | "google-ads"
  | "google-tag-manager"
  | "looker-studio"
  | "hotjar"
  | "figma"
  | "nextjs"
  | "react"
  | "shopify"
  | "wordpress"
  | "vercel"
  | "google-docs"
  | "grammarly"
  | "notion"
  | "miro"
  | "mailchimp"
  | "hubspot"
  | "brevo"
  | "ahrefs"
  | "screaming-frog"
  | "moz"
  | "canva"
  | "sprout-social"
  | "later"
  | "optmyzr"
  | "surfer-seo"
  | "illustrator"
  | "photoshop"
  | "after-effects"
  | "klaviyo"
  | "activecampaign"
  | "litmus"
  | "sitebulb"
  | "pagespeed-insights"
  | "brightlocal"
  | "schema-app";

export type ToolItem = {
  key: ToolKey;
  name: string;
  // brand color (white for brands whose logo is black, so it shows on a dark site)
  color: string;
  // extra names that should match this tool
  aliases?: string[];
};

export const toolItems: ToolItem[] = [
  { key: "google-search-console", name: "Google Search Console", color: "#458CF5" },
  { key: "semrush", name: "SEMrush", color: "#FF642D", aliases: ["Semrush"] },
  { key: "google-analytics", name: "Google Analytics 4", color: "#E37400", aliases: ["Google Analytics","GA4"] },
  { key: "meta", name: "Meta Business Suite", color: "#0467DF", aliases: ["Meta Ads","Meta Business"] },
  { key: "hootsuite", name: "Hootsuite", color: "#FF4C46" },
  { key: "buffer", name: "Buffer", color: "#FFFFFF" },
  { key: "google-ads", name: "Google Ads", color: "#4285F4" },
  { key: "google-tag-manager", name: "Google Tag Manager", color: "#246FDB" },
  { key: "looker-studio", name: "Looker Studio", color: "#4285F4", aliases: ["Looker Studio","Data Studio"] },
  { key: "hotjar", name: "Hotjar", color: "#FF3C00" },
  { key: "figma", name: "Figma", color: "#F24E1E" },
  { key: "nextjs", name: "Next.js", color: "#FFFFFF", aliases: ["NextJS"] },
  { key: "react", name: "React", color: "#61DAFB" },
  { key: "shopify", name: "Shopify", color: "#7AB55C" },
  { key: "wordpress", name: "WordPress", color: "#21759B" },
  { key: "vercel", name: "Vercel", color: "#FFFFFF" },
  { key: "google-docs", name: "Google Docs", color: "#4285F4" },
  { key: "grammarly", name: "Grammarly", color: "#027E6F" },
  { key: "notion", name: "Notion", color: "#FFFFFF" },
  { key: "miro", name: "Miro", color: "#FFD02F" },
  { key: "mailchimp", name: "Mailchimp", color: "#FFE01B" },
  { key: "hubspot", name: "HubSpot", color: "#FF7A59" },
  { key: "brevo", name: "Brevo", color: "#0B996E" },
  { key: "ahrefs", name: "Ahrefs", color: "#FF7A00" },
  { key: "screaming-frog", name: "Screaming Frog", color: "#6DB33F" },
  { key: "moz", name: "Moz Pro", color: "#00A3E0", aliases: ["Moz"] },
  { key: "canva", name: "Canva", color: "#00C4CC" },
  { key: "sprout-social", name: "Sprout Social", color: "#59CB59" },
  { key: "later", name: "Later", color: "#FF6C7A" },
  { key: "optmyzr", name: "Optmyzr", color: "#3E7BFA" },
  { key: "surfer-seo", name: "Surfer SEO", color: "#EC5E49", aliases: ["SurferSEO"] },
  { key: "illustrator", name: "Adobe Illustrator", color: "#FF9A00", aliases: ["Illustrator"] },
  { key: "photoshop", name: "Adobe Photoshop", color: "#31A8FF", aliases: ["Photoshop"] },
  { key: "after-effects", name: "Adobe After Effects", color: "#9999FF", aliases: ["After Effects"] },
  { key: "klaviyo", name: "Klaviyo", color: "#FFFFFF" },
  { key: "activecampaign", name: "ActiveCampaign", color: "#356AE6" },
  { key: "litmus", name: "Litmus", color: "#00D26A" },
  { key: "sitebulb", name: "Sitebulb", color: "#FF9B21" },
  { key: "pagespeed-insights", name: "PageSpeed Insights", color: "#4285F4", aliases: ["PageSpeed"] },
  { key: "brightlocal", name: "BrightLocal", color: "#FF8C00" },
  { key: "schema-app", name: "Schema App", color: "#4F8DF5" },
];

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

// Find a tool by the plain name used in serviceDetails.ts (tools: string[])
export function getTool(name: string): ToolItem | undefined {
  const target = normalize(name);
  return toolItems.find(
    (item) =>
      normalize(item.name) === target ||
      item.aliases?.some((alias) => normalize(alias) === target),
  );
}
