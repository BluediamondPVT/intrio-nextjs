"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Reveal } from "@/components/ui/Reveal";
import { homeServices, type ServiceItem } from "@/data/services";
import { useIsClient } from "@/hooks/useClientEnv";

export function HomeServicesSection({
  services,
}: {
  services?: ServiceItem[];
}) {
  const list = services && services.length > 0 ? services : homeServices;
  const swiperRef = useRef<SwiperInstance | null>(null);
  const mounted = useIsClient();

  return (
    <section className="bg-color-op-1 intrio-section">
      <div className="container-intrio">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 items-center justify-between">
          <div>
            <Reveal variant="fadeIn" delay={0.2}>
              <div className="subtitle">Our Services</div>
              <h2 className="mb-0">Design Solutions Made for Living</h2>
            </Reveal>
          </div>

          <div>
            <p className="mb-0">
              We craft refined interior spaces with thoughtful planning and detail, combining style
              and comfort to create functional environments that reflect your personality and
              elevate everyday living with timeless appeal.
            </p>
          </div>

          <div className="flex lg:justify-end">
            <div className="flex items-center gap-[6px]">
              <button
                type="button"
                aria-label="Previous service"
                onClick={() => swiperRef.current?.slidePrev()}
                className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[var(--primary-color)] text-white hover:opacity-80 transition-opacity cursor-pointer"
              >
                <ChevronLeft className="h-[20px] w-[20px]" />
              </button>
              <button
                type="button"
                aria-label="Next service"
                onClick={() => swiperRef.current?.slideNext()}
                className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[var(--primary-color)] text-white hover:opacity-80 transition-opacity cursor-pointer"
              >
                <ChevronRight className="h-[20px] w-[20px]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full px-4">
        {mounted ? (
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            centeredSlides
            loop
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              600: { slidesPerView: 2 },
              1000: { slidesPerView: 4 },
            }}
          >
            {list.map((service) => (
              <SwiperSlide key={service.slug}>
                <div className="hover relative overflow-hidden">
                  <Link
                  href={`/services/${service.slug}`}
                  className="block relative text-white overflow-hidden"
                >
                    <Image
                      src="/images/misc/up-right-arrow.webp"
                      alt=""
                      width={80}
                      height={80}
                      className="absolute top-0 right-0 z-[2] w-[80px] p-5 hover-op-1"
                    />
                    <div className="absolute bottom-0 left-0 z-[4] p-6 pb-2">
                      <h2 className="fs-40 text-white mb-2">{service.title}</h2>
                    </div>
                    <div className="relative overflow-hidden">
                      <Reveal variant="scaleIn" duration={1.5}>
                        <Image
                          src={service.image}
                          alt={service.title}
                          width={700}
                          height={900}
                          sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw"
                          className="w-full h-auto hover-scale-1-2"
                        />
                      </Reveal>
                    </div>
                    <div className="gradient-edge-bottom h-[70%]" />
                  </Link>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px]">
            {list.slice(0, 4).map((service) => (
              <div key={service.slug} className="hover relative overflow-hidden">
                <Link
                  href={`/services/${service.slug}`}
                  className="block relative text-white overflow-hidden"
                >
                  <div className="absolute bottom-0 left-0 z-[4] p-6 pb-2">
                    <h2 className="fs-40 text-white mb-2">{service.title}</h2>
                  </div>
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={700}
                    height={900}
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="w-full h-auto"
                  />
                  <div className="gradient-edge-bottom h-[70%]" />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
