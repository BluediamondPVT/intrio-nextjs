"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import { ProjectCard } from "@/components/common/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import type { ProjectItem } from "@/data/projects";
import { useIsClient } from "@/hooks/useClientEnv";

interface RelatedProjectsCarouselProps {
  projects: ProjectItem[];
  currentSlug?: string;
}

export function RelatedProjectsCarousel({
  projects,
  currentSlug,
}: RelatedProjectsCarouselProps) {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const mounted = useIsClient();

  const related = projects.filter(
    (project) => project.published && project.slug !== currentSlug
  );

  if (related.length === 0) return null;

  return (
    <section className="bg-color-op-1 intrio-section">
      <div className="container-intrio">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <div className="subtitle">Project Details</div>
            <Reveal variant="fadeInRight" delay={0.2}>
              <h2 className="mb-0">Related Projects</h2>
            </Reveal>
          </div>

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

        {mounted ? (
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            loop={related.length > 2}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              600: { slidesPerView: 2 },
            }}
          >
            {related.map((project) => (
              <SwiperSlide key={project.slug}>
                <ProjectCard project={project} />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px]">
            {related.slice(0, 2).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
