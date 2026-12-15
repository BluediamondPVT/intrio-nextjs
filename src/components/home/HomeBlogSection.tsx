import { BlogCard } from "@/components/common/BlogCard";
import { Reveal } from "@/components/ui/Reveal";
import { blogPosts, type BlogPost } from "@/data/blog";

interface HomeBlogSectionProps {
  posts?: BlogPost[];
}

export function HomeBlogSection({ posts }: HomeBlogSectionProps) {
  const latestThree = (posts && posts.length > 0 ? posts : blogPosts).slice(0, 3);

  return (
    <section className="bg-color-op-1 intrio-section">
      <div className="container-intrio">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-center justify-between">
          <div className="lg:col-span-5">
            <Reveal variant="fadeIn" delay={0.2}>
              <div className="subtitle">Latest Blog</div>
              <h2>Insights From Our Design Studio</h2>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="mb-0">
              Discover the latest trends, ideas, and inspiration in interior design, along with
              expert tips and insights to help you create stylish, functional spaces that reflect
              your lifestyle.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gap-y-12">
          {latestThree.map((post) => (
            <BlogCard key={post.slug} post={post} imageReveal="zoomIn" />
          ))}
        </div>
      </div>
    </section>
  );
}
