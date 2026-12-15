import type { Metadata } from "next";
import { PageBanner } from "@/components/common/PageBanner";
import { FaqTabs } from "@/components/faq/FaqTabs";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqCategories } from "@/data/faq";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Intrio's interior design process, timelines, 3D visualization, renovations, and pricing packages.",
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
        description="We create inspiring interiors that combine comfort, functionality, and timeless design. Every space is thoughtfully tailored to reflect your lifestyle and needs."
      />

      <section className="intrio-section">
        <div className="container-intrio">
          <FaqTabs />
        </div>
      </section>
    </main>
  );
}
