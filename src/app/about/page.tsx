import type { Metadata } from "next";
import Image from "next/image";
import { TeamSection } from "@/components/about/TeamSection";
import { PageBanner } from "@/components/common/PageBanner";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { getPublishedTestimonialsCached } from "@/lib/testimonialsRepo";

export const metadata: Metadata = {
  title: "About Eagle Interior Wala | Bhiwandi & Thane Interior Studio",
  description:
    "Discover Eagle Interior Wala (a unit of Eagle 3D Flooring, 4.9★ Rated) at Chamunda Complex, Narpoli, Bhiwandi serving Thane West & Mumbai.",
  alternates: { canonical: "/about" },
};

const stats = [
  { to: 350, label: "Interiors & 3D Floors Delivered", delay: 0 },
  { to: 129, label: "4.9★ Google Verified Reviews", delay: 0.2 },
  { to: 5000, label: "Custom 3D Wallpaper & Mural Prints", delay: 0.4 },
  { to: 10, label: "Years of Local Execution Trust", delay: 0.6 },
];

export default async function AboutPage() {
  const testimonials = await getPublishedTestimonialsCached();
  return (
    <main>
      <PageBanner
        title="About Us"
        crumb="About Us"
        description="Backed by Eagle 3D Flooring (4.9★ Rated across 129+ Google reviews), we bring honest craftsmanship, moisture-proof materials, and turnkey interior execution to Bhiwandi, Thane, and Mumbai."
      />

      <section className="intrio-section">
        <div className="container-intrio">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <Reveal variant="zoomIn">
                <div className="relative overflow-hidden">
                  <Reveal variant="scaleIn">
                    <Image
                      src="/images/misc/s1.webp"
                      alt="Eagle Interior Wala Narpoli Bhiwandi Studio"
                      width={800}
                      height={1000}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="w-full h-auto block"
                    />
                  </Reveal>
                </div>
              </Reveal>
            </div>

            <div>
              <div className="subtitle">Our Studio Story</div>
              <Reveal variant="fadeInRight" delay={0.2}>
                <h2>From Chamunda Complex Bhiwandi to Premium Homes Across Thane</h2>
              </Reveal>
              <Reveal variant="fadeInRight" delay={0.4}>
                <p className="mb-6">
                  What began as Eagle 3D Flooring in Narpoli, Bhiwandi grew into a full-service
                  turnkey interior studio after hundreds of homeowners asked us to handle their
                  entire home—wooden &amp; SPC flooring, translucent stretch ceilings, 3D murals,
                  waterproof BWP kitchens, and wardrobes—under one accountable team without
                  middleman markups.
                </p>
              </Reveal>
              <Reveal variant="fadeInRight" delay={0.6}>
                <div className="text-right">
                  <h3 className="hs-5 mb-0">Eagle Interior Wala Team</h3>
                  <div className="text-[13px] opacity-70">
                    Chamunda Complex, Narpoli, Bhiwandi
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
                    <CountUp to={stat.to} duration={3000} />+
                  </h3>
                  <div>{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection items={testimonials} />
      <TeamSection />
    </main>
  );
}
