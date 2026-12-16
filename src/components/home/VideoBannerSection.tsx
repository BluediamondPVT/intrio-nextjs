"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { toYouTubeEmbedUrl } from "@/data/settings";
import { useIsDesktop } from "@/hooks/useClientEnv";

export function VideoBannerSection({
  youtubeVideoUrl,
}: {
  youtubeVideoUrl?: string;
}) {
  const embedUrl = toYouTubeEmbedUrl(youtubeVideoUrl || "");
  const sectionRef = useRef<HTMLElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const isDesktop = useIsDesktop();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, isDesktop ? 1.5 : 1]);

  return (
    <>
      <section ref={sectionRef} aria-label="Studio video" className="p-0 relative overflow-hidden">
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          aria-label="Play studio video"
          className="block w-full p-0 border-0 bg-transparent text-left cursor-pointer hover relative overflow-hidden"
        >
          <motion.div
            style={{ scale }}
            className="relative overflow-hidden will-change-transform"
          >
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full text-white text-center z-[2]">
              <Reveal variant="scaleIn">
                <div className="group mx-auto w-[120px] h-[120px] rounded-full bg-[var(--bg-dark-1)] flex items-center justify-center transition-transform duration-300">
                  <span
                    className="block w-0 h-0 ml-[6px] border-t-[15px] border-t-transparent border-l-[20px] border-l-white border-b-[15px] border-b-transparent transition-transform duration-300 group-hover:scale-125"
                  />
                </div>
              </Reveal>
            </div>
            <div className="absolute inset-0 bg-[var(--bg-dark-1)] hover-op-05 z-[1]" />
            <Image
              src="/images/background/2.webp"
              alt="Interior design video showcase"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </motion.div>
        </button>
      </section>

      {/* YouTube Lightbox Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[2000] bg-black/85 flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[900px] aspect-video bg-black"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close video"
                className="absolute -top-10 right-0 text-white hover:text-white/75 cursor-pointer"
              >
                <X className="h-7 w-7" />
              </button>
              <iframe
                src={embedUrl}
                title="Interior Design Video"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
