"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";

interface PageBannerProps {
  title: string;
  crumb: string;
  description?: string;
  bgImage?: string;
  isArticleTitle?: boolean;
}

export function PageBanner({
  title,
  crumb,
  description,
  bgImage = "/images/background/2.webp",
  isArticleTitle = false,
}: PageBannerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section
      ref={sectionRef}
      className="bg-[var(--bg-dark-1)] text-light relative overflow-hidden intrio-section pt-[160px] pb-[110px]"
    >
      <motion.div
        style={{ y: bgY, scale: 1.25 }}
        className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
      >
        <Image
          src={bgImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="gradient-edge-bottom h-1/2 opacity-60" />
      <div className="sw-overlay opacity-50" />

      <div className="container-intrio relative z-[2]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className={description ? "md:col-span-8" : "md:col-span-12"}>
            <div className="hidden md:block h-[60px]" />
            <Reveal variant="fadeInUp" delay={0.2}>
              {isArticleTitle ? (
                <h1 className="mb-3 text-white text-[32px] md:text-[48px] leading-[1.1]">
                  {title}
                </h1>
              ) : (
                <h1 className="mb-3 text-white text-[42px] md:text-[60px] leading-[1.05]">
                  {title}
                </h1>
              )}
            </Reveal>

            <Reveal variant="fadeInUp">
              <ul className="flex flex-wrap items-center gap-2 m-0 pt-[10px] p-0 list-none text-[16px] font-semibold text-white">
                <li>
                  <Link
                    href="/"
                    className="text-white opacity-60 hover:opacity-100 no-underline transition-opacity"
                  >
                    Home
                  </Link>
                </li>
                <li className="flex items-center text-white">
                  <ChevronRight className="h-[13px] w-[13px]" />
                </li>
                <li className="text-[var(--primary-color)] font-bold">{crumb}</li>
              </ul>
            </Reveal>
          </div>

          {description && (
            <div className="md:col-span-4">
              <Reveal variant="fadeInRight" delay={0.2}>
                <p className="mb-0 text-white/90">{description}</p>
              </Reveal>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
