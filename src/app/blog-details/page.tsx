import Link from "next/link";
import { BlogComments } from "@/components/blog/BlogComments";
import { PageBanner } from "@/components/common/PageBanner";
import { popularTags, relatedPosts } from "@/data/blog";

const principles = [
  {
    title: "Prioritize Flow & Movement",
    body: "A well-designed layout ensures that movement through the space is natural and unobstructed. Focus on clear pathways, positioning furniture to avoid bottlenecks, and ensuring that frequently used areas are easily accessible.",
  },
  {
    title: "Zone Your Space",
    body: "Divide areas into functional zones, such as cooking, working, relaxing, or socializing. This makes the space intuitive to use and ensures each zone serves its intended purpose without overlap or confusion.",
  },
  {
    title: "Scale & Proportion",
    body: "Choose furniture that complements the size of the room. Oversized pieces in small spaces can feel cramped, while small items in large rooms may feel lost. Maintaining balance between the furniture and the room’s dimensions is key.",
  },
  {
    title: "Flexible & Multi-Use Elements",
    body: "Incorporate furniture or features that can serve multiple purposes. Foldable tables, modular seating, or convertible storage help you adapt the space to different needs, maximizing functionality.",
  },
  {
    title: "Natural Light & Visibility",
    body: "Smart layouts emphasize natural light by keeping windows unobstructed and using mirrors to reflect light deeper into the room. Proper lighting enhances comfort and makes the space feel larger and more inviting.",
  },
  {
    title: "Storage & Decluttering",
    body: "Integrate storage solutions that keep the space organized and clutter-free. Built-in shelves, hidden compartments, and thoughtful storage placement prevent the room from feeling crowded and help maintain a clean, serene environment.",
  },
];

export default function BlogDetailsPage() {
  return (
    <main>
      <PageBanner
        title="Smart layout planning for better space and comfort"
        crumb="Smart layout planning for better space and comfort"
        isArticleTitle
      />

      <section className="intrio-section">
        <div className="container-intrio">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Main Content */}
            <div className="lg:col-span-8">
              <div className="blog-read">
                <p>
                  Smart layout planning is the foundation for creating spaces that are both
                  comfortable and highly functional. Whether designing a home or an office,
                  effective planning maximizes flow, minimizes clutter, and enhances overall
                  quality of life. Here are key principles for smart layout design that will
                  transform your space into a haven of comfort and efficiency:
                </p>

                <img
                  src="/images/blog/1.webp"
                  alt="Smart layout planning"
                  className="w-full h-auto mb-6 block"
                />

                <ol className="m-0 p-0 list-none space-y-4 mb-6">
                  {principles.map((item, idx) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <span className="font-bold text-[#333333] text-[22px] leading-[1.35] shrink-0">
                        {idx + 1}.
                      </span>
                      <div>
                        <h4 className="!normal-case !tracking-normal text-[#333333] text-[24px] mb-2">
                          {item.title}
                        </h4>
                        <p className="font-normal mb-0">{item.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <p>
                  Ultimately, smart layout planning combines aesthetics with practicality. By
                  thoughtfully arranging elements and considering how the space will be used
                  daily, you can achieve a harmonious environment that enhances both comfort and
                  functionality. Investing time in layout planning ensures that your space evolves
                  with your needs and remains enjoyable for years to come.
                </p>
              </div>

              <div className="h-[30px]" />
              <BlogComments />
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-10">
              {/* Related Posts */}
              <div>
                <h3 className="mb-6">Related Posts</h3>
                <div className="space-y-5">
                  {relatedPosts.map((item) => (
                    <div key={item.title} className="grid grid-cols-12 gap-4 items-start">
                      <div className="col-span-4">
                        <Link href="/blog-details" className="block overflow-hidden rounded-md">
                          <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="w-full h-auto block rounded-md"
                          />
                        </Link>
                      </div>
                      <div className="col-span-8">
                        <Link
                          href="/blog-details"
                          className="block no-underline hover:text-[var(--primary-color)] transition-colors"
                        >
                          <h4 className="mb-1 text-[18px] leading-[1.35]">{item.title}</h4>
                        </Link>
                        <span className="text-[14px]">{item.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Popular Tags */}
              <div>
                <h3 className="mb-4">Popular Tags</h3>
                <ul className="m-0 p-0 list-none flex flex-wrap gap-2">
                  {popularTags.map((tag) => (
                    <li key={tag}>
                      <Link
                        href="/blog"
                        className="inline-block bg-[var(--primary-color)] text-white text-[12px] px-[10px] py-[6px] no-underline hover:opacity-90 transition-opacity"
                      >
                        {tag}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
