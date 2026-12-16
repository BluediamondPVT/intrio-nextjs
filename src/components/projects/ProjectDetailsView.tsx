import Image from "next/image";
import Link from "next/link";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { RelatedProjectsCarousel } from "@/components/projects/RelatedProjectsCarousel";
import { ContextualLinksBox } from "@/components/seo/ContextualLinksBox";
import { JsonLd } from "@/components/seo/JsonLd";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { Reveal } from "@/components/ui/Reveal";
import { getProjectSpecs, type ProjectItem } from "@/data/projects";
import { homeServices, type ServiceItem } from "@/data/services";
import {
  matchRelevantLocations,
  matchRelevantServices,
} from "@/lib/internalLinks";

interface ProjectDetailsViewProps {
  project: ProjectItem;
  relatedProjects: ProjectItem[];
  services?: ServiceItem[];
}

export function ProjectDetailsView({
  project,
  relatedProjects,
  services = homeServices,
}: ProjectDetailsViewProps) {
  const specs = getProjectSpecs(project);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const projectContextText = [
    project.title,
    project.serviceType,
    project.location,
    project.description,
    project.headline,
    ...project.tags,
  ];
  const matchedServices = matchRelevantServices(projectContextText, services, 3);
  const matchedLocations = matchRelevantLocations(projectContextText, 3);

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.metaDescription || project.introText,
          image: project.heroImage || project.image,
          dateCreated: project.year,
          locationCreated: {
            "@type": "Place",
            name: project.location,
          },
          creator: {
            "@type": "Organization",
            name: "Intrio Interior Design",
            url: siteUrl,
          },
          url: `${siteUrl}/projects/${project.slug}`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
            {
              "@type": "ListItem",
              position: 2,
              name: "Projects",
              item: `${siteUrl}/projects`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: project.title,
              item: `${siteUrl}/projects/${project.slug}`,
            },
          ],
        }}
      />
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
                    <Image
                      src={project.showcaseImage || project.image}
                      alt={`${project.title} showcase`}
                      width={900}
                      height={1000}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="w-full h-auto block"
                    />
                  </Reveal>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="h-[40px]" />

          {project.beforeImage && (
            <div className="mb-12">
              <div className="subtitle mb-2">Interactive Comparison</div>
              <h3 className="text-[28px] mb-5">
                Before &amp; After Space Transformation
              </h3>
              <BeforeAfterSlider
                beforeImage={project.beforeImage}
                afterImage={project.heroImage || project.image}
                alt={project.title}
              />
            </div>
          )}

          <ProjectGallery images={project.gallery} projectTitle={project.title} />

          <ContextualLinksBox
            heading={`Want a Similar ${project.serviceType || "Interior"} Transformation?`}
            description="Review the design services behind this project or calculate your own turnkey budget based on carpet area and finish grade."
            services={matchedServices}
            locations={matchedLocations}
          />
        </div>
      </section>

      <RelatedProjectsCarousel
        projects={relatedProjects}
        currentSlug={project.slug}
      />
    </main>
  );
}
