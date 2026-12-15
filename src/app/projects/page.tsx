import { PageBanner } from "@/components/common/PageBanner";
import { ProjectCard } from "@/components/common/ProjectCard";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <main>
      <PageBanner
        title="Projects"
        crumb="Projects"
        description="We create inspiring interiors that combine comfort, functionality, and timeless design. Every space is thoughtfully tailored to reflect your lifestyle and needs."
      />

      <section className="intrio-section">
        <div className="container-intrio">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
