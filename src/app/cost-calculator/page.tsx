import type { Metadata } from "next";
import { CostCalculator } from "@/components/calculator/CostCalculator";
import { PageBanner } from "@/components/common/PageBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import type { FaqItem } from "@/data/faq";
import { getStudioSettingsCached } from "@/lib/settingsRepo";

export const metadata: Metadata = {
  title: "Interior Design Cost Calculator & Instant Quote",
  description:
    "Calculate your residential or commercial interior design budget in seconds. Compare finishes, square footage, modular joinery, and execution timelines with Intrio.",
  alternates: { canonical: "/cost-calculator" },
  openGraph: {
    title: "Interior Design Cost Calculator & Instant Quote | Intrio",
    description:
      "Estimate home, villa, office, or hospitality interior design investment instantaneously with our interactive turnkey cost calculator.",
    url: "/cost-calculator",
    type: "website",
  },
};

const calculatorFaqs: FaqItem[] = [
  {
    id: "calc-faq-1",
    question: "How accurate is this interior design cost estimate?",
    answer:
      "Our calculator uses live turnkey benchmarks across material grades, joinery density, lighting, and execution supervision. Expect +/- 10% variance before final floor-plan measurement and custom millwork detailing.",
  },
  {
    id: "calc-faq-2",
    question: "Does the estimate include 3D renders and site supervision?",
    answer:
      "Yes. Every tier incorporates conceptual 2D zoning, photorealistic 3D views, technical working drawings, and end-to-end project management so there are no hidden architectural fees.",
  },
  {
    id: "calc-faq-3",
    question: "Can I phase my interior budget room by room?",
    answer:
      "Absolutely. Select or deselect Modular Kitchen, Wardrobes, Ceiling & Lighting, Furniture, or Smart Automation above, then send the snapshot directly on WhatsApp or lock it via our consultation form.",
  },
];

export default async function CostCalculatorPage() {
  const settings = await getStudioSettingsCached();
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/$/, "");

  const calculatorSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Intrio Interior Design Cost Calculator",
    url: `${siteUrl}/cost-calculator`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "All",
    description:
      "Interactive interior design budget and turnkey project cost estimator for apartments, villas, offices, and retail spaces.",
    provider: {
      "@type": "InteriorDesigner",
      name: settings.brandName,
      telephone: settings.phoneE164,
      email: settings.email,
    },
  };

  return (
    <main>
      <JsonLd data={calculatorSchema} />

      <PageBanner
        title="Cost Calculator"
        crumb="Cost Calculator"
        description="Plan your turnkey interior investment with complete transparency — customize square footage, material craftsmanship, and project scope in seconds."
      />

      <section className="intrio-section">
        <div className="container-intrio">
          <CostCalculator settings={settings} />
        </div>
      </section>

      <section className="intrio-section !pt-0">
        <div className="container-intrio">
          <div className="border-t border-black/15 pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <Reveal variant="fadeInUp">
                <div className="subtitle">Transparent Pricing</div>
                <h2 className="mb-3">Budget Planning FAQ</h2>
                <p className="mb-0 opacity-80">
                  Clear answers on turnkey packages, material warranties, and
                  how we tailor interior quotes to your floor plan.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Accordion items={calculatorFaqs} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
