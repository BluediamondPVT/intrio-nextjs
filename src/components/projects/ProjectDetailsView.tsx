import Link from "next/link";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { RelatedProjectsCarousel } from "@/components/projects/RelatedProjectsCarousel";
import { Reveal } from "@/components/ui/Reveal";
import { getProjectSpecs, type ProjectItem } from "@/data/projects";

interface ProjectDetailsViewProps {
  project: ProjectItem;
  relatedProjects: ProjectItem[];
}

export function ProjectDetailsView({
  project,
  relatedProjects,
}: ProjectDetailsViewProps) {
  const specs = getProjectSpecs(project);

  return (
    <main>
      <ProjectHero
        title={project.title}
        introText={project.introText}
        heroImage={project.heroImage || project.image}
      />

      {/* Project Details & Lightbox Gallery */}
      <section className="intrio-section">
        <div className="container-intrio">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="flex flex-col justify-between h-full">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="subtitle mb-0">Project Details</div>
                  <Link
                    href="/projects"
                    className="text-[14px] uppercase tracking-wider text-[var(--primary-color)] no-underline hover:underline"
                  >
                    ← Back to Projects
                  </Link>
                </div>

                <Reveal variant="fadeInRight" delay={0.2}>
                  <h2 className="fs-36 mb-4">{project.headline}</h2>
                </Reveal>

                <Reveal variant="fadeInRight" delay={0.3}>
                  <p className="mb-8">{project.description}</p>
                </Reveal>
              </div>

              <div className="w-full">
                {specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex justify-between gap-4 border-b border-black/15 py-2.5 px-2"
                  >
                    <div className="font-medium text-[var(--heading-font-color)]">
                      {spec.label}
                    </div>
                    <div className="text-right">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Reveal variant="zoomIn">
                <div className="relative overflow-hidden">
                  <Reveal variant="scaleIn">
                    <img
                      src={project.showcaseImage || project.image}
                      alt={`${project.title} showcase`}
                      className="w-full h-auto block"
                    />
                  </Reveal>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="h-[40px]" />

          <ProjectGallery images={project.gallery} projectTitle={project.title} />
        </div>
      </section>

      <RelatedProjectsCarousel
        projects={relatedProjects}
        currentSlug={project.slug}
      />
    </main>
  );
}
