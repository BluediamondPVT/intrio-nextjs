import mongoose from "mongoose";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { submitUrlsToIndexNow } from "@/lib/indexNow";
import { serializeProject, type RawProjectLean } from "@/lib/projectsRepo";
import { slugifyProjectTitle } from "@/lib/slug";
import { ProjectModel } from "@/models/Project";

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
      return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
    }

    await connectDB();
    const current = (await ProjectModel.findById(id).lean()) as RawProjectLean | null;
    if (!current) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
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
        const conflict = await ProjectModel.findOne({
          slug: nextSlug,
          _id: { $ne: id },
        }).lean();
        if (conflict) {
          return NextResponse.json(
            { error: `Slug "/projects/${nextSlug}" already exists.` },
            { status: 409 }
          );
        }
      }
      updates.slug = nextSlug;
    }

    const stringFields = [
      "image",
      "heroImage",
      "showcaseImage",
      "beforeImage",
      "introText",
      "headline",
      "description",
      "location",
      "year",
      "client",
      "budget",
      "serviceType",
      "metaTitle",
      "metaDescription",
    ] as const;

    for (const field of stringFields) {
      if (typeof body[field] === "string") {
        updates[field] = body[field];
      }
    }

    if (Array.isArray(body.tags)) {
      updates.tags = body.tags.map(String);
    }
    if (Array.isArray(body.gallery)) {
      updates.gallery = body.gallery.map(String);
    }
    if (typeof body.published === "boolean") {
      updates.published = body.published;
    }

    const updated = (await ProjectModel.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true }
    ).lean()) as unknown as RawProjectLean | null;

    if (!updated) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    revalidateTag("projects", { expire: 0 });
    revalidateTag(`project-${current.slug}`, { expire: 0 });
    revalidateTag(`project-${updated.slug}`, { expire: 0 });
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${current.slug}`);
    revalidatePath(`/projects/${updated.slug}`);
    revalidatePath("/sitemap.xml");

    const serialized = serializeProject(updated);
    const indexNow = serialized.published
      ? await submitUrlsToIndexNow([
          "/",
          "/projects",
          `/projects/${updated.slug}`,
          "/sitemap.xml",
        ])
      : null;

    return NextResponse.json({ project: serialized, indexNow });
  } catch (err) {
    console.error("[PATCH /api/projects/[id]]", err);
    return NextResponse.json(
      { error: "Failed to update project." },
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
      return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
    }

    await connectDB();
    const deleted = (await ProjectModel.findByIdAndDelete(
      id
    ).lean()) as unknown as RawProjectLean | null;

    if (!deleted) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    revalidateTag("projects", { expire: 0 });
    revalidateTag(`project-${deleted.slug}`, { expire: 0 });
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${deleted.slug}`);
    revalidatePath("/sitemap.xml");
    void submitUrlsToIndexNow([
      "/",
      "/projects",
      `/projects/${deleted.slug}`,
      "/sitemap.xml",
    ]);

    return NextResponse.json({ deleted: true, id });
  } catch (err) {
    console.error("[DELETE /api/projects/[id]]", err);
    return NextResponse.json(
      { error: "Failed to delete project." },
      { status: 500 }
    );
  }
}
