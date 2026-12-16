import mongoose from "mongoose";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { serializeBlogPost, type RawBlogLean } from "@/lib/blogsRepo";
import { connectDB } from "@/lib/db";
import { submitUrlsToIndexNow } from "@/lib/indexNow";
import { slugifyProjectTitle } from "@/lib/slug";
import { BlogPostModel } from "@/models/BlogPost";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid blog ID." }, { status: 400 });
    }

    await connectDB();
    const current = (await BlogPostModel.findById(id).lean()) as RawBlogLean | null;
    if (!current) {
      return NextResponse.json({ error: "Blog article not found." }, { status: 404 });
    }

    const body = (await request.json()) as Record<string, unknown>;
    const updates: Record<string, unknown> = {};

    if (typeof body.title === "string") updates.title = body.title.trim();
    if (typeof body.slug === "string") {
      const nextSlug = slugifyProjectTitle(body.slug);
      if (!nextSlug) {
        return NextResponse.json({ error: "Invalid slug." }, { status: 400 });
      }
      if (nextSlug !== current.slug) {
        const conflict = await BlogPostModel.findOne({
          slug: nextSlug,
          _id: { $ne: id },
        }).lean();
        if (conflict) {
          return NextResponse.json(
            { error: `Slug "/blog/${nextSlug}" already exists.` },
            { status: 409 }
          );
        }
      }
      updates.slug = nextSlug;
    }

    const stringFields = [
      "excerpt",
      "image",
      "imageAlt",
      "ogImage",
      "author",
      "avatar",
      "date",
      "isoDate",
      "readTime",
      "intro",
      "conclusion",
      "focusKeyword",
      "metaTitle",
      "metaDescription",
      "canonicalUrl",
    ] as const;

    for (const field of stringFields) {
      if (typeof body[field] === "string") {
        updates[field] = body[field];
      }
    }

    if (Array.isArray(body.tags)) {
      updates.tags = body.tags.map(String);
    }
    if (Array.isArray(body.principles)) {
      updates.principles = body.principles
        .map((p) => ({
          title: String((p as { title?: unknown }).title ?? "").trim(),
          body: String((p as { body?: unknown }).body ?? "").trim(),
        }))
        .filter((p) => p.title && p.body);
    }
    if (Array.isArray(body.faqs)) {
      updates.faqs = body.faqs
        .map((f) => ({
          question: String((f as { question?: unknown }).question ?? "").trim(),
          answer: String((f as { answer?: unknown }).answer ?? "").trim(),
        }))
        .filter((f) => f.question && f.answer);
    }
    if (typeof body.published === "boolean") {
      updates.published = body.published;
    }
    if (typeof body.noIndex === "boolean") {
      updates.noIndex = body.noIndex;
    }

    const updated = (await BlogPostModel.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true }
    ).lean()) as unknown as RawBlogLean | null;

    if (!updated) {
      return NextResponse.json({ error: "Blog article not found." }, { status: 404 });
    }

    revalidateTag("blogs", { expire: 0 });
    revalidateTag(`blog-${current.slug}`, { expire: 0 });
    revalidateTag(`blog-${updated.slug}`, { expire: 0 });
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${current.slug}`);
    revalidatePath(`/blog/${updated.slug}`);
    revalidatePath("/sitemap.xml");

    const serialized = serializeBlogPost(updated);
    const indexNow =
      serialized.published && !serialized.noIndex
        ? await submitUrlsToIndexNow([
            "/",
            "/blog",
            `/blog/${updated.slug}`,
            "/sitemap.xml",
          ])
        : null;

    return NextResponse.json({ blog: serialized, indexNow });
  } catch (err) {
    console.error("[PATCH /api/blogs/[id]]", err);
    return NextResponse.json(
      { error: "Failed to update blog article." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid blog ID." }, { status: 400 });
    }

    await connectDB();
    const deleted = (await BlogPostModel.findByIdAndDelete(
      id
    ).lean()) as unknown as RawBlogLean | null;

    if (!deleted) {
      return NextResponse.json({ error: "Blog article not found." }, { status: 404 });
    }

    revalidateTag("blogs", { expire: 0 });
    revalidateTag(`blog-${deleted.slug}`, { expire: 0 });
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${deleted.slug}`);
    revalidatePath("/sitemap.xml");
    void submitUrlsToIndexNow([
      "/",
      "/blog",
      `/blog/${deleted.slug}`,
      "/sitemap.xml",
    ]);

    return NextResponse.json({ deleted: true, id });
  } catch (err) {
    console.error("[DELETE /api/blogs/[id]]", err);
    return NextResponse.json(
      { error: "Failed to delete blog article." },
      { status: 500 }
    );
  }
}
