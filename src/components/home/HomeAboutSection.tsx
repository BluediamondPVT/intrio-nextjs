import Image from "next/image";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";

const stats = [
  { to: 350, label: "Interiors & 3D Floors Delivered", delay: 0 },
  { to: 129, label: "4.9★ Google Verified Reviews", delay: 0.2 },
  { to: 15, label: "Min Reach Across Thane West", delay: 0.4 },
  { to: 10, label: "Years of Local Craftsmanship", delay: 0.6 },
];

export function HomeAboutSection() {
  return (
    <section className="intrio-section">
      <div className="container-intrio">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-12 items-center">
          <div>
            <Reveal variant="zoomIn">
              <div className="relative overflow-hidden">
                <Reveal variant="scaleIn">
                  <Image
                    src="/images/misc/s1.webp"
                    alt="Eagle Interior Wala — Narpoli Bhiwandi & Thane Studio"
                    width={800}
                    height={1000}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="w-full h-auto block"
                  />
                </Reveal>
              </div>
            </Reveal>
          </div>

          <div>
            <div className="subtitle">Eagle Interior Wala · By Eagle 3D Flooring</div>
            <Reveal variant="fadeInRight" delay={0.2}>
              <h2>Built for Real Homes Across Bhiwandi &amp; Thane</h2>
            </Reveal>
          </div>

          <div>
            <Reveal variant="fadeInRight" delay={0.4}>
              <p className="mb-4">
                Born in Chamunda Complex, Narpoli, Bhiwandi with a 4.9★ rating across 129+ Google
                reviews, we unite in-house Wooden &amp; SPC Flooring, Epoxy 3D surfaces, Stretch
                Ceilings, 3D Wallpapers, and Modular Woodwork under one honest roof.
              </p>
            </Reveal>
            <Reveal variant="fadeInRight" delay={0.6}>
              <div className="text-right">
                <h3 className="hs-5 mb-0">Eagle Interior Wala</h3>
                <div className="text-[13px] opacity-70">
                  Narpoli, Bhiwandi · Serving Thane &amp; Mumbai
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="h-[60px]" />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <Reveal key={stat.label} variant="fadeInRight" delay={stat.delay}>
              <div>
                <h3 className="fs-40 mb-0">
                  <CountUp to={stat.to} duration={2500} />+
                </h3>
                <div>{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
