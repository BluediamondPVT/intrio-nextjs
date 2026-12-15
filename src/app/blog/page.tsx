import { BlogCard } from "@/components/common/BlogCard";
import { PageBanner } from "@/components/common/PageBanner";
import { blogPosts } from "@/data/blog";

export default function BlogPage() {
  return (
    <main>
      <PageBanner
        title="Blog"
        crumb="Blog"
        description="We create inspiring interiors that combine comfort, functionality, and timeless design. Every space is thoughtfully tailored to reflect your lifestyle and needs."
      />

      <section className="intrio-section">
        <div className="container-intrio">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gap-y-12">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} imageReveal="scaleIn" />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
