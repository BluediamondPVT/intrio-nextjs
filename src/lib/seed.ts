import bcrypt from "bcryptjs";
import { blogPosts, initialComments } from "@/data/blog";
import { defaultProjects } from "@/data/projects";
import { connectDB } from "@/lib/db";
import { AdminUserModel } from "@/models/AdminUser";
import { BlogCommentModel } from "@/models/BlogComment";
import { BlogPostModel } from "@/models/BlogPost";
import { ProjectModel } from "@/models/Project";

declare global {
  var __intrioSeedPromise: Promise<void> | undefined;
}

async function runSeed(): Promise<void> {
  await connectDB();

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
      blogSlug: c.blogSlug || "smart-layout-planning",
      name: c.name,
      email: "reader@intrio.com",
      avatar: c.avatar,
      text: c.text,
    }));
    await BlogCommentModel.insertMany(commentDocs, { ordered: false }).catch(
      () => {}
    );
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
