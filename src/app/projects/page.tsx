import type { Metadata } from "next";
import { PageBanner } from "@/components/common/PageBanner";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { getPublishedProjectsCached } from "@/lib/projectsRepo";

export const metadata: Metadata = {
  title: "Projects | Intrio — Interior Design",
  description:
    "Explore Intrio's residential and commercial interior design portfolio crafted with comfort, functionality, and timeless elegance.",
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
        description="We create inspiring interiors that combine comfort, functionality, and timeless design. Every space is thoughtfully tailored to reflect your lifestyle and needs."
      />

      <section className="intrio-section">
        <div className="container-intrio">
          <ProjectsGrid projects={projects} />
        </div>
      </section>
    </main>
  );
}
