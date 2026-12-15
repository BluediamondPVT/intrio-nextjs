"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import { ProjectCard } from "@/components/common/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { defaultProjects, type ProjectItem } from "@/data/projects";
import { useIsClient } from "@/hooks/useClientEnv";

interface HomeProjectsSectionProps {
  projects?: ProjectItem[];
}

export function HomeProjectsSection({
  projects = defaultProjects,
}: HomeProjectsSectionProps) {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const mounted = useIsClient();

  return (
    <section className="intrio-section">
      <div className="container-intrio">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 items-center justify-between">
          <div>
            <Reveal variant="fadeIn" delay={0.2}>
              <div className="subtitle">Latest Projects</div>
              <h2 className="mb-2">Thoughtfully Designed Spaces That Inspire</h2>
            </Reveal>
          </div>

          <div>
            <p className="mb-0">
              Explore a curated selection of our recent interior projects, where each space is
              thoughtfully designed to balance aesthetics and function while showcasing our
              attention to detail and timeless design approach.
            </p>
          </div>

          <div className="flex lg:justify-end">
            <div className="flex items-center gap-[6px]">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => swiperRef.current?.slidePrev()}
                className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[var(--primary-color)] text-white hover:opacity-80 transition-opacity cursor-pointer"
              >
                <ChevronLeft className="h-[20px] w-[20px]" />
              </button>
              <button
                type="button"
                aria-label="Next project"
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
            loop={projects.length > 2}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              600: { slidesPerView: 2 },
            }}
          >
            {projects.map((project) => (
              <SwiperSlide key={project.slug}>
                <ProjectCard project={project} />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px]">
            {projects.slice(0, 2).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
