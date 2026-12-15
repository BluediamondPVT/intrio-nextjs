import { PageBanner } from "@/components/common/PageBanner";
import { FaqTabs } from "@/components/faq/FaqTabs";

export default function FaqPage() {
  return (
    <main>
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
