import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  blogItems,
  getAllBlogSlugs,
  getBlogPost,
  type BlogItem,
} from "@/lib/blogItems";
import { getBlogDetail, type BlogBlock } from "@/lib/blogDetails";
import { BoxPointIcon, ChevronIcon } from "@/components/Icons";
import { BlogToc } from "@/components/BlogToc";

type Props = {
  params: Promise<{ slug: string }>;
};

type BlockProps = {
  block: BlogBlock;
};

type RelatedCardProps = {
  post: BlogItem;
};

export const instant = false;

const chipShape =
  "px-1.5 py-0.5 text-sm font-medium leading-none rounded-md rounded-tr-sm rounded-bl-sm";

const tagChip = `${chipShape} bg-white/17 text-white/50`;

// Same width for every part of the page
const contentWidth = "mx-auto w-full max-w-6xl";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// Turns "Why Technical SEO Still Matters" into "why-technical-seo-still-matters"
function toId(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  const detail = getBlogDetail(slug);

  if (!post || !detail) {
    return { title: "Post not found" };
  }

  const url = `/blog/${post.slug}`;

  return {
    title: detail.seo.metaTitle,
    description: detail.seo.metaDescription,
    keywords: post.tags,
    authors: [{ name: post.author }],
    alternates: { canonical: url },
    openGraph: {
      title: detail.seo.metaTitle,
      description: detail.seo.metaDescription,
      type: "article",
      url,
      publishedTime: post.publishedAt,
      authors: [post.author],
      section: post.category,
      tags: post.tags,
      images: [{ url: post.coverImage, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: detail.seo.metaTitle,
      description: detail.seo.metaDescription,
      images: [post.coverImage],
    },
  };
}

function BlockView({ block }: BlockProps) {
  switch (block.type) {
    case "heading":
      return (
        <h2
          id={toId(block.text)}
          className="mt-10 scroll-mt-24 text-2xl font-semibold leading-tight tracking-tighter text-white first:mt-0 md:text-3xl"
        >
          {block.text}
        </h2>
      );

    case "subheading":
      return (
        <h3 className="mt-6 text-lg font-semibold tracking-tight text-white md:text-xl">
          {block.text}
        </h3>
      );

    case "paragraph":
      return (
        <p className="mt-4 text-base leading-relaxed tracking-tight text-white/70 md:text-lg">
          {block.text}
        </p>
      );

    case "list":
      return (
        <ul className="mt-4 flex flex-col gap-2.5">
          {block.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-base leading-relaxed tracking-tight text-white/70 md:text-lg"
            >
              {/* This box has the same height as one text line, so the icon sits in the middle of it */}
              <span className="flex h-6.5 shrink-0 items-center md:h-7.25">
                <BoxPointIcon fill="#757575" className="size-3.5 md:size-4" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case "numbered":
      return (
        <ol className="mt-4 flex flex-col gap-3">
          {block.items.map((item, index) => (
            <li
              key={item}
              className="flex items-baseline text-base leading-relaxed tracking-tight text-white/70 md:text-lg"
            >
              <span className="font-number italic-skew w-7 shrink-0 text-lg tabular-nums text-white/40 md:w-8 md:text-xl">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );

    case "quote":
      return (
        <blockquote className="relative my-50 overflow-hidden rounded-3xl bg-transparent p-5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 right-4 translate-y-[40%] select-none text-8xl font-semibold leading-none text-white/20 md:text-9xl font-number italic-skew"
          >
            &quot;
          </span>
          <p className="relative text-xl font-medium leading-snug tracking-tight text-white/30 md:text-3xl">
            &quot; {block.text}
          </p>
        </blockquote>
      );

    default:
      return null;
  }
}

function RelatedCard({ post }: RelatedCardProps) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col gap-2.5 rounded-4xl bg-[#252525] p-1.25"
    >
      <div className="relative h-44 overflow-hidden rounded-[1.75rem] bg-linear-to-br from-white/10 to-white/0">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <span
          className={`${chipShape} absolute right-3 top-3 bg-white text-black`}
        >
          {post.category}
        </span>
      </div>
      <div className="p-3">
        <h3 className="text-lg font-semibold leading-none tracking-tighter text-white transition-colors duration-200 group-hover:text-brand-pink">
          {post.title}
        </h3>
        <p className="mt-2.5 text-xs leading-none tracking-tight text-white/40">
          {formatDate(post.publishedAt)} · {post.readTime}
        </p>
      </div>
    </Link>
  );
}

export default async function BlogSlugPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  const detail = getBlogDetail(slug);

  if (!post || !detail) notFound();

  const tocItems = detail.blocks
    .filter(
      (block): block is Extract<BlogBlock, { type: "heading" }> =>
        block.type === "heading",
    )
    .map((block) => ({ id: toId(block.text), text: block.text }));

  // Same category first, then the rest, max 3 posts
  const others = blogItems.filter((item) => item.slug !== post.slug);
  const related = [
    ...others.filter((item) => item.category === post.category),
    ...others.filter((item) => item.category !== post.category),
  ].slice(0, 3);

  return (
    <>
      <section className="horizontal-padding-style hero-txt-top-margin-style">
        <div className={contentWidth}>
          <Link
            href="/blog"
            className="text-sm font-medium tracking-tight text-white/50 transition-colors duration-200 hover:text-brand-pink flex justify-start items-center"
          >
            <ChevronIcon className="rotate-180" /> <span>Back to Blog</span>
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-1.5">
            <span className={`${chipShape} bg-brand-pink text-black`}>
              {post.category}
            </span>
            <span className="text-sm tracking-tight text-white/50">
              {formatDate(post.publishedAt)} · {post.readTime}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold leading-none tracking-tighter text-white md:text-5xl">
            {post.title}
          </h1>

          <p className="mt-4 text-base leading-snug tracking-tight text-white/60 md:text-lg">
            {post.excerpt}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span key={tag} className={tagChip}>
                {tag}
              </span>
            ))}
          </div>

          <p className="mt-4 text-sm tracking-tight text-white/40">
            By {post.author}
          </p>
        </div>
      </section>

      <section className="horizontal-padding-style mt-8">
        <div className={`${contentWidth} rounded-4xl bg-[#252525] p-1.25`}>
          <div className="relative h-56 overflow-hidden rounded-[1.75rem] bg-linear-to-br from-white/10 to-white/0 md:h-120">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(min-width: 1152px) 1152px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <article className="horizontal-padding-style mt-10">
        <div
          className={`${contentWidth} grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14`}
        >
          {/* Table of contents: on top for mobile, sticky on the right for desktop */}
          {tocItems.length > 0 && (
            <aside className="order-first lg:order-last lg:sticky lg:top-24 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto">
              <BlogToc items={tocItems} />
            </aside>
          )}

          <div className="min-w-0">
            {detail.blocks.map((block, index) => (
              <BlockView key={index} block={block} />
            ))}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section-style vertical-margin-style horizontal-padding-style">
          <div className={contentWidth}>
            <h2 className="text-2xl font-semibold tracking-tighter text-white md:text-3xl">
              Keep Reading
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <RelatedCard key={item.slug} post={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
