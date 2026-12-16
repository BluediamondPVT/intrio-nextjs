import bcrypt from "bcryptjs";
import { blogPosts, initialComments } from "@/data/blog";
import { defaultProjects } from "@/data/projects";
import { homeServices } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { connectDB } from "@/lib/db";
import { AdminUserModel } from "@/models/AdminUser";
import { BlogCommentModel } from "@/models/BlogComment";
import { BlogPostModel } from "@/models/BlogPost";
import { ProjectModel } from "@/models/Project";
import { ServiceModel } from "@/models/Service";
import { TestimonialModel } from "@/models/Testimonial";

declare global {
  var __intrioSeedPromise: Promise<void> | undefined;
}

async function runSeed(): Promise<void> {
  await connectDB();

  // Auto-upgrade legacy Intrio demo projects -> Eagle Interior Wala Thane/Bhiwandi projects
  const hasLegacyProject = await ProjectModel.exists({
    slug: "modern-minimalist-living-room",
  });
  if (hasLegacyProject) {
    await ProjectModel.deleteMany({});
  }

  const projectCount = await ProjectModel.estimatedDocumentCount();
  if (projectCount === 0) {
    const docs = defaultProjects.map((project) => {
      const { id: _id, updatedAt: _updatedAt, ...rest } = project;
      void _id;
      void _updatedAt;
      return rest;
    });
    await ProjectModel.insertMany(docs, { ordered: false }).catch(() => {});
  }

  // Auto-upgrade legacy Intrio demo blogs -> Thane & Bhiwandi SEO blog articles
  const hasLegacyBlog = await BlogPostModel.exists({
    slug: "smart-layout-planning",
  });
  if (hasLegacyBlog) {
    await BlogPostModel.deleteMany({});
    await BlogCommentModel.deleteMany({ blogSlug: "smart-layout-planning" });
  }

  const blogCount = await BlogPostModel.estimatedDocumentCount();
  if (blogCount === 0) {
    const docs = blogPosts.map((post) => {
      const { id: _id, updatedAt: _updatedAt, ...rest } = post;
      void _id;
      void _updatedAt;
      return rest;
    });
    await BlogPostModel.insertMany(docs, { ordered: false }).catch(() => {});
  }

  const commentCount = await BlogCommentModel.estimatedDocumentCount();
  if (commentCount === 0) {
    const commentDocs = initialComments.map((c) => ({
      blogSlug: c.blogSlug || blogPosts[0].slug,
      name: c.name,
      email: "reader@eagleinteriorwala.com",
      avatar: c.avatar,
      text: c.text,
    }));
    await BlogCommentModel.insertMany(commentDocs, { ordered: false }).catch(
      () => {}
    );
  }

  // Auto-upgrade legacy Intrio demo services -> Eagle Interior Wala 6 dedicated services
  const hasLegacyService = await ServiceModel.exists({
    slug: "furniture-decor-selection",
  });
  if (hasLegacyService) {
    await ServiceModel.deleteMany({});
  }

  const serviceCount = await ServiceModel.estimatedDocumentCount();
  if (serviceCount === 0) {
    const serviceDocs = homeServices.map((s, idx) => ({
      slug: s.slug,
      title: s.title,
      image: s.image,
      landscapeImage: s.landscapeImage,
      shortDesc: s.shortDesc,
      bannerDesc: s.bannerDesc,
      whatWeDoHeading: s.whatWeDoHeading,
      whatWeDoBody: s.whatWeDoBody,
      highlights: s.highlights,
      solutions: s.solutions,
      whyChooseUs: s.whyChooseUs,
      showcaseImage: s.showcaseImage,
      metaTitle: s.metaTitle,
      metaDescription: s.metaDescription,
      published: true,
      order: idx,
    }));
    await ServiceModel.insertMany(serviceDocs, { ordered: false }).catch(
      () => {}
    );
  }

  // Auto-upgrade legacy Intrio demo testimonials -> real Bhiwandi/Thane Google-verified reviews
  const hasLegacyTestimonial = await TestimonialModel.exists({
    author: "Anna L., Paris",
  });
  if (hasLegacyTestimonial) {
    await TestimonialModel.deleteMany({});
  }

  const testimonialCount = await TestimonialModel.estimatedDocumentCount();
  if (testimonialCount === 0) {
    const testimonialDocs = testimonials.map((t, idx) => ({
      quote: t.quote,
      author: t.author,
      rating: t.rating ?? 5,
      source: t.source ?? "google",
      city: t.city ?? "",
      googleReviewUrl: t.googleReviewUrl ?? "",
      published: true,
      order: idx,
    }));
    await TestimonialModel.insertMany(testimonialDocs, {
      ordered: false,
    }).catch(() => {});
  }

  const adminCount = await AdminUserModel.estimatedDocumentCount();
  if (adminCount === 0) {
    const email = (process.env.ADMIN_SEED_EMAIL || "admin@intrio.com")
      .trim()
      .toLowerCase();
    const password = process.env.ADMIN_SEED_PASSWORD || "Intrio@2026";
    const passwordHash = await bcrypt.hash(password, 10);

    await AdminUserModel.create({
      email,
      name: "Studio Admin",
      passwordHash,
      role: "admin",
    }).catch(() => {});
  }
}

export async function ensureSeeded(): Promise<void> {
  if (!globalThis.__intrioSeedPromise) {
    globalThis.__intrioSeedPromise = runSeed().catch((err) => {
      globalThis.__intrioSeedPromise = undefined;
      throw err;
    });
  }
  await globalThis.__intrioSeedPromise;
}
