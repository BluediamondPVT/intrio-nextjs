import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { PageBanner } from "@/components/common/PageBanner";
import { getPublishedBlogsCached } from "@/lib/blogsRepo";

export const metadata: Metadata = {
  title: "Interior Design Blog & Insights",
  description:
    "Explore expert interior design guides on layout planning, lighting, color palettes, materials, and space optimization by Intrio.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPublishedBlogsCached();

  return (
    <main>
      <PageBanner
        title="Blog"
        crumb="Blog"
        description="We create inspiring interiors that combine comfort, functionality, and timeless design. Every space is thoughtfully tailored to reflect your lifestyle and needs."
      />

      <section className="intrio-section">
        <div className="container-intrio">
          <Suspense fallback={<div className="py-12">Loading articles...</div>}>
            <BlogGrid posts={posts} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
