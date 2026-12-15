import {
  Armchair,
  Check,
  Home,
  Lightbulb,
  MessageSquare,
  Palette,
  Ruler,
  Star,
  Store,
} from "lucide-react";
import { PageBanner } from "@/components/common/PageBanner";
import { Reveal } from "@/components/ui/Reveal";

const highlights = [
  "Personalized furniture sourcing",
  "Decor styling & curation",
  "Color and material selection",
  "Space planning consultation",
  "Budget-conscious recommendations",
  "Vendor coordination",
];

const includedSolutions = [
  {
    num: "01",
    title: "Furniture Selection",
    desc: "Carefully curated furniture pieces that combine comfort, functionality, and timeless design.",
    Icon: Armchair,
    delay: 0,
  },
  {
    num: "02",
    title: "Color & Material Curation",
    desc: "Harmonious combinations of colors, fabrics, textures, and finishes to elevate your interior.",
    Icon: Palette,
    delay: 0.2,
  },
  {
    num: "03",
    title: "Lighting & Accessories",
    desc: "Thoughtfully selected lighting, artwork, rugs, and decorative accents that complete the space.",
    Icon: Lightbulb,
    delay: 0.4,
  },
  {
    num: "04",
    title: "Space Planning",
    desc: "Strategic furniture layouts that maximize flow, comfort, and functionality throughout the room.",
    Icon: Ruler,
    delay: 0.6,
  },
  {
    num: "05",
    title: "Vendor Sourcing",
    desc: "Access to trusted suppliers and premium brands to ensure quality, value, and reliability.",
    Icon: Store,
    delay: 0.8,
  },
  {
    num: "06",
    title: "Final Styling",
    desc: "Professional styling and finishing touches that create a polished, cohesive, and inviting atmosphere.",
    Icon: Star,
    delay: 1.0,
  },
];

const processSteps = [
  {
    title: "Consultation",
    desc: "We discuss your style preferences, functional needs, lifestyle, and budget requirements.",
    Icon: MessageSquare,
    delay: 0.4,
    hasArrow: true,
  },
  {
    title: "Design Curation",
    desc: "Our designers develop a cohesive furniture, color, material, and decor concept for your space.",
    Icon: Palette,
    delay: 0.6,
    hasArrow: true,
  },
  {
    title: "Selection & Sourcing",
    desc: "We carefully source furniture, lighting, artwork, textiles, and accessories from trusted suppliers.",
    Icon: Armchair,
    delay: 0.8,
    hasArrow: true,
  },
  {
    title: "Styling & Completion",
    desc: "Final placement and styling bring every element together to create a polished interior.",
    Icon: Home,
    delay: 1.0,
    hasArrow: false,
  },
];

const whyChooseUs = [
  "Save time and avoid costly purchasing mistakes",
  "Access trusted furniture and decor suppliers",
  "Create a cohesive and professionally designed look",
  "Optimize comfort and functionality",
  "Achieve a timeless and personalized interior",
];

