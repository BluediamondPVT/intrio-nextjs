import type { Metadata } from "next";
import { PageBanner } from "@/components/common/PageBanner";
import { FaqTabs } from "@/components/faq/FaqTabs";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqCategories } from "@/data/faq";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Eagle Interior Wala's waterproof SPC flooring, epoxy 3D surfaces, stretch ceilings, modular kitchens & turnkey interior pricing.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const allQuestions = faqCategories.flatMap((category) => category.items);

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: allQuestions.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }}
      />

      <PageBanner
        title="FAQ"
        crumb="FAQ"
        description="Clear answers about our Bhiwandi showroom, Thane site visits, monsoon-safe BWP materials, flooring timelines, and turnkey packages."
      />

      <section className="intrio-section">
        <div className="container-intrio">
          <FaqTabs />
        </div>
      </section>
    </main>
  );
}
