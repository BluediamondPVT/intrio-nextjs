"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Reveal } from "@/components/ui/Reveal";
import { teamMembers } from "@/data/team";
import { useIsClient } from "@/hooks/useClientEnv";

function TeamCard({ name, role, image }: { name: string; role: string; image: string }) {
  const iconClass =
    "flex h-[36px] w-[36px] items-center justify-center rounded-[6px] bg-black/5 text-[var(--heading-font-color)] hover:bg-[var(--primary-color)] hover:text-white transition-colors";

  return (
    <div className="bg-light overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-2 items-center">
        <div>
          <Image
            src={image}
            alt={name}
            width={600}
            height={700}
            sizes="(max-width: 640px) 100vw, 25vw"
            className="w-full h-auto block"
          />
        </div>
        <div className="p-6 text-center">
          <h3 className="mb-0">{name}</h3>
          <p className="mb-3">{role}</p>
          <div className="flex items-center justify-center gap-[6px]">
            <a href="#" aria-label="Facebook" className={iconClass}>
              <svg className="h-[14px] w-[14px]" viewBox="0 0 320 512" fill="currentColor">
                <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
              </svg>
            </a>
            <a href="#" aria-label="X Twitter" className={iconClass}>
              <svg className="h-[14px] w-[14px]" viewBox="0 0 512 512" fill="currentColor">
                <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
              </svg>
            </a>
            <a href="#" aria-label="Instagram" className={iconClass}>
              <svg className="h-[14px] w-[14px]" viewBox="0 0 448 512" fill="currentColor">
                <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TeamSection() {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const mounted = useIsClient();

  return (
    <section className="intrio-section">
      <div className="container-intrio">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8 items-center justify-between">
          <div>
            <Reveal variant="fadeIn" delay={0.2}>
              <div className="subtitle">Our Team</div>
              <h2 className="mb-0">Meet the Experts Behind Our Work</h2>
            </Reveal>
          </div>

          <div>
            <p className="mb-0">
              Our team of passionate professionals delivers exceptional results. With diverse
              expertise and a shared vision, we bring innovative ideas to life and exceed
              expectations.
            </p>
          </div>

          <div className="flex lg:justify-end">
            <div className="flex items-center gap-[6px]">
              <button
                type="button"
                aria-label="Previous team member"
                onClick={() => swiperRef.current?.slidePrev()}
                className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[var(--primary-color)] text-white hover:opacity-80 transition-opacity cursor-pointer"
              >
                <ChevronLeft className="h-[20px] w-[20px]" />
              </button>
              <button
                type="button"
                aria-label="Next team member"
                onClick={() => swiperRef.current?.slideNext()}
                className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[var(--primary-color)] text-white hover:opacity-80 transition-opacity cursor-pointer"
              >
                <ChevronRight className="h-[20px] w-[20px]" />
              </button>
            </div>
          </div>
        </div>

        {mounted ? (
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            loop
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              600: { slidesPerView: 2 },
            }}
          >
            {teamMembers.map((member) => (
              <SwiperSlide key={member.name}>
                <TeamCard {...member} />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px]">
            {teamMembers.map((member) => (
              <TeamCard key={member.name} {...member} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
