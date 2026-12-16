import { NextResponse } from "next/server";
import { cityLocations } from "@/data/locations";
import { getServerSession } from "@/lib/auth";
import { getPublishedBlogsCached } from "@/lib/blogsRepo";
import { getIndexNowConfig, submitUrlsToIndexNow } from "@/lib/indexNow";
import { getPublishedProjectsCached } from "@/lib/projectsRepo";
import { getPublishedServicesCached } from "@/lib/servicesRepo";

async function collectAllIndexablePaths(): Promise<string[]> {
  const [projects, blogs, services] = await Promise.all([
    getPublishedProjectsCached(),
    getPublishedBlogsCached(),
    getPublishedServicesCached(),
  ]);

  const staticPaths = [
    "/",
    "/about",
    "/services",
    "/projects",
    "/blog",
    "/cost-calculator",
    "/brochure",
    "/faq",
    "/contact",
  ];

  const dynamicPaths = [
    ...projects.map((p) => `/projects/${p.slug}`),
    ...services.map((s) => `/services/${s.slug}`),
    ...blogs.filter((b) => !b.noIndex).map((b) => `/blog/${b.slug}`),
    ...cityLocations.map((c) => `/locations/${c.slug}`),
  ];

  return Array.from(new Set([...staticPaths, ...dynamicPaths]));
}

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const config = getIndexNowConfig();
  const paths = await collectAllIndexablePaths();

  return NextResponse.json({
    ...config,
    totalUrls: paths.length,
    samplePaths: paths.slice(0, 10),
  });
}

export async function POST(request: Request) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json().catch(() => ({}))) as {
      urls?: string[];
    };

    const targets =
      Array.isArray(body.urls) && body.urls.length > 0
        ? body.urls
        : await collectAllIndexablePaths();

    const result = await submitUrlsToIndexNow(targets);
    return NextResponse.json(result);
  } catch (err) {
    console.error("[POST /api/seo/indexnow]", err);
    return NextResponse.json(
      { error: "Failed to run IndexNow submission." },
      { status: 500 }
    );
  }
}
