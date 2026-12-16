"use client";

import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > 100);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className={`fixed right-[20px] z-[1020] flex h-[44px] w-[44px] items-center justify-center bg-[var(--bg-dark-2)] border border-white/15 text-white shadow-lg transition-all duration-300 hover:bg-[var(--primary-color)] cursor-pointer ${
        show ? "bottom-[180px] opacity-100" : "bottom-[160px] opacity-0 pointer-events-none"
      }`}
    >
      <ChevronUp className="h-[18px] w-[18px]" strokeWidth={2.2} />
    </button>
  );
}
