import { Check, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageBanner } from "@/components/common/PageBanner";
import { ProjectCard } from "@/components/common/ProjectCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { FxButton } from "@/components/ui/FxButton";
import { Reveal } from "@/components/ui/Reveal";
import { cityLocations, getCityLocationBySlug } from "@/data/locations";
import { getPublishedProjectsCached } from "@/lib/projectsRepo";
import { getStudioSettingsCached } from "@/lib/settingsRepo";

export async function generateStaticParams() {
  return cityLocations.map((loc) => ({ city: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const location = getCityLocationBySlug(city);
  if (!location) {
    return { title: "Location Not Found" };
  }

  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: { canonical: `/locations/${location.slug}` },
    openGraph: {
      title: location.metaTitle,
      description: location.metaDescription,
      url: `/locations/${location.slug}`,
      type: "website",
    },
  };
}

async function CityLocationContent({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const location = getCityLocationBySlug(city);
  if (!location) {
    notFound();
  }

  const [projects, settings] = await Promise.all([
    getPublishedProjectsCached(),
    getStudioSettingsCached(),
  ]);

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/$/, "");

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "InteriorDesigner",
          name: `${settings.brandName} — ${location.city}`,
          description: location.metaDescription,
          url: `${siteUrl}/locations/${location.slug}`,
          telephone: settings.phoneE164,
          email: settings.email,
          areaServed: {
            "@type": "City",
            name: location.city,
          },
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
              name: `${location.city} Studio`,
              item: `${siteUrl}/locations/${location.slug}`,
            },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: location.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }}
      />

      <PageBanner
        title={location.heroTitle}
        crumb={`${location.city} Interior Design`}
        description={location.intro}
      />

      {/* Local Specialties + Neighborhoods */}
      <section className="intrio-section">
        <div className="container-intrio">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <Reveal variant="fadeInUp">
                <div className="subtitle">
                  {location.city}, {location.country}
                </div>
                <h2 className="mb-3">
                  Tailored Turnkey Interiors Across {location.city}
                </h2>
                <p className="mb-4 opacity-85">{location.intro}</p>
              </Reveal>

              <div className="bg-[var(--bg-light)] border border-black/10 p-5">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[1.6px] font-semibold text-[var(--primary-color)] mb-3">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Key Service Neighborhoods</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {location.neighborhoods.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1 bg-white border border-black/10 text-[12px] text-[var(--heading-font-color)]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <FxButton
                  label={`Estimate ${location.city} Cost`}
                  href="/cost-calculator"
                  arrow
                />
                <FxButton
                  label="Book Consultation"
                  href="/contact"
                  variant="dark"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {location.specialties.map((spec, idx) => (
                <Reveal key={spec.title} variant="fadeInUp" delay={idx * 0.1}>
                  <div className="bg-[var(--bg-light)] border border-black/10 p-6 flex items-start gap-4">
                    <span className="h-9 w-9 shrink-0 rounded-full bg-[var(--primary-color)] text-white flex items-center justify-center">
                      <Check className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-[20px] mb-1.5">{spec.title}</h3>
                      <p className="mb-0 opacity-80 text-[14.5px]">
                        {spec.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Portfolio Preview */}
      <section className="intrio-section bg-color-op-1">
        <div className="container-intrio">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="subtitle">Selected Works</div>
              <h2 className="mb-0">Portfolio Highlights</h2>
            </div>
            <Link
              href="/projects"
              className="text-[13px] uppercase tracking-wider font-semibold text-[var(--primary-color)] no-underline hover:underline"
            >
              Explore All Projects →
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projects.slice(0, 2).map((proj) => (
              <ProjectCard key={proj.id} project={proj} />
            ))}
          </div>
        </div>
      </section>

      {/* City FAQ */}
      <section className="intrio-section">
        <div className="container-intrio grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <div className="subtitle">{location.city} FAQ</div>
            <h2>Planning Your Project in {location.city}</h2>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={location.faqs} />
          </div>
        </div>
      </section>
    </main>
  );
}

export default function CityLocationPage(props: {
  params: Promise<{ city: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--bg-dark-1)]" />}>
      <CityLocationContent params={props.params} />
    </Suspense>
  );
}
