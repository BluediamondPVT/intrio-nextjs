"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { RelatedProjectsCarousel } from "@/components/projects/RelatedProjectsCarousel";
import { Reveal } from "@/components/ui/Reveal";

const projectSpecs = [
  { label: "Client", value: "Envato Corps" },
  { label: "Budget", value: "50K - 100K" },
  { label: "Services", value: "Residential Interior Design" },
  { label: "Year", value: "2020" },
];

export default function ProjectDetailsPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <main>
      {/* Full-bleed Project Intro Hero */}
      <section
        ref={heroRef}
        id="section-intro"
        className="bg-[var(--bg-dark-1)] text-light relative overflow-hidden p-0"
      >
        <motion.img
          src="/images/slider/1.webp"
          alt="Modern Minimalist Living Room"
          style={{ y: bgY, scale: 1.25 }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none will-change-transform"
        />
        <div className="sw-overlay opacity-40" />

        <div className="min-h-[800px] relative z-[4] flex flex-col justify-between">
          <div className="pt-[150px] relative z-[2]">
            <div className="container-intrio">
              <div className="md:w-1/3">
                <p className="text-white/90">
                  We design refined interiors that blend comfort and style, creating spaces that
                  feel inviting and functional while reflecting your personality with thoughtful
                  details and timeless elegance.
                </p>
              </div>
            </div>
          </div>

          <div className="pb-[80px] relative z-[2]">
            <div className="container-intrio">
              <div className="lg:w-5/6">
                <Reveal variant="fadeInLeft">
                  <h1 className="fs-sm-10vw mb-0 text-white">Modern Minimalist Living Room</h1>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Details & Lightbox Gallery */}
      <section className="intrio-section">
        <div className="container-intrio">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="flex flex-col justify-between h-full">
              <div>
                <div className="subtitle">Project Details</div>
                <Reveal variant="fadeInRight" delay={0.2}>
                  <h2 className="fs-36 mb-8">
                    Ad pariatur incididunt exercitation nulla voluptate aliquip incididunt do ut
                    nostrud non duis anim mollit eiusmod incididunt ut.
                  </h2>
                </Reveal>
              </div>

              <div className="w-full">
                {projectSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex justify-between border-b border-black/15 py-2 px-2"
                  >
                    <div>{spec.label}</div>
                    <div>{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Reveal variant="zoomIn">
                <div className="relative overflow-hidden">
                  <Reveal variant="scaleIn">
                    <img
                      src="/images/misc/s1.webp"
                      alt="Project showcase"
                      className="w-full h-auto block"
                    />
                  </Reveal>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="h-[30px]" />

          <ProjectGallery />
        </div>
      </section>

      <RelatedProjectsCarousel />
    </main>
  );
}
