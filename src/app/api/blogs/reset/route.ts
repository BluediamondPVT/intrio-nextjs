import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { blogPosts } from "@/data/blog";
import { getServerSession } from "@/lib/auth";
import { serializeBlogPost, type RawBlogLean } from "@/lib/blogsRepo";
import { connectDB } from "@/lib/db";
import { BlogPostModel } from "@/models/BlogPost";

export async function POST() {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    await BlogPostModel.deleteMany({});

    const docs = blogPosts.map((post) => {
      const { id: _id, updatedAt: _updatedAt, ...rest } = post;
      void _id;
      void _updatedAt;
      return rest;
    });

    const inserted = (await BlogPostModel.insertMany(docs)) as unknown as RawBlogLean[];

    revalidateTag("blogs", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath("/sitemap.xml");
    for (const p of blogPosts) {
      revalidateTag(`blog-${p.slug}`, { expire: 0 });
      revalidatePath(`/blog/${p.slug}`);
    }

    return NextResponse.json({
      blogs: inserted.map(serializeBlogPost),
    });
  } catch (err) {
    console.error("[POST /api/blogs/reset]", err);
    return NextResponse.json(
      { error: "Failed to reset demo blog articles." },
      { status: 500 }
    );
  }
}
