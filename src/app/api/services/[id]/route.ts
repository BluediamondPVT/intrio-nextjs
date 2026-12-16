import mongoose from "mongoose";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { submitUrlsToIndexNow } from "@/lib/indexNow";
import { serializeService, type RawServiceLean } from "@/lib/servicesRepo";
import { slugifyProjectTitle } from "@/lib/slug";
import { ServiceModel } from "@/models/Service";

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
        { error: "Invalid service ID." },
        { status: 400 }
      );
    }

    await connectDB();
    const current = (await ServiceModel.findById(
      id
    ).lean()) as RawServiceLean | null;
    if (!current) {
      return NextResponse.json({ error: "Service not found." }, { status: 404 });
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
        const conflict = await ServiceModel.findOne({
          slug: nextSlug,
          _id: { $ne: id },
        }).lean();
        if (conflict) {
          return NextResponse.json(
            { error: `Slug "/services/${nextSlug}" already exists.` },
            { status: 409 }
          );
        }
      }
      updates.slug = nextSlug;
    }

    const stringFields = [
      "image",
      "landscapeImage",
      "shortDesc",
      "bannerDesc",
      "whatWeDoHeading",
      "whatWeDoBody",
      "showcaseImage",
      "metaTitle",
      "metaDescription",
    ] as const;

    for (const field of stringFields) {
      if (typeof body[field] === "string") {
        updates[field] = body[field];
      }
    }

    if (Array.isArray(body.highlights)) {
      updates.highlights = body.highlights.map(String);
    }
    if (Array.isArray(body.whyChooseUs)) {
      updates.whyChooseUs = body.whyChooseUs.map(String);
    }
    if (Array.isArray(body.solutions)) {
      updates.solutions = body.solutions;
    }
    if (typeof body.published === "boolean") {
      updates.published = body.published;
    }
    if (typeof body.order === "number") {
      updates.order = body.order;
    }

    const updated = (await ServiceModel.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true }
    ).lean()) as unknown as RawServiceLean | null;

    if (!updated) {
      return NextResponse.json({ error: "Service not found." }, { status: 404 });
    }

    revalidateTag("services", { expire: 0 });
    revalidateTag(`service-${current.slug}`, { expire: 0 });
    revalidateTag(`service-${updated.slug}`, { expire: 0 });
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath(`/services/${current.slug}`);
    revalidatePath(`/services/${updated.slug}`);
    revalidatePath("/sitemap.xml");

    const serialized = serializeService(updated);
    const indexNow = serialized.published
      ? await submitUrlsToIndexNow([
          "/",
          "/services",
          `/services/${updated.slug}`,
          "/sitemap.xml",
        ])
      : null;

    return NextResponse.json({ service: serialized, indexNow });
  } catch (err) {
    console.error("[PATCH /api/services/[id]]", err);
    return NextResponse.json(
      { error: "Failed to update service." },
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
        { error: "Invalid service ID." },
        { status: 400 }
      );
    }

    await connectDB();
    const deleted = (await ServiceModel.findByIdAndDelete(
      id
    ).lean()) as RawServiceLean | null;
    if (!deleted) {
      return NextResponse.json({ error: "Service not found." }, { status: 404 });
    }

    revalidateTag("services", { expire: 0 });
    revalidateTag(`service-${deleted.slug}`, { expire: 0 });
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath(`/services/${deleted.slug}`);
    revalidatePath("/sitemap.xml");
    void submitUrlsToIndexNow([
      "/",
      "/services",
      `/services/${deleted.slug}`,
      "/sitemap.xml",
    ]);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[DELETE /api/services/[id]]", err);
    return NextResponse.json(
      { error: "Failed to delete service." },
      { status: 500 }
    );
  }
}
