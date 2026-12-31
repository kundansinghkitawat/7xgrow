import type { Metadata } from "next";
import { blogItems } from "@/lib/blogItems";
import { BlogList } from "@/components/BlogList";

export const metadata: Metadata = {
  title: "Blog 7xGrow",
  description:
    "Practical guides and insights on SEO, paid ads, content and growth strategy from the 7xGrow team.",
  alternates: { canonical: "/blog" },
  openGraph: { url: "/blog" },
};

const sortedPosts = [...blogItems].sort(
  (a, b) =>
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
);

export default function Blog() {
  return (
    <>
      <h1 className="hero-h1-single-word-style hero-txt-top-margin-style">
        Blog
      </h1>

      <BlogList posts={sortedPosts} />
    </>
  );
}
