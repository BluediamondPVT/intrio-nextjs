import type { Metadata } from "next";
import { PageBanner } from "@/components/common/PageBanner";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { getPublishedProjectsCached } from "@/lib/projectsRepo";

export const metadata: Metadata = {
  title: "Thane & Bhiwandi Portfolio & Case Studies",
  description:
    "Explore executed residential and commercial interiors, wooden & SPC flooring, epoxy 3D floors, and backlit stretch ceilings by Eagle Interior Wala.",
  alternates: {
    canonical: "/projects",
  },
};

export default async function ProjectsPage() {
  const projects = await getPublishedProjectsCached();

  return (
    <main>
      <PageBanner
        title="Projects"
        crumb="Projects"
        description="Explore completed residences, showrooms, modular kitchens, wooden floors & backlit stretch ceilings delivered across Thane West, Bhiwandi, and Mumbai."
      />

      <section className="intrio-section">
        <div className="container-intrio">
          <ProjectsGrid projects={projects} />
        </div>
      </section>
    </main>
  );
}
