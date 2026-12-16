"use client";

import { MoveHorizontal } from "lucide-react";
import Image from "next/image";
import { useCallback, useRef, useState } from "react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  alt: string;
  initialPosition?: number;
  aspectClass?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Before",
  afterLabel = "After",
  alt,
  initialPosition = 50,
  aspectClass = "aspect-[16/10]",
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(
    Math.min(96, Math.max(4, initialPosition))
  );
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, Math.round(pct * 10) / 10)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={`Before and after comparison for ${alt}`}
      aria-valuemin={4}
      aria-valuemax={96}
      aria-valuenow={Math.round(position)}
      data-track={`Before-After Slider: ${alt}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onKeyDown={handleKeyDown}
      className={`relative w-full ${aspectClass} overflow-hidden select-none touch-none cursor-ew-resize bg-[var(--bg-dark-1)] border border-black/15 outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)]`}
    >
      {/* AFTER image (base full layer) */}
      <Image
        src={afterImage}
        alt={`${alt} — After`}
        fill
        sizes="(max-width: 1024px) 100vw, 70vw"
        draggable={false}
        className="object-cover pointer-events-none"
      />

      {/* BEFORE image (clipped overlay; subtle desaturated architectural grade so raw vs styled pops cleanly) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeImage}
          alt={`${alt} — Before`}
          fill
          sizes="(max-width: 1024px) 100vw, 70vw"
          draggable={false}
          className="object-cover pointer-events-none brightness-[0.86] contrast-[0.94]"
        />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute top-4 left-4 z-[3] px-3 py-1 bg-[var(--bg-dark-1)]/85 backdrop-blur-xs text-[#F0EBE5] text-[11px] uppercase tracking-[1.6px] font-semibold border border-white/15">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute top-4 right-4 z-[3] px-3 py-1 bg-[var(--primary-color)]/95 backdrop-blur-xs text-white text-[11px] uppercase tracking-[1.6px] font-semibold">
        {afterLabel}
      </span>

      {/* Divider line + Bronze Drag Handle */}
      <div
        className="pointer-events-none absolute top-0 bottom-0 z-[4] w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-[var(--primary-color)] text-white border-2 border-white shadow-lg flex items-center justify-center">
          <MoveHorizontal className="h-5 w-5" />
        </div>
      </div>

      {/* Subtle drag hint */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 z-[3] px-3 py-1 bg-black/50 backdrop-blur-xs text-white/90 text-[11px] uppercase tracking-[1.4px] hidden sm:block">
        Drag to Compare
      </div>
    </div>
  );
}
