import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { serializeBlogPost, type RawBlogLean } from "@/lib/blogsRepo";
import { connectDB } from "@/lib/db";
import { submitUrlsToIndexNow } from "@/lib/indexNow";
import { ensureSeeded } from "@/lib/seed";
import { slugifyProjectTitle } from "@/lib/slug";
import { BlogPostModel } from "@/models/BlogPost";

function computeReadTime(intro: string, principles: Array<{ title: string; body: string }>, conclusion: string): string {
  const words = [
    intro,
    conclusion,
    ...principles.map((p) => `${p.title} ${p.body}`),
  ]
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const scope = searchParams.get("scope");

    await connectDB();
    await ensureSeeded();

    if (scope === "admin") {
      const session = await getServerSession();
      if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      const docs = (await BlogPostModel.find({})
        .sort({ isoDate: -1, createdAt: -1 })
        .lean()) as unknown as RawBlogLean[];
      return NextResponse.json({ blogs: docs.map(serializeBlogPost) });
    }

    const docs = (await BlogPostModel.find({ published: true })
      .sort({ isoDate: -1, createdAt: -1 })
      .lean()) as unknown as RawBlogLean[];
    return NextResponse.json({ blogs: docs.map(serializeBlogPost) });
  } catch (err) {
    console.error("[GET /api/blogs]", err);
    return NextResponse.json(
      { error: "Failed to load blogs from MongoDB." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as Record<string, unknown>;
    const title = String(body.title ?? "").trim();
    const rawSlug = String(body.slug ?? title);
    const slug = slugifyProjectTitle(rawSlug);

    if (!title || !slug) {
      return NextResponse.json(
        { error: "Blog title and valid URL slug are required." },
        { status: 400 }
      );
    }

    await connectDB();
    await ensureSeeded();

    const existing = await BlogPostModel.findOne({ slug }).lean();
    if (existing) {
      return NextResponse.json(
        { error: `Slug "/blog/${slug}" already exists.` },
        { status: 409 }
      );
    }

    const isoDate =
      String(body.isoDate || "").trim() || new Date().toISOString().slice(0, 10);
    const displayDate =
      String(body.date || "").trim() ||
      new Date(isoDate).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

    const principles = Array.isArray(body.principles)
      ? body.principles
          .map((p) => ({
            title: String((p as { title?: unknown }).title ?? "").trim(),
            body: String((p as { body?: unknown }).body ?? "").trim(),
          }))
          .filter((p) => p.title && p.body)
      : [];

    const faqs = Array.isArray(body.faqs)
      ? body.faqs
          .map((f) => ({
            question: String((f as { question?: unknown }).question ?? "").trim(),
            answer: String((f as { answer?: unknown }).answer ?? "").trim(),
          }))
          .filter((f) => f.question && f.answer)
      : [];

    const intro = String(body.intro ?? "").trim();
    const conclusion = String(body.conclusion ?? "").trim();
    const readTime =
      String(body.readTime || "").trim() ||
      computeReadTime(intro, principles, conclusion);

    const created = await BlogPostModel.create({
      slug,
      title,
      excerpt: String(body.excerpt || intro.slice(0, 160)).trim(),
      image: String(body.image || "/images/blog/1.webp"),
      imageAlt: String(body.imageAlt || title).trim(),
      ogImage: String(body.ogImage || body.image || "/images/blog/1.webp"),
      author: String(body.author || "Intrio Editorial").trim(),
      avatar: String(body.avatar || "/images/testimonial/1.webp"),
      date: displayDate,
      isoDate,
      readTime,
      tags: Array.isArray(body.tags) ? body.tags.map(String) : [],
      intro,
      principles,
      faqs,
      conclusion,
      published: body.published !== false,
      focusKeyword: String(body.focusKeyword ?? "").trim(),
      metaTitle: String(body.metaTitle || `${title} | Intrio Blog`).trim(),
      metaDescription: String(
        body.metaDescription || body.excerpt || intro.slice(0, 155)
      ).trim(),
      canonicalUrl: String(body.canonicalUrl ?? "").trim(),
      noIndex: Boolean(body.noIndex),
    });

    revalidateTag("blogs", { expire: 0 });
    revalidateTag(`blog-${slug}`, { expire: 0 });
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${slug}`);
    revalidatePath("/sitemap.xml");

    const serialized = serializeBlogPost(created.toObject() as RawBlogLean);
    const indexNow =
      serialized.published && !serialized.noIndex
        ? await submitUrlsToIndexNow([
            "/",
            "/blog",
            `/blog/${slug}`,
            "/sitemap.xml",
          ])
        : null;

    return NextResponse.json(
      { blog: serialized, indexNow },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/blogs]", err);
    return NextResponse.json(
      { error: "Failed to create blog article." },
      { status: 500 }
    );
  }
}
