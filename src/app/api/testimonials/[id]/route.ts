import mongoose from "mongoose";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import {
  serializeTestimonial,
  type RawTestimonialLean,
} from "@/lib/testimonialsRepo";
import { TestimonialModel } from "@/models/Testimonial";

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
      return NextResponse.json(
        { error: "Invalid testimonial ID." },
        { status: 400 }
      );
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

    const updates: Record<string, unknown> = {};
    if (typeof body.quote === "string") updates.quote = body.quote.trim();
    if (typeof body.author === "string") updates.author = body.author.trim();
    if (typeof body.rating === "number") {
      updates.rating = Math.min(5, Math.max(1, Math.round(body.rating)));
    }
    if (body.source === "google" || body.source === "studio") {
      updates.source = body.source;
    }
    if (typeof body.city === "string") updates.city = body.city.trim();
    if (typeof body.googleReviewUrl === "string") {
      updates.googleReviewUrl = body.googleReviewUrl.trim();
    }
    if (typeof body.published === "boolean") updates.published = body.published;
    if (typeof body.order === "number") updates.order = body.order;

    await connectDB();
    const updated = (await TestimonialModel.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true }
    ).lean()) as unknown as RawTestimonialLean | null;

    if (!updated) {
      return NextResponse.json(
        { error: "Testimonial not found." },
        { status: 404 }
      );
    }

    revalidateTag("testimonials", { expire: 0 });
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/locations/thane");
    revalidatePath("/locations/bhiwandi");

    return NextResponse.json({ testimonial: serializeTestimonial(updated) });
  } catch (err) {
    console.error("[PATCH /api/testimonials/[id]]", err);
    return NextResponse.json(
      { error: "Failed to update testimonial." },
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
      return NextResponse.json(
        { error: "Invalid testimonial ID." },
        { status: 400 }
      );
    }

    await connectDB();
    const deleted = await TestimonialModel.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json(
        { error: "Testimonial not found." },
        { status: 404 }
      );
    }

    revalidateTag("testimonials", { expire: 0 });
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/locations/thane");
    revalidatePath("/locations/bhiwandi");

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[DELETE /api/testimonials/[id]]", err);
    return NextResponse.json(
      { error: "Failed to delete testimonial." },
      { status: 500 }
    );
  }
}
