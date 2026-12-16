import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { submitUrlsToIndexNow } from "@/lib/indexNow";
import { serializeProject, type RawProjectLean } from "@/lib/projectsRepo";
import { ensureSeeded } from "@/lib/seed";
import { slugifyProjectTitle } from "@/lib/slug";
import { ProjectModel } from "@/models/Project";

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
      const docs = (await ProjectModel.find({})
        .sort({ createdAt: -1 })
        .lean()) as unknown as RawProjectLean[];
      return NextResponse.json({ projects: docs.map(serializeProject) });
    }

    const docs = (await ProjectModel.find({ published: true })
      .sort({ createdAt: -1 })
      .lean()) as unknown as RawProjectLean[];
    return NextResponse.json({ projects: docs.map(serializeProject) });
  } catch (err) {
    console.error("[GET /api/projects]", err);
    return NextResponse.json(
      { error: "Failed to load projects from MongoDB." },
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
        { error: "Project title and valid slug are required." },
        { status: 400 }
      );
    }

    await connectDB();
    await ensureSeeded();

    const existing = await ProjectModel.findOne({ slug }).lean();
    if (existing) {
      return NextResponse.json(
        { error: `Slug "/projects/${slug}" already exists.` },
        { status: 409 }
      );
    }

    const created = await ProjectModel.create({
      slug,
      title,
      image: String(body.image || "/images/projects-wide/1.webp"),
      heroImage: String(body.heroImage || body.image || "/images/slider/1.webp"),
      showcaseImage: String(
        body.showcaseImage || body.image || "/images/misc/s1.webp"
      ),
      beforeImage: String(body.beforeImage || ""),
      introText: String(body.introText ?? ""),
      headline: String(body.headline || title),
      description: String(body.description ?? ""),
      location: String(body.location || "New York, NY"),
      year: String(body.year || String(new Date().getFullYear())),
      client: String(body.client || "Private Client"),
      budget: String(body.budget || "$50K - $100K"),
      serviceType: String(body.serviceType || "Residential Interior Design"),
      tags: Array.isArray(body.tags) ? body.tags.map(String) : [],
      gallery: Array.isArray(body.gallery) ? body.gallery.map(String) : [],
      published: body.published !== false,
      metaTitle: String(body.metaTitle || `${title} | Intrio — Interior Design`),
      metaDescription: String(body.metaDescription || body.introText || ""),
    });

    revalidateTag("projects", { expire: 0 });
    revalidateTag(`project-${slug}`, { expire: 0 });
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${slug}`);
    revalidatePath("/sitemap.xml");

    const serialized = serializeProject(created.toObject() as RawProjectLean);
    const indexNow = serialized.published
      ? await submitUrlsToIndexNow([
          "/",
          "/projects",
          `/projects/${slug}`,
          "/sitemap.xml",
        ])
      : null;

    return NextResponse.json(
      { project: serialized, indexNow },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/projects]", err);
    return NextResponse.json(
      { error: "Failed to create project." },
      { status: 500 }
    );
  }
}
