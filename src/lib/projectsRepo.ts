import { cacheTag } from "next/cache";
import { defaultProjects, type ProjectItem } from "@/data/projects";
import { connectDB } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { ProjectModel } from "@/models/Project";

export interface RawProjectLean {
  _id: unknown;
  slug: string;
  title: string;
  image?: string;
  heroImage?: string;
  showcaseImage?: string;
  beforeImage?: string;
  introText?: string;
  headline?: string;
  description?: string;
  location?: string;
  year?: string;
  client?: string;
  budget?: string;
  serviceType?: string;
  tags?: string[];
  gallery?: string[];
  published?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  updatedAt?: Date | string;
}

export function serializeProject(doc: RawProjectLean): ProjectItem {
  return {
    id: String(doc._id),
    slug: doc.slug,
    title: doc.title,
    image: doc.image || "/images/projects-wide/1.webp",
    heroImage: doc.heroImage || doc.image || "/images/slider/1.webp",
    showcaseImage: doc.showcaseImage || doc.image || "/images/misc/s1.webp",
    beforeImage: doc.beforeImage || "",
    introText: doc.introText || "",
    headline: doc.headline || doc.title,
    description: doc.description || "",
    location: doc.location || "Thane West, Maharashtra",
    year: doc.year || "2026",
    client: doc.client || "Private Residence",
    budget: doc.budget || "₹5L - ₹12L",
    serviceType: doc.serviceType || "Residential Interior Design",
    tags: Array.isArray(doc.tags) ? doc.tags : [],
    gallery: Array.isArray(doc.gallery) ? doc.gallery : [],
    published: doc.published !== false,
    metaTitle: doc.metaTitle || `${doc.title} | Intrio — Interior Design`,
    metaDescription: doc.metaDescription || doc.introText || "",
    updatedAt:
      doc.updatedAt instanceof Date
        ? doc.updatedAt.toISOString()
        : typeof doc.updatedAt === "string"
        ? doc.updatedAt
        : new Date().toISOString(),
  };
}

export async function getPublishedProjectsCached(): Promise<ProjectItem[]> {
  "use cache";
  cacheTag("projects");

  try {
    await connectDB();
    await ensureSeeded();
    const docs = (await ProjectModel.find({ published: true })
      .sort({ createdAt: -1 })
      .lean()) as unknown as RawProjectLean[];
    return docs.map(serializeProject);
  } catch (err) {
    console.error("[projectsRepo] Falling back to static projects:", err);
    return defaultProjects.filter((p) => p.published);
  }
}

export async function getProjectBySlugCached(
  slug: string
): Promise<ProjectItem | null> {
  "use cache";
  cacheTag("projects", `project-${slug}`);

  try {
    await connectDB();
    await ensureSeeded();
    const doc = (await ProjectModel.findOne({
      slug,
    }).lean()) as unknown as RawProjectLean | null;
    return doc ? serializeProject(doc) : null;
  } catch (err) {
    console.error("[projectsRepo] Falling back to static project by slug:", err);
    return defaultProjects.find((p) => p.slug === slug) ?? null;
  }
}

export async function getAllProjectSlugsCached(): Promise<string[]> {
  "use cache";
  cacheTag("projects");

  try {
    await connectDB();
    await ensureSeeded();
    const docs = (await ProjectModel.find({}, { slug: 1 }).lean()) as unknown as Array<{
      slug: string;
    }>;
    const slugs = docs.map((d) => d.slug).filter(Boolean);
    return slugs.length > 0 ? slugs : defaultProjects.map((p) => p.slug);
  } catch {
    return defaultProjects.map((p) => p.slug);
  }
}
