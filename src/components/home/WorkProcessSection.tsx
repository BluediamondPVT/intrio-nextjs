import { Home, MessageSquare, PencilRuler, Wrench } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    title: "Consultation",
    desc: "We discuss your needs, style, and goals to understand your vision and space requirements clearly.",
    Icon: MessageSquare,
    delay: 0.3,
    hasArrow: true,
  },
  {
    title: "Concept Design",
    desc: "Our team creates detailed concepts, layouts, and mood boards tailored to your lifestyle and taste.",
    Icon: PencilRuler,
    delay: 0.6,
    hasArrow: true,
  },
  {
    title: "Execution",
    desc: "We bring the design to life with quality materials, skilled work, and precise project management.",
    Icon: Wrench,
    delay: 0.9,
    hasArrow: true,
  },
  {
    title: "Final Reveal",
    desc: "Your completed space is delivered beautifully finished, ready to enjoy with comfort and style.",
    Icon: Home,
    delay: 1.2,
    hasArrow: false,
  },
];

export function WorkProcessSection() {
  return (
    <section className="intrio-section !pt-0">
      <div className="container-intrio">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-center">
          {steps.map(({ title, desc, Icon, delay, hasArrow }) => (
            <Reveal key={title} variant="fadeInRight" delay={delay}>
              <div className="relative p-5 text-center">
                <div className="w-[80px] h-[80px] rounded-full bg-[var(--primary-color)] text-white flex items-center justify-center mx-auto mb-[10px]">
                  <Icon className="h-[32px] w-[32px]" strokeWidth={1.8} />
                </div>
                <h2 className="hs-4">{title}</h2>
                <p className="mb-0">{desc}</p>

                {hasArrow && (
                  <span
                    aria-hidden="true"
                    className="hidden md:block absolute -right-[14px] top-1/2 -translate-y-1/2 text-[24px] text-black"
                  >
                    →
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
