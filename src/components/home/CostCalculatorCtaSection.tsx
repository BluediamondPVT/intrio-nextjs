import { Calculator, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { FxButton } from "@/components/ui/FxButton";
import { Reveal } from "@/components/ui/Reveal";

const highlights = [
  "Instant ₹ INR & $ USD budget range",
  "Material tier & square-footage breakdown",
  "Direct WhatsApp quote & PDF estimate",
];

export function CostCalculatorCtaSection() {
  return (
    <section className="intrio-section !pt-0">
      <div className="container-intrio">
        <div className="bg-[var(--bg-dark-1)] text-white p-8 md:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-black/15">
          <div className="lg:col-span-8">
            <Reveal variant="fadeInUp">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[2px] font-semibold text-[#C98F65] mb-3">
                <Calculator className="h-3.5 w-3.5" />
                <span>Interactive Budget Estimator</span>
              </div>
              <h2 className="text-white mb-4">
                Plan Your Interior Investment Before You Begin
              </h2>
              <p className="text-white/80 mb-5 max-w-2xl">
                Get an instant, transparent cost range tailored to your carpet
                area, space category, modular joinery scope, and preferred finish
                palette.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] text-white/85">
                {highlights.map((item) => (
                  <div key={item} className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[var(--primary-color)] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3">
            <Reveal variant="fadeInRight" delay={0.2}>
              <FxButton
                label="Launch Cost Calculator"
                href="/cost-calculator"
                arrow
                variant="primary"
              />
            </Reveal>
            <Link
              href="/brochure"
              className="text-[12.5px] uppercase tracking-wider text-white/80 hover:text-[#C98F65] no-underline transition-colors"
            >
              Or Download 2026 Lookbook →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
