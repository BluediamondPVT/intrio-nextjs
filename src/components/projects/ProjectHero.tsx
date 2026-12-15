"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";

interface ProjectHeroProps {
  title: string;
  introText: string;
  heroImage: string;
}

export function ProjectHero({ title, introText, heroImage }: ProjectHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section
      ref={heroRef}
      id="section-intro"
      className="bg-[var(--bg-dark-1)] text-light relative overflow-hidden p-0"
    >
      <motion.div
        style={{ y: bgY, scale: 1.25 }}
        className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
      >
        <Image
          src={heroImage}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="sw-overlay opacity-40" />

      <div className="min-h-[800px] relative z-[4] flex flex-col justify-between">
        <div className="pt-[150px] relative z-[2]">
          <div className="container-intrio">
            <div className="md:w-1/3">
              <p className="text-white/90">{introText}</p>
            </div>
          </div>
        </div>

        <div className="pb-[80px] relative z-[2]">
          <div className="container-intrio">
            <div className="lg:w-5/6">
              <Reveal variant="fadeInLeft">
                <h1 className="fs-sm-10vw mb-0 text-white">{title}</h1>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
