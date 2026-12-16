"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  GOOGLE_MAPS_PROFILE_URL,
  GOOGLE_PROFILE_RATING,
  GOOGLE_PROFILE_REVIEW_COUNT,
} from "@/data/settings";
import { testimonials as defaultTestimonials, type TestimonialItem } from "@/data/testimonials";
import { useIsClient } from "@/hooks/useClientEnv";

export function TestimonialsSection({
  items,
}: {
  items?: TestimonialItem[];
}) {
  const list = items && items.length > 0 ? items : defaultTestimonials;
  const googleCount = Math.max(
    GOOGLE_PROFILE_REVIEW_COUNT,
    list.filter((i) => i.source === "google").length
  );
  const avgRating = GOOGLE_PROFILE_RATING.toFixed(1);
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
          <div className="md:col-span-4 space-y-4">
            <div className="subtitle mb-0">Testimonials</div>
            <a
              href={GOOGLE_MAPS_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-4 py-2.5 bg-white/10 hover:bg-white/15 border border-white/15 backdrop-blur-xs no-underline transition-colors"
            >
              <Image
                src="/images/misc/google-icon.svg"
                alt="Google Reviews"
                width={18}
                height={18}
                className="w-[18px] h-[18px]"
              />
              <div className="text-[12.5px] leading-tight">
                <div className="font-semibold text-white">
                  {avgRating} ★ Rated on Google
                </div>
                <div className="text-[11px] text-[#E8C8AC]">
                  {googleCount}+ Verified Google Reviews →
                </div>
              </div>
            </a>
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
                {list.map((item, idx) => {
                  const stars = Math.min(5, Math.max(1, item.rating ?? 5));
                  return (
                    <SwiperSlide key={item.id || `${item.author}-${idx}`}>
                      <div>
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                          <div className="flex items-center gap-1 text-white">
                            {Array.from({ length: stars }).map((_, i) => (
                              <Star
                                key={i}
                                className="h-[16px] w-[16px] fill-current"
                              />
                            ))}
                          </div>
                          {item.source === "google" && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-white/10 border border-white/15 text-[11px] uppercase tracking-wider text-white/90">
                              <Image
                                src="/images/misc/google-icon.svg"
                                alt=""
                                width={12}
                                height={12}
                                className="w-3 h-3"
                              />
                              Verified Google Review
                            </span>
                          )}
                        </div>
                        <h2 className="mb-4 text-white">{item.quote}</h2>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-white/90 font-medium">
                            {item.author}
                            {item.city ? ` · ${item.city}` : ""}
                          </span>
                          {item.googleReviewUrl && (
                            <a
                              href={item.googleReviewUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[12px] text-[#E8C8AC] hover:text-white no-underline transition-colors"
                            >
                              <span>View on Google</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            ) : (
              <div>
                <div className="flex items-center gap-1 mb-4 text-white">
                  {Array.from({ length: Math.min(5, Math.max(1, list[0].rating ?? 5)) }).map((_, i) => (
                    <Star key={i} className="h-[16px] w-[16px] fill-current" />
                  ))}
                </div>
                <h2 className="mb-4 text-white">{list[0].quote}</h2>
                <span className="text-white/90">{list[0].author}</span>
              </div>
            )}

            <div className="testimonials-dots flex items-center justify-center gap-[10px] mt-[25px] [&_.swiper-pagination-bullet]:w-[8px] [&_.swiper-pagination-bullet]:h-[8px] [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:bg-white/25 [&_.swiper-pagination-bullet]:opacity-100 [&_.swiper-pagination-bullet]:cursor-pointer [&_.swiper-pagination-bullet-active]:!bg-white" />
          </div>
        </div>
      </div>
    </section>
  );
}
