import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BlogComments } from "@/components/blog/BlogComments";
import { PageBanner } from "@/components/common/PageBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import {
  getAllBlogSlugsCached,
  getBlogBySlugCached,
  getPublishedBlogsCached,
} from "@/lib/blogsRepo";

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugsCached();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlugCached(slug);
  if (!post || !post.published) {
    return { title: "Article Not Found" };
  }

  const canonical = post.canonicalUrl || `/blog/${post.slug}`;
  const ogImg = post.ogImage || post.image;
  const keywords = [post.focusKeyword, ...post.tags].filter(Boolean);

  return {
    title: post.metaTitle || `${post.title} | Intrio Blog`,
    description: post.metaDescription || post.excerpt || post.intro,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: { canonical },
    robots: post.noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      type: "article",
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      publishedTime: post.isoDate,
      authors: [post.author],
      images: [ogImg],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      images: [ogImg],
    },
  };
}

async function BlogSlugContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPublished] = await Promise.all([
    getBlogBySlugCached(slug),
    getPublishedBlogsCached(),
  ]);

  if (!post || !post.published) {
    notFound();
  }

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/$/, "");
  const related = allPublished.filter((p) => p.slug !== post.slug).slice(0, 3);
  const tagSet = new Set<string>();
  allPublished.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
  const allTags = Array.from(tagSet);

  const faqItems = post.faqs.map((f, idx) => ({
    id: `blog-faq-${idx}`,
    question: f.question,
    answer: f.answer,
  }));

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.metaDescription || post.excerpt,
          keywords: [post.focusKeyword, ...post.tags].filter(Boolean).join(", "),
          image: post.image.startsWith("http")
            ? post.image
            : `${siteUrl}${post.image}`,
          datePublished: post.isoDate,
          dateModified: post.updatedAt,
          author: {
            "@type": "Person",
            name: post.author,
          },
          publisher: {
            "@type": "Organization",
            name: "Intrio",
            url: siteUrl,
          },
          mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
            {
              "@type": "ListItem",
              position: 3,
              name: post.title,
              item: `${siteUrl}/blog/${post.slug}`,
            },
          ],
        }}
      />
      {post.faqs.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: post.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }}
        />
      )}

      <PageBanner title={post.title} crumb={post.title} isArticleTitle />

      <section className="intrio-section">
        <div className="container-intrio">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Main Content */}
            <article className="lg:col-span-8">
              <div className="blog-read">
                <div className="flex flex-wrap items-center gap-4 text-[14px] mb-6 pb-4 border-b border-black/10">
                  <div className="flex items-center gap-2">
                    <Image
                      src={post.avatar}
                      alt={post.author}
                      width={24}
                      height={24}
                      className="w-[24px] h-[24px] rounded-full object-cover"
                    />
                    <span className="font-medium text-[var(--heading-font-color)]">
                      {post.author}
                    </span>
                  </div>
                  <span>•</span>
                  <time dateTime={post.isoDate}>{post.date}</time>
                  {post.readTime && (
                    <>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </>
                  )}
                </div>

                {post.intro && <p>{post.intro}</p>}

                <Image
                  src={post.image}
                  alt={post.imageAlt || post.title}
                  width={1000}
                  height={660}
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="w-full h-auto mb-6 block"
                />

                {post.principles.length > 0 && (
                  <ol className="m-0 p-0 list-none space-y-4 mb-6">
                    {post.principles.map((item, idx) => (
                      <li key={`${item.title}-${idx}`} className="flex items-start gap-3">
                        <span className="font-bold text-[#333333] text-[22px] leading-[1.35] shrink-0">
                          {idx + 1}.
                        </span>
                        <div>
                          <h2 className="!normal-case !tracking-normal text-[#333333] text-[24px] mb-2">
                            {item.title}
                          </h2>
                          <p className="font-normal mb-0">{item.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}

                {post.conclusion && <p>{post.conclusion}</p>}

                {/* Contextual SEO Internal Links */}
                <div className="my-8 p-6 bg-[var(--bg-light)] border border-black/10 border-l-4 border-l-[var(--primary-color)]">
                  <div className="text-[11px] uppercase tracking-[1.6px] font-semibold text-[var(--primary-color)] mb-1.5">
                    Plan Your Own Space
                  </div>
                  <h3 className="text-[20px] mb-2">
                    Calculate Your Turnkey Interior Investment
                  </h3>
                  <p className="text-[14px] opacity-85 mb-4">
                    Compare Essential, Signature Luxury, and Bespoke Atelier budgets or explore local services across{" "}
                    <Link
                      href="/locations/thane"
                      className="text-[var(--primary-color)] font-semibold underline"
                    >
                      Thane
                    </Link>
                    ,{" "}
                    <Link
                      href="/locations/bhiwandi"
                      className="text-[var(--primary-color)] font-semibold underline"
                    >
                      Bhiwandi
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/locations/mumbai"
                      className="text-[var(--primary-color)] font-semibold underline"
                    >
                      Mumbai
                    </Link>
                    .
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/cost-calculator"
                      className="px-4 py-2 bg-[var(--bg-dark-1)] text-white text-[12px] uppercase tracking-wider font-semibold no-underline hover:bg-[var(--primary-color)] transition-colors"
                    >
                      Open Cost Calculator →
                    </Link>
                    <Link
                      href="/brochure"
                      className="px-4 py-2 bg-white border border-black/15 text-[var(--heading-font-color)] text-[12px] uppercase tracking-wider font-semibold no-underline hover:border-[var(--primary-color)] transition-colors"
                    >
                      Download 2026 Lookbook
                    </Link>
                  </div>
                </div>

                {faqItems.length > 0 && (
                  <div className="mt-10 pt-8 border-t border-black/10">
                    <div className="subtitle mb-2">Common Questions</div>
                    <h2 className="text-[28px] mb-6">Frequently Asked Questions</h2>
                    <Accordion items={faqItems} variant="s1" />
                  </div>
                )}
              </div>

              <div className="h-[30px]" />
              <BlogComments blogSlug={post.slug} />
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-10">
              {/* Related Posts */}
              {related.length > 0 && (
                <div>
                  <h3 className="mb-6">Related Posts</h3>
                  <div className="space-y-5">
                    {related.map((item) => (
                      <div key={item.slug} className="grid grid-cols-12 gap-4 items-start">
                        <div className="col-span-4">
                          <Link
                            href={`/blog/${item.slug}`}
                            className="block overflow-hidden rounded-md"
                          >
                            <Image
                              src={item.image}
                              alt={item.imageAlt || item.title}
                              width={300}
                              height={225}
                              className="w-full h-auto block rounded-md object-cover aspect-[4/3]"
                            />
                          </Link>
                        </div>
                        <div className="col-span-8">
                          <Link
                            href={`/blog/${item.slug}`}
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
              )}

              {/* Popular Tags */}
              {allTags.length > 0 && (
                <div>
                  <h3 className="mb-4">Popular Tags</h3>
                  <ul className="m-0 p-0 list-none flex flex-wrap gap-2">
                    {allTags.map((tag) => (
                      <li key={tag}>
                        <Link
                          href={`/blog?tag=${encodeURIComponent(tag)}`}
                          className="inline-block bg-[var(--primary-color)] text-white text-[12px] px-[10px] py-[6px] no-underline hover:opacity-90 transition-opacity"
                        >
                          {tag}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function BlogPostSlugPage(props: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--bg-default)]" />}>
      <BlogSlugContent params={props.params} />
    </Suspense>
  );
}
