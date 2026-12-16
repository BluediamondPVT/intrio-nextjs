import { cacheTag } from "next/cache";
import { testimonials, type TestimonialItem } from "@/data/testimonials";
import { connectDB } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { TestimonialModel } from "@/models/Testimonial";

export interface RawTestimonialLean {
  _id: unknown;
  quote: string;
  author: string;
  rating?: number;
  source?: "studio" | "google";
  city?: string;
  googleReviewUrl?: string;
  published?: boolean;
  order?: number;
}

export function serializeTestimonial(doc: RawTestimonialLean): TestimonialItem {
  return {
    id: String(doc._id),
    quote: doc.quote || "",
    author: doc.author || "",
    rating: typeof doc.rating === "number" ? doc.rating : 5,
    source: doc.source === "google" ? "google" : "studio",
    city: doc.city || "",
    googleReviewUrl: doc.googleReviewUrl || "",
    published: doc.published !== false,
    order: typeof doc.order === "number" ? doc.order : 0,
  };
}

export async function getPublishedTestimonialsCached(): Promise<
  TestimonialItem[]
> {
  "use cache";
  cacheTag("testimonials");

  try {
    await connectDB();
    await ensureSeeded();
    const docs = (await TestimonialModel.find({ published: true })
      .sort({ order: 1, createdAt: -1 })
      .lean()) as unknown as RawTestimonialLean[];

    return docs.length > 0 ? docs.map(serializeTestimonial) : testimonials;
  } catch (err) {
    console.error("[testimonialsRepo] Falling back to static testimonials:", err);
    return testimonials;
  }
}
