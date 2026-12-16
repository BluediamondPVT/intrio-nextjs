import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { PageBanner } from "@/components/common/PageBanner";
import { getPublishedBlogsCached } from "@/lib/blogsRepo";

export const metadata: Metadata = {
  title: "Thane & Bhiwandi Interior Design Blog & Cost Guides",
  description:
    "Practical guides on 2 BHK & 3 BHK interior design cost, waterproof SPC vs wooden flooring, stretch ceilings, epoxy 3D floors & modular kitchens by Eagle Interior Wala.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPublishedBlogsCached();

  return (
    <main>
      <PageBanner
        title="Blog"
        crumb="Blog"
        description="Honest pricing guides, monsoon-proof material comparisons, and space planning insights crafted by Eagle Interior Wala for Thane & Bhiwandi homes."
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
