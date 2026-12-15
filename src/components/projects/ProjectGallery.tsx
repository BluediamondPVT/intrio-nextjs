"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const fallbackGallery = [
  "/images/misc/l1.webp",
  "/images/misc/l2.webp",
  "/images/misc/l3.webp",
];

interface ProjectGalleryProps {
  images?: string[];
  projectTitle?: string;
}

export function ProjectGallery({
  images,
  projectTitle = "Project",
}: ProjectGalleryProps) {
  const galleryImages = images && images.length > 0 ? images : fallbackGallery;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((prev) => ((prev ?? 0) + 1) % galleryImages.length);
      if (e.key === "ArrowLeft")
        setActiveIndex((prev) =>
          ((prev ?? 0) - 1 + galleryImages.length) % galleryImages.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, galleryImages.length]);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {galleryImages.map((src, idx) => (
          <button
            key={`${src}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="block w-full p-0 border-0 bg-transparent cursor-pointer hover relative overflow-hidden"
          >
            <div className="relative overflow-hidden">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full p-6 z-[3] text-center text-white hover-op-1">
                View
              </div>
              <div className="absolute inset-0 bg-black/50 hover-op-1 z-[2]" />
              <Image
                src={src}
                alt={`${projectTitle} detail ${idx + 1}`}
                width={800}
                height={600}
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="w-full h-auto aspect-[4/3] object-cover hover-scale-1-2 block"
              />
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${projectTitle} gallery lightbox`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[2000] bg-black/90 flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close image"
              className="absolute top-6 right-6 text-white hover:text-white/75 cursor-pointer"
            >
              <X className="h-8 w-8" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(
                  (activeIndex - 1 + galleryImages.length) % galleryImages.length
                );
              }}
              aria-label="Previous image"
              className="absolute left-4 md:left-8 text-white hover:text-white/75 cursor-pointer"
            >
              <ChevronLeft className="h-9 w-9" />
            </button>

            <Image
              src={galleryImages[activeIndex]}
              alt={`${projectTitle} enlarged view ${activeIndex + 1}`}
              width={1400}
              height={1050}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[90vw] w-auto h-auto object-contain"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % galleryImages.length);
              }}
              aria-label="Next image"
              className="absolute right-4 md:right-8 text-white hover:text-white/75 cursor-pointer"
            >
              <ChevronRight className="h-9 w-9" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
