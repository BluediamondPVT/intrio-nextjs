"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Star } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { testimonials } from "@/data/testimonials";
import { useIsClient } from "@/hooks/useClientEnv";

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mounted = useIsClient();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section
      ref={sectionRef}
      className="text-light relative overflow-hidden intrio-section bg-[var(--bg-dark-1)]"
    >
      {/* Jarallax Parallax Background */}
      <motion.div
        style={{ y: bgY, scale: 1.25 }}
        className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
      >
        <Image
          src="/images/background/1.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="sw-overlay opacity-60" />

      <div className="container-intrio relative z-[2]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 justify-center">
          <div className="md:col-span-4">
            <div className="subtitle">Testimonials</div>
          </div>

          <div className="md:col-span-7">
            {mounted ? (
              <Swiper
                modules={[Autoplay, Pagination]}
                loop
                autoplay={{ delay: 4500, disableOnInteraction: false }}
                pagination={{
                  clickable: true,
                  el: ".testimonials-dots",
                }}
                className="w-full"
              >
                {testimonials.map((item) => (
                  <SwiperSlide key={item.author}>
                    <div>
                      <div className="flex items-center gap-1 mb-4 text-white">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-[16px] w-[16px] fill-current"
                          />
                        ))}
                      </div>
                      <h2 className="mb-4 text-white">{item.quote}</h2>
                      <span className="text-white/90">{item.author}</span>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <div>
                <div className="flex items-center gap-1 mb-4 text-white">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-[16px] w-[16px] fill-current" />
                  ))}
                </div>
                <h2 className="mb-4 text-white">{testimonials[0].quote}</h2>
                <span className="text-white/90">{testimonials[0].author}</span>
              </div>
            )}

            <div className="testimonials-dots flex items-center justify-center gap-[10px] mt-[25px] [&_.swiper-pagination-bullet]:w-[8px] [&_.swiper-pagination-bullet]:h-[8px] [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:bg-white/25 [&_.swiper-pagination-bullet]:opacity-100 [&_.swiper-pagination-bullet]:cursor-pointer [&_.swiper-pagination-bullet-active]:!bg-white" />
          </div>
        </div>
      </div>
    </section>
  );
}
