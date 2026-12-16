import type { Metadata } from "next";
import { LookbookViewer } from "@/components/brochure/LookbookViewer";
import { PageBanner } from "@/components/common/PageBanner";
import { getPublishedProjectsCached } from "@/lib/projectsRepo";
import { getPublishedServicesCached } from "@/lib/servicesRepo";
import { getStudioSettingsCached } from "@/lib/settingsRepo";

export const metadata: Metadata = {
  title: "2026 Studio Lookbook & Interior Design Brochure",
  description:
    "Download Eagle Interior Wala's 2026 portfolio lookbook featuring wooden & SPC flooring, epoxy 3D floors, stretch ceilings, modular kitchens & Thane case studies.",
  alternates: { canonical: "/brochure" },
  openGraph: {
    title: "2026 Studio Lookbook & Interior Brochure | Eagle Interior Wala",
    description:
      "Unlock Eagle Interior Wala's printable studio lookbook featuring executed Bhiwandi & Thane interiors, material guides, and turnkey pricing tiers.",
    url: "/brochure",
    type: "website",
  },
};

export default async function BrochurePage() {
  const [projects, services, settings] = await Promise.all([
    getPublishedProjectsCached(),
    getPublishedServicesCached(),
    getStudioSettingsCached(),
  ]);

  return (
    <main>
      <div className="print:hidden">
        <PageBanner
          title="Studio Lookbook"
          crumb="Studio Lookbook"
          description="Explore our 2026 interior architecture dossier — complete with material specifications, turnkey tiers, and signature case studies."
        />
      </div>

      <section className="intrio-section">
        <div className="container-intrio">
          <LookbookViewer
            projects={projects}
            services={services}
            settings={settings}
          />
        </div>
      </section>
    </main>
  );
}
