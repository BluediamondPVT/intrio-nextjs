import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { defaultProjects } from "@/data/projects";
import { getServerSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { serializeProject, type RawProjectLean } from "@/lib/projectsRepo";
import { ProjectModel } from "@/models/Project";

export async function POST() {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    await ProjectModel.deleteMany({});

    const docs = defaultProjects.map((project) => {
      const { id: _id, updatedAt: _updatedAt, ...rest } = project;
      void _id;
      void _updatedAt;
      return rest;
    });

    const inserted = (await ProjectModel.insertMany(docs)) as unknown as RawProjectLean[];

    revalidateTag("projects", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath("/sitemap.xml");
    for (const p of defaultProjects) {
      revalidateTag(`project-${p.slug}`, { expire: 0 });
      revalidatePath(`/projects/${p.slug}`);
    }

    return NextResponse.json({
      projects: inserted.map(serializeProject),
    });
  } catch (err) {
    console.error("[POST /api/projects/reset]", err);
    return NextResponse.json(
      { error: "Failed to reset demo projects." },
      { status: 500 }
    );
  }
}
