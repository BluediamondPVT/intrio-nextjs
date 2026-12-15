"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { BlogCard } from "@/components/common/BlogCard";
import type { BlogPost } from "@/data/blog";

export function BlogGrid({ posts }: { posts: BlogPost[] }) {
  const searchParams = useSearchParams();
  const activeTag = searchParams.get("tag") || "All";

  const tags = useMemo(() => {
    const tagSet = new Set<string>();
    posts.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
    return ["All", ...Array.from(tagSet)];
  }, [posts]);

  const filtered =
    activeTag === "All"
      ? posts
      : posts.filter((post) => post.tags.includes(activeTag));

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-10">
        {tags.map((tag) => {
          const isActive = activeTag === tag;
          const href = tag === "All" ? "/blog" : `/blog?tag=${encodeURIComponent(tag)}`;
          return (
            <Link
              key={tag}
              href={href}
              className={`px-4 py-2 text-[13px] uppercase tracking-wider no-underline transition-colors ${
                isActive
                  ? "bg-[var(--primary-color)] text-white font-medium"
                  : "bg-black/5 text-[var(--heading-font-color)] hover:bg-black/10"
              }`}
            >
              {tag}
            </Link>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center border border-black/10 bg-[var(--bg-light)]">
          <p className="mb-4">No articles found for &ldquo;{activeTag}&rdquo;.</p>
          <Link href="/blog" className="btn-main">
            View All Articles
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gap-y-12">
          {filtered.map((post) => (
            <BlogCard key={post.slug} post={post} imageReveal="scaleIn" />
          ))}
        </div>
      )}
    </div>
  );
}