export default function ServiceDetailsPage() {
  return (
    <main>
      <PageBanner
        title="Furniture & Decor Selection"
        crumb="Services"
        description="We create inspiring interiors that combine comfort, functionality, and timeless design. Every space is thoughtfully tailored to reflect your lifestyle and needs."
      />

      {/* What We Do */}
      <section className="intrio-section">
        <div className="container-intrio">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 justify-between items-start">
            <div className="lg:col-span-6">
              <Reveal variant="fadeInUp" delay={0.2}>
                <div className="subtitle">What We Do</div>
              </Reveal>
              <Reveal variant="fadeInUp" delay={0.4}>
                <h2>Create Beautiful Spaces with Carefully Curated Furniture & Decor</h2>
              </Reveal>
              <Reveal variant="fadeInUp" delay={0.6}>
                <p className="mb-0">
                  Selecting furniture and decorative elements can be overwhelming. Our Furniture &
                  Decor Selection service simplifies the process by helping you choose pieces that
                  perfectly complement your lifestyle, architectural style, and functional
                  requirements. From statement furniture and lighting fixtures to artwork, rugs,
                  and accessories, we curate every detail to ensure your space feels cohesive,
                  elegant, and uniquely yours.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <Reveal variant="fadeInUp" delay={0.8}>
                <div className="bg-dark-1 text-light p-[40px]">
                  <h3 className="mb-4">Service Highlights</h3>
                  <ul className="m-0 p-0 list-none space-y-2">
                    {highlights.map((item) => (
                      <li key={item} className="relative pl-7">
                        <Check
                          className="absolute left-0 top-[6px] h-[16px] w-[16px] text-white"
                          strokeWidth={2.5}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="bg-light intrio-section">
        <div className="container-intrio">
          <div className="max-w-xl mx-auto text-center mb-12">
            <Reveal variant="fadeInUp" delay={0}>
              <div className="subtitle">What&apos;s Included</div>
            </Reveal>
            <Reveal variant="fadeInUp" delay={0.2}>
              <h2>Comprehensive Furniture & Decor Solutions</h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {includedSolutions.map(({ num, title, desc, Icon, delay }) => (
              <Reveal key={num} variant="fadeInUp" delay={delay} className="h-full">
                <div className="bg-color-op-1 p-[40px] h-full relative overflow-hidden">
                  <div className="flex justify-between items-center mb-6">
                    <div className="w-[70px] h-[70px] bg-[var(--bg-dark-1)] text-white flex items-center justify-center">
                      <Icon className="h-[30px] w-[30px]" strokeWidth={1.7} />
                    </div>
                    <span className="text-[14px] text-[var(--heading-font-color)] font-semibold">
                      {num}
                    </span>
                  </div>
                  <h3 className="text-[24px] leading-[1.3] mb-3">{title}</h3>
                  <p className="mb-0">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="bg-dark-1 text-light intrio-section">
        <div className="container-intrio">
          <div className="max-w-xl mx-auto text-center mb-10">
            <Reveal variant="fadeInUp" delay={0}>
              <div className="subtitle">Our Process</div>
            </Reveal>
            <Reveal variant="fadeInUp" delay={0.2}>
              <h2>From Vision to Beautifully Styled Spaces</h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-center">
            {processSteps.map(({ title, desc, Icon, delay, hasArrow }) => (
              <Reveal key={title} variant="fadeInRight" delay={delay}>
                <div className="relative p-5 text-center">
                  <div className="mb-4 flex justify-center">
                    <Icon className="h-[40px] w-[40px] text-[var(--primary-color)]" strokeWidth={1.8} />
                  </div>
                  <h2 className="hs-4 text-white">{title}</h2>
                  <p className="mb-0 text-white/80">{desc}</p>
                  {hasArrow && (
                    <span
                      aria-hidden="true"
                      className="hidden md:block absolute -right-[14px] top-1/2 -translate-y-1/2 text-[24px] text-white"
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

      {/* Why Choose Us */}
      <section className="intrio-section">
        <div className="container-intrio">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <Reveal variant="fadeInUp" delay={0}>
                <img
                  src="/images/misc/l2.webp"
                  alt="Design Expertise Meets Practical Living"
                  className="w-full h-auto block"
                />
              </Reveal>
            </div>

            <div>
              <Reveal variant="fadeInUp" delay={0.2}>
                <div className="subtitle">Why Choose Us</div>
              </Reveal>
              <Reveal variant="fadeInUp" delay={0.4}>
                <h2>Design Expertise Meets Practical Living</h2>
              </Reveal>
              <Reveal variant="fadeInUp" delay={0.6}>
                <ul className="m-0 p-0 list-none space-y-2">
                  {whyChooseUs.map((item) => (
                    <li key={item} className="relative pl-7">
                      <Check
                        className="absolute left-0 top-[6px] h-[16px] w-[16px] text-[var(--heading-font-color)]"
                        strokeWidth={2.5}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
