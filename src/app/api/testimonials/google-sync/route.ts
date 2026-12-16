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

interface GooglePlaceReview {
  author_name?: string;
  rating?: number;
  text?: string;
  author_url?: string;
}

interface GooglePlaceDetailsResponse {
  status?: string;
  error_message?: string;
  result?: {
    name?: string;
    url?: string;
    rating?: number;
    user_ratings_total?: number;
    reviews?: GooglePlaceReview[];
  };
}

export async function POST() {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const apiKey = (process.env.GOOGLE_PLACES_API_KEY || "").trim();
    const placeId = (process.env.GOOGLE_PLACE_ID || "").trim();

    if (!apiKey || !placeId) {
      return NextResponse.json(
        {
          error:
            "Set GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID in .env.local to auto-sync reviews from Google Business Profile. Meanwhile, you can add Google reviews manually using the '+ Add Testimonial' form!",
        },
        { status: 400 }
      );
    }

    const endpoint = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(
      placeId
    )}&fields=name,url,rating,user_ratings_total,reviews&reviews_sort=newest&key=${encodeURIComponent(
      apiKey
    )}`;

    const res = await fetch(endpoint, { cache: "no-store" });
    const data = (await res.json()) as GooglePlaceDetailsResponse;

    if (!res.ok || (data.status && data.status !== "OK")) {
      return NextResponse.json(
        {
          error:
            data.error_message ||
            `Google Places API returned status: ${data.status || res.status}`,
        },
        { status: 502 }
      );
    }

    const reviews = data.result?.reviews ?? [];
    if (reviews.length === 0) {
      return NextResponse.json({
        imported: 0,
        testimonials: [],
        message: "No text reviews were returned by Google Places API.",
      });
    }

    await connectDB();
    await ensureSeeded();

    const importedItems: ReturnType<typeof serializeTestimonial>[] = [];
    let skipped = 0;

    for (const r of reviews) {
      const quote = (r.text || "").trim();
      const author = (r.author_name || "").trim();
      if (!quote || !author) continue;

      const existing = await TestimonialModel.findOne({
        author,
        quote,
      }).lean();

      if (existing) {
        skipped += 1;
        continue;
      }

      const created = await TestimonialModel.create({
        quote,
        author,
        rating:
          typeof r.rating === "number"
            ? Math.min(5, Math.max(1, Math.round(r.rating)))
            : 5,
        source: "google",
        city: "",
        googleReviewUrl: r.author_url || data.result?.url || "",
        published: true,
        order: 0,
      });

      importedItems.push(
        serializeTestimonial(created.toObject() as unknown as RawTestimonialLean)
      );
    }

    if (importedItems.length > 0) {
      revalidateTag("testimonials", { expire: 0 });
      revalidatePath("/", "layout");
      revalidatePath("/");
      revalidatePath("/about");
      revalidatePath("/locations/thane");
      revalidatePath("/locations/bhiwandi");
    }

    return NextResponse.json({
      imported: importedItems.length,
      skipped,
      placeName: data.result?.name || "Google Business Profile",
      testimonials: importedItems,
      message: `Synced ${importedItems.length} new Google review(s)${
        skipped > 0 ? ` (${skipped} already present)` : ""
      }.`,
    });
  } catch (err) {
    console.error("[POST /api/testimonials/google-sync]", err);
    return NextResponse.json(
      { error: "Unable to sync Google reviews right now." },
      { status: 500 }
    );
  }
}
