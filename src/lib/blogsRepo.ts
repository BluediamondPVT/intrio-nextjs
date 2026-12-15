import { cacheTag } from "next/cache";
import {
  blogPosts,
  type BlogFaq,
  type BlogPost,
  type BlogPrinciple,
} from "@/data/blog";
import { connectDB } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { BlogPostModel } from "@/models/BlogPost";

export interface RawBlogLean {
  _id: unknown;
  slug: string;
  title: string;
  excerpt?: string;
  image?: string;
  imageAlt?: string;
  ogImage?: string;
  author?: string;
  avatar?: string;
  date?: string;
  isoDate?: string;
  readTime?: string;
  tags?: string[];
  intro?: string;
  principles?: BlogPrinciple[];
  faqs?: BlogFaq[];
  conclusion?: string;
  published?: boolean;
  focusKeyword?: string;
  metaTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
  updatedAt?: Date | string;
}

export function serializeBlogPost(doc: RawBlogLean): BlogPost {
  const iso = doc.isoDate || new Date().toISOString().slice(0, 10);
  return {
    id: String(doc._id),
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt || doc.intro?.slice(0, 160) || "",
    image: doc.image || "/images/blog/1.webp",
    imageAlt: doc.imageAlt || doc.title,
    ogImage: doc.ogImage || doc.image || "/images/blog/1.webp",
    author: doc.author || "Intrio Editorial",
    avatar: doc.avatar || "/images/testimonial/1.webp",
    date:
      doc.date ||
      new Date(iso).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    isoDate: iso,
    readTime: doc.readTime || "4 min read",
    tags: Array.isArray(doc.tags) ? doc.tags : [],
    intro: doc.intro || "",
    principles: Array.isArray(doc.principles)
      ? doc.principles.map((p) => ({ title: p.title, body: p.body }))
      : [],
    faqs: Array.isArray(doc.faqs)
      ? doc.faqs.map((f) => ({ question: f.question, answer: f.answer }))
      : [],
    conclusion: doc.conclusion || "",
    published: doc.published !== false,
    focusKeyword: doc.focusKeyword || "",
    metaTitle: doc.metaTitle || `${doc.title} | Intrio Blog`,
    metaDescription: doc.metaDescription || doc.excerpt || doc.intro || "",
    canonicalUrl: doc.canonicalUrl || "",
    noIndex: Boolean(doc.noIndex),
    updatedAt:
      doc.updatedAt instanceof Date
        ? doc.updatedAt.toISOString()
        : typeof doc.updatedAt === "string"
        ? doc.updatedAt
        : new Date().toISOString(),
  };
}

export async function getPublishedBlogsCached(): Promise<BlogPost[]> {
  "use cache";
  cacheTag("blogs");

  try {
    await connectDB();
    await ensureSeeded();
    const docs = (await BlogPostModel.find({ published: true })
      .sort({ isoDate: -1, createdAt: -1 })
      .lean()) as unknown as RawBlogLean[];
    return docs.map(serializeBlogPost);
  } catch (err) {
    console.error("[blogsRepo] Falling back to static blogs:", err);
    return blogPosts.filter((p) => p.published);
  }
}

export async function getBlogBySlugCached(
  slug: string
): Promise<BlogPost | null> {
  "use cache";
  cacheTag("blogs", `blog-${slug}`);

  try {
    await connectDB();
    await ensureSeeded();
    const doc = (await BlogPostModel.findOne({
      slug,
    }).lean()) as unknown as RawBlogLean | null;
    return doc ? serializeBlogPost(doc) : null;
  } catch (err) {
    console.error("[blogsRepo] Falling back to static blog by slug:", err);
    return blogPosts.find((p) => p.slug === slug) ?? null;
  }
}

export async function getAllBlogSlugsCached(): Promise<string[]> {
  "use cache";
  cacheTag("blogs");

  try {
    await connectDB();
    await ensureSeeded();
    const docs = (await BlogPostModel.find({}, { slug: 1 }).lean()) as unknown as Array<{
      slug: string;
    }>;
    const slugs = docs.map((d) => d.slug).filter(Boolean);
    return slugs.length > 0 ? slugs : blogPosts.map((p) => p.slug);
  } catch {
    return blogPosts.map((p) => p.slug);
  }
}
