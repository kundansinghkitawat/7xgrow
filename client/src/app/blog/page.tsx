"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { type BlogItem, blogItems } from "@/lib/blogItems";
import { categories as caseCategories, type Category } from "@/lib/caseItems";

type PostCardProps = {
  post: BlogItem;
  isLatest?: boolean;
};

type BlogTab = "All Posts" | Exclude<Category, "All Work">;

const tabs: BlogTab[] = [
  "All Posts",
  ...caseCategories.filter(
    (category): category is Exclude<Category, "All Work"> =>
      category !== "All Work",
  ),
];

const chipShape =
  "px-1.5 py-0.5 text-sm font-medium leading-none rounded-md rounded-tr-sm rounded-bl-sm";

const featuredChipShape =
  "px-2.5 py-1 text-base font-medium leading-none rounded-lg rounded-tr-md rounded-bl-md";

const categoryChip = `${chipShape} absolute right-3 top-3 bg-white text-black`;

const latestCardChip = `${chipShape} absolute left-3 top-3 bg-brand-pink text-black`;

const latestChip = `${featuredChipShape} bg-brand-pink text-black`;

const featuredCategoryChip = `${featuredChipShape} bg-white/20 text-white`;

const tagChip = `${chipShape} bg-white/17 text-white/50`;

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const sortedPosts = [...blogItems].sort(
  (a, b) =>
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
);

function FeaturedCard({ post }: PostCardProps) {
  return (
    <article className="grid grid-cols-1 gap-0 rounded-4xl bg-[#252525] p-1.25 md:grid-cols-2">
      <div className="relative h-64 overflow-hidden rounded-[1.75rem] bg-linear-to-br from-white/10 to-white/0 md:h-96">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          loading="eager"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col justify-between gap-8 p-3.5">
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className={latestChip}>Latest</span>
            <span className={featuredCategoryChip}>{post.category}</span>
          </div>
          <h2 className="mt-3 text-2xl font-semibold leading-none tracking-tighter text-white md:text-4xl">
            {post.title}
          </h2>
          <p className="mt-2.5 text-sm leading-snug tracking-tight opacity-60 md:text-base">
            {post.excerpt}
          </p>
        </div>

        <div className="flex items-center justify-between gap-4 text-xs leading-none tracking-tight text-white/50 md:text-sm">
          <span>
            {formatDate(post.publishedAt)} · {post.readTime}
          </span>
          <Link
            href={`/blog/${post.slug}`}
            className="font-semibold text-white/40 underline transition-colors duration-200 hover:text-brand-pink"
          >
            Read Article
          </Link>
        </div>
      </div>
    </article>
  );
}

function PostCard({ post, isLatest = false }: PostCardProps) {
  return (
    <article className="flex flex-col gap-2.5 rounded-4xl bg-[#252525] p-1.25">
      <div className="relative h-52 overflow-hidden rounded-[1.75rem] bg-linear-to-br from-white/10 to-white/0">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        {isLatest && <span className={latestCardChip}>Latest</span>}
        <span className={categoryChip}>{post.category}</span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-6 p-3">
        <div>
          <h3 className="text-lg font-semibold leading-none tracking-tighter text-white">
            {post.title}
          </h3>
          <p className="mt-2.5 text-sm leading-snug tracking-tight opacity-60">
            {post.excerpt}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {post.tags.slice(0, 2).map((tag) => (
              <span key={tag} className={tagChip}>
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs leading-none tracking-tight text-white/40">
            <span>
              {formatDate(post.publishedAt)} · {post.readTime}
            </span>
            <Link
              href={`/blog/${post.slug}`}
              className="font-semibold underline transition-colors duration-200 hover:text-brand-pink"
            >
              Read Article
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Blog() {
  const [active, setActive] = useState<BlogTab>("All Posts");

  const filtered =
    active === "All Posts"
      ? sortedPosts
      : sortedPosts.filter((post) => post.category === active);

  const [featured, ...rest] = filtered;

  return (
    <>
      <h1 className="hero-h1-single-word-style hero-txt-top-margin-style">
        Blog
      </h1>

      <section>
        <div className="horizontal-padding-style">
          <div className="relative mx-auto flex max-w-fit flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full bg-background p-1 md:gap-x-5">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActive(tab)}
                className={`${
                  active === tab
                    ? "border-2 border-brand-pink bg-brand-pink font-medium text-black"
                    : "border-2 border-white/15 bg-transparent text-white/40"
                } cursor-pointer rounded-full px-3 py-1 text-center text-sm tracking-tight sm:text-base md:text-lg`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="section-style vertical-margin-style horizontal-padding-style flex flex-col gap-2.5">
          {featured && (
            <>
              {/* Below sm: same look as the other cards, plus the Latest badge */}
              <div className="sm:hidden">
                <PostCard post={featured} isLatest />
              </div>

              {/* sm and above: the big featured card */}
              <div className="hidden sm:block">
                <FeaturedCard post={featured} />
              </div>
            </>
          )}

          {rest.length > 0 && (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}