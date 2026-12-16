import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import {
  serializeTestimonial,
  type RawTestimonialLean,
} from "@/lib/testimonialsRepo";
import { TestimonialModel } from "@/models/Testimonial";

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
      const docs = (await TestimonialModel.find({})
        .sort({ order: 1, createdAt: -1 })
        .lean()) as unknown as RawTestimonialLean[];
      return NextResponse.json({
        testimonials: docs.map(serializeTestimonial),
      });
    }

    const docs = (await TestimonialModel.find({ published: true })
      .sort({ order: 1, createdAt: -1 })
      .lean()) as unknown as RawTestimonialLean[];
    return NextResponse.json({
      testimonials: docs.map(serializeTestimonial),
    });
  } catch (err) {
    console.error("[GET /api/testimonials]", err);
    return NextResponse.json(
      { error: "Failed to load testimonials from MongoDB." },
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

    const body = (await request.json()) as {
      quote?: string;
      author?: string;
      rating?: number;
      source?: "studio" | "google";
      city?: string;
      googleReviewUrl?: string;
      published?: boolean;
      order?: number;
    };

    const quote = (body.quote ?? "").trim();
    const author = (body.author ?? "").trim();

    if (!quote || !author) {
      return NextResponse.json(
        { error: "Client quote and author name/city are required." },
        { status: 400 }
      );
    }

    await connectDB();
    await ensureSeeded();

    const created = await TestimonialModel.create({
      quote,
      author,
      rating:
        typeof body.rating === "number"
          ? Math.min(5, Math.max(1, Math.round(body.rating)))
          : 5,
      source: body.source === "google" ? "google" : "studio",
      city: (body.city ?? "").trim(),
      googleReviewUrl: (body.googleReviewUrl ?? "").trim(),
      published: body.published !== false,
      order: typeof body.order === "number" ? body.order : 0,
    });

    revalidateTag("testimonials", { expire: 0 });
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/locations/thane");
    revalidatePath("/locations/bhiwandi");

    return NextResponse.json(
      {
        testimonial: serializeTestimonial(
          created.toObject() as unknown as RawTestimonialLean
        ),
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/testimonials]", err);
    return NextResponse.json(
      { error: "Failed to create testimonial." },
      { status: 500 }
    );
  }
}
