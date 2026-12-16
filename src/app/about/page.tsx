import type { Metadata } from "next";
import Image from "next/image";
import { TeamSection } from "@/components/about/TeamSection";
import { PageBanner } from "@/components/common/PageBanner";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { getPublishedTestimonialsCached } from "@/lib/testimonialsRepo";

export const metadata: Metadata = {
  title: "About Our Interior Design Studio",
  description:
    "Meet Intrio's experienced design team with 20+ years of interior architecture expertise, 150+ awards, and 23,000+ satisfied clients.",
  alternates: { canonical: "/about" },
};

const stats = [
  { to: 65250, label: "Design Hours Completed", delay: 0 },
  { to: 23160, label: "Satisfied Clients", delay: 0.2 },
  { to: 150, label: "Awards Winning", delay: 0.4 },
  { to: 20, label: "Years of Design Experience", delay: 0.6 },
];

export default async function AboutPage() {
  const testimonials = await getPublishedTestimonialsCached();
  return (
    <main>
      <PageBanner
        title="About Us"
        crumb="About Us"
        description="We create inspiring interiors that combine comfort, functionality, and timeless design. Every space is thoughtfully tailored to reflect your lifestyle and needs."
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
                      alt="About Intrio"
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
              <div className="subtitle">About Us</div>
              <Reveal variant="fadeInRight" delay={0.2}>
                <h2>We’re committed to turning your vision into reality</h2>
              </Reveal>
              <Reveal variant="fadeInRight" delay={0.4}>
                <p className="mb-6">
                  We create spaces that go beyond being visually stunning, they are thoughtfully
                  designed to be highly functional, deeply personal, and a true reflection of who
                  you are. Every project we undertake is approached with a careful balance of
                  creativity and practicality, ensuring that each element not only looks beautiful
                  but also serves a meaningful purpose in your daily life.
                </p>
              </Reveal>
              <Reveal variant="fadeInRight" delay={0.6}>
                <div className="text-right">
                  <Image
                    src="/images/misc/signature.webp"
                    alt="John Smith Signature"
                    width={150}
                    height={60}
                    className="w-[150px] h-auto ml-auto mb-2"
                  />
                  <h3 className="hs-5 mb-0">John Smith</h3>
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
