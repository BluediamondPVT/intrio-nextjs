import { cacheTag } from "next/cache";
import { homeServices, type ServiceItem } from "@/data/services";
import { connectDB } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { ServiceModel } from "@/models/Service";

export interface RawServiceLean {
  _id: unknown;
  slug: string;
  title: string;
  image?: string;
  landscapeImage?: string;
  shortDesc?: string;
  bannerDesc?: string;
  whatWeDoHeading?: string;
  whatWeDoBody?: string;
  highlights?: string[];
  solutions?: Array<{ num: string; title: string; desc: string }>;
  whyChooseUs?: string[];
  showcaseImage?: string;
  metaTitle?: string;
  metaDescription?: string;
  published?: boolean;
  order?: number;
}

export function serializeService(doc: RawServiceLean): ServiceItem {
  return {
    id: String(doc._id),
    slug: doc.slug,
    title: doc.title,
    image: doc.image || "/images/services/1.webp",
    landscapeImage:
      doc.landscapeImage || doc.image || "/images/services-landscape/1.webp",
    shortDesc: doc.shortDesc || "",
    bannerDesc: doc.bannerDesc || doc.shortDesc || "",
    whatWeDoHeading: doc.whatWeDoHeading || doc.title,
    whatWeDoBody: doc.whatWeDoBody || doc.shortDesc || "",
    highlights: Array.isArray(doc.highlights) ? doc.highlights : [],
    solutions: Array.isArray(doc.solutions) ? doc.solutions : [],
    whyChooseUs: Array.isArray(doc.whyChooseUs) ? doc.whyChooseUs : [],
    showcaseImage: doc.showcaseImage || "/images/misc/l2.webp",
    metaTitle: doc.metaTitle || `${doc.title} | Intrio Interior Design`,
    metaDescription: doc.metaDescription || doc.shortDesc || "",
    published: doc.published !== false,
    order: typeof doc.order === "number" ? doc.order : 0,
  };
}

export async function getPublishedServicesCached(): Promise<ServiceItem[]> {
  "use cache";
  cacheTag("services");

  try {
    await connectDB();
    await ensureSeeded();
    const docs = (await ServiceModel.find({ published: true })
      .sort({ order: 1, createdAt: 1 })
      .lean()) as unknown as RawServiceLean[];

    return docs.length > 0 ? docs.map(serializeService) : homeServices;
  } catch (err) {
    console.error("[servicesRepo] Falling back to static services:", err);
    return homeServices;
  }
}

export async function getServiceBySlugCached(
  slug: string
): Promise<ServiceItem | null> {
  "use cache";
  cacheTag("services", `service-${slug}`);

  try {
    await connectDB();
    await ensureSeeded();
    const doc = (await ServiceModel.findOne({
      slug,
    }).lean()) as unknown as RawServiceLean | null;
    if (doc) return serializeService(doc);
    return homeServices.find((s) => s.slug === slug) ?? null;
  } catch (err) {
    console.error("[servicesRepo] Falling back to static service by slug:", err);
    return homeServices.find((s) => s.slug === slug) ?? null;
  }
}

export async function getAllServiceSlugsCached(): Promise<string[]> {
  "use cache";
  cacheTag("services");

  try {
    await connectDB();
    await ensureSeeded();
    const docs = (await ServiceModel.find({ published: true })
      .select("slug")
      .lean()) as Array<{ slug: string }>;
    const slugs = docs.map((d) => d.slug).filter(Boolean);
    return slugs.length > 0 ? slugs : homeServices.map((s) => s.slug);
  } catch {
    return homeServices.map((s) => s.slug);
  }
}
