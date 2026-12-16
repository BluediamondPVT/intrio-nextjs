import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectDetailsView } from "@/components/projects/ProjectDetailsView";
import {
  getAllProjectSlugsCached,
  getProjectBySlugCached,
  getPublishedProjectsCached,
} from "@/lib/projectsRepo";
import { getPublishedServicesCached } from "@/lib/servicesRepo";

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugsCached();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlugCached(slug);

  if (!project || !project.published) {
    return {
      title: "Project Not Found | Intrio — Interior Design",
      description:
        "Explore curated interior design case studies by Intrio Studio.",
    };
  }

  return {
    title: project.metaTitle || `${project.title} | Intrio — Interior Design`,
    description: project.metaDescription || project.introText,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: project.metaTitle || project.title,
      description: project.metaDescription || project.introText,
      images: [project.heroImage || project.image],
    },
  };
}

async function ProjectSlugContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, allPublished, allServices] = await Promise.all([
    getProjectBySlugCached(slug),
    getPublishedProjectsCached(),
    getPublishedServicesCached(),
  ]);

  if (!project || !project.published) {
    notFound();
  }

  return (
    <ProjectDetailsView
      project={project}
      relatedProjects={allPublished}
      services={allServices}
    />
  );
}

export default function DynamicProjectPage(props: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--bg-dark-1)]" />}>
      <ProjectSlugContent params={props.params} />
    </Suspense>
  );
}
