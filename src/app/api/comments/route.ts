import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { BlogCommentModel } from "@/models/BlogComment";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug")?.trim().toLowerCase();
    if (!slug) {
      return NextResponse.json({ comments: [] });
    }

    await connectDB();
    await ensureSeeded();

    const docs = (await BlogCommentModel.find({ blogSlug: slug })
      .sort({ createdAt: 1 })
      .lean()) as Array<{
      _id: unknown;
      blogSlug: string;
      name: string;
      avatar?: string;
      text: string;
      createdAt?: Date;
    }>;

    const comments = docs.map((d) => ({
      id: String(d._id),
      blogSlug: d.blogSlug,
      name: d.name,
      avatar: d.avatar || "/images/testimonial/4.webp",
      text: d.text,
      date: d.createdAt
        ? new Date(d.createdAt).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
        : "Recently",
    }));

    return NextResponse.json({ comments });
  } catch (err) {
    console.error("[GET /api/comments]", err);
    return NextResponse.json({ comments: [] });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      blogSlug?: string;
      name?: string;
      email?: string;
      text?: string;
    };

    const blogSlug = body.blogSlug?.trim().toLowerCase() ?? "";
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim().toLowerCase() ?? "";
    const text = body.text?.trim() ?? "";

    if (!blogSlug || !name || !email || !text) {
      return NextResponse.json(
        { error: "Name, email, and comment message are required." },
        { status: 400 }
      );
    }

    await connectDB();
    const created = await BlogCommentModel.create({
      blogSlug,
      name,
      email,
      avatar: "/images/testimonial/4.webp",
      text,
    });

    return NextResponse.json(
      {
        comment: {
          id: String(created._id),
          blogSlug: created.blogSlug,
          name: created.name,
          avatar: created.avatar,
          text: created.text,
          date: "Just now",
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/comments]", err);
    return NextResponse.json(
      { error: "Unable to post comment right now." },
      { status: 500 }
    );
  }
}
