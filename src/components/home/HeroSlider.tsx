"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import "swiper/css";
import "swiper/css/effect-creative";
import { Autoplay, EffectCreative } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Reveal } from "@/components/ui/Reveal";
import { useIsClient, useIsDesktop } from "@/hooks/useClientEnv";

const slides = ["/images/slider/1.webp", "/images/slider-wide/2.webp"];

const bottomHighlights = [
  { text: "Wooden, SPC & Epoxy 3D Flooring", delay: 0.8 },
  { text: "Stretch Ceilings & 3D Wallpapers", delay: 1.0 },
  { text: "Turnkey Bhiwandi & Thane Interiors", delay: 1.2 },
];

export function HeroSlider() {
  const { scrollY } = useScroll();
  const mounted = useIsClient();
  const isDesktop = useIsDesktop();

  const scale = useTransform(scrollY, [0, 800], [1, isDesktop ? 1.5 : 1]);

  return (
    <section
      id="section-intro"
      className="bg-[var(--bg-dark-1)] text-light relative overflow-hidden z-[1000] p-0"
    >
      <div className="min-h-[800px] relative">
        {/* Main Hero Copy */}
        <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full z-[2]">
          <div className="container-intrio">
            <div className="w-full">
              <h1 className="fs-sm-10vw mb-6">
                <Reveal variant="fadeInLeft">
                  <span className="block text-left">Inspired Spaces</span>
                </Reveal>
                <Reveal variant="fadeInRight" delay={0.2}>
                  <span className="block lg:text-right">Elevated Living</span>
                </Reveal>
              </h1>
            </div>

            <div className="lg:ml-[8.333333%] lg:w-1/3">
              <Reveal variant="fadeInLeft" delay={0.4}>
                <p className="mb-0">
                  We transform homes &amp; commercial spaces across Thane and Bhiwandi with waterproof
                  wooden &amp; SPC flooring, seamless epoxy 3D floors, backlit stretch ceilings, custom
                  3D wallpapers, and turnkey modular interiors.
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Bottom 3 Highlights */}
        <div className="hidden md:block absolute w-full bottom-0 left-0 z-[2] pb-6">
          <div className="container-intrio">
            <div className="flex justify-between">
              {bottomHighlights.map((item) => (
                <Reveal key={item.text} variant="fadeInRight" delay={item.delay}>
                  <div>{item.text}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Background Swiper with Skrollr-parity Scroll Scale */}
        <motion.div
          style={{ scale }}
          className="absolute inset-0 w-full h-full bg-[var(--bg-dark-1)] will-change-transform"
        >
          {mounted ? (
            <Swiper
              modules={[Autoplay, EffectCreative]}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              loop
              spaceBetween={0}
              effect="creative"
              speed={1500}
              creativeEffect={{
                prev: {
                  scale: 1.1,
                  opacity: 0,
                  translate: [0, 0, 0],
                },
                next: {
                  scale: 1.3,
                  opacity: 0,
                  translate: [0, 0, 0],
                },
              }}
              className="w-full h-full [&_.swiper-wrapper]:h-full"
            >
              {slides.map((src, idx) => (
                <SwiperSlide key={src} className="w-full h-full">
                  <div className="w-full h-full relative">
                    <Image
                      src={src}
                      alt={`Eagle Interior Wala interior and 3D flooring showcase ${idx + 1}`}
                      fill
                      priority={idx === 0}
                      sizes="100vw"
                      className="object-cover"
                    />
                    <div className="sw-overlay opacity-50" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="w-full h-full relative">
              <Image
                src={slides[0]}
                alt="Intrio luxury interior showcase 1"
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              <div className="sw-overlay opacity-50" />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
