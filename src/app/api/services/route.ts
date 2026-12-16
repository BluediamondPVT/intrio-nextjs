import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { submitUrlsToIndexNow } from "@/lib/indexNow";
import { ensureSeeded } from "@/lib/seed";
import { serializeService, type RawServiceLean } from "@/lib/servicesRepo";
import { slugifyProjectTitle } from "@/lib/slug";
import { ServiceModel } from "@/models/Service";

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
      const docs = (await ServiceModel.find({})
        .sort({ order: 1, createdAt: 1 })
        .lean()) as unknown as RawServiceLean[];
      return NextResponse.json({ services: docs.map(serializeService) });
    }

    const docs = (await ServiceModel.find({ published: true })
      .sort({ order: 1, createdAt: 1 })
      .lean()) as unknown as RawServiceLean[];
    return NextResponse.json({ services: docs.map(serializeService) });
  } catch (err) {
    console.error("[GET /api/services]", err);
    return NextResponse.json(
      { error: "Failed to load services from MongoDB." },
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
        { error: "Service title and valid slug are required." },
        { status: 400 }
      );
    }

    await connectDB();
    await ensureSeeded();

    const existing = await ServiceModel.findOne({ slug }).lean();
    if (existing) {
      return NextResponse.json(
        { error: `Slug "/services/${slug}" already exists.` },
        { status: 409 }
      );
    }

    const created = await ServiceModel.create({
      slug,
      title,
      image: String(body.image || "/images/services/1.webp"),
      landscapeImage: String(
        body.landscapeImage || body.image || "/images/services-landscape/1.webp"
      ),
      shortDesc: String(body.shortDesc ?? ""),
      bannerDesc: String(body.bannerDesc || body.shortDesc || ""),
      whatWeDoHeading: String(body.whatWeDoHeading || title),
      whatWeDoBody: String(body.whatWeDoBody || body.shortDesc || ""),
      highlights: Array.isArray(body.highlights)
        ? body.highlights.map(String)
        : [],
      solutions: Array.isArray(body.solutions) ? body.solutions : [],
      whyChooseUs: Array.isArray(body.whyChooseUs)
        ? body.whyChooseUs.map(String)
        : [],
      showcaseImage: String(body.showcaseImage || "/images/misc/l2.webp"),
      metaTitle: String(body.metaTitle || `${title} | Intrio Interior Design`),
      metaDescription: String(body.metaDescription || body.shortDesc || ""),
      published: body.published !== false,
      order: typeof body.order === "number" ? body.order : 0,
    });

    revalidateTag("services", { expire: 0 });
    revalidateTag(`service-${slug}`, { expire: 0 });
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath(`/services/${slug}`);
    revalidatePath("/sitemap.xml");

    const serialized = serializeService(
      created.toObject() as unknown as RawServiceLean
    );
    const indexNow = serialized.published
      ? await submitUrlsToIndexNow([
          "/",
          "/services",
          `/services/${slug}`,
          "/sitemap.xml",
        ])
      : null;

    return NextResponse.json(
      {
        service: serialized,
        indexNow,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/services]", err);
    return NextResponse.json(
      { error: "Failed to create service." },
      { status: 500 }
    );
  }
}
