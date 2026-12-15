import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { homeFaqs } from "@/data/faq";

export function HomeFaqSection() {
  return (
    <section className="intrio-section !pt-0">
      <div className="container-intrio">
        <div className="border-t-2 border-black mb-12 pb-12" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <Reveal variant="fadeInRight">
              <h2>FAQ</h2>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal variant="fadeInRight" delay={0.2}>
              <Accordion items={homeFaqs} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
