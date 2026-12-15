"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useState } from "react";
import { BackToTop } from "@/components/layout/BackToTop";
import { ExtraDrawer } from "@/components/layout/ExtraDrawer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Preloader } from "@/components/layout/Preloader";
import { SmoothScroll } from "@/components/layout/SmoothScroll";

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [extraOpen, setExtraOpen] = useState(false);

  const isStudioRoute =
    pathname.startsWith("/admin") || pathname.startsWith("/login");

  if (isStudioRoute) {
    return (
      <>
        <SmoothScroll />
        {children}
      </>
    );
  }

  return (
    <>
      <SmoothScroll />
      <Preloader />
      <Header onOpenExtra={() => setExtraOpen(true)} />
      <ExtraDrawer isOpen={extraOpen} onClose={() => setExtraOpen(false)} />
      <div className="flex min-h-screen flex-col">
        <div className="flex-1">{children}</div>
        <Footer />
      </div>
      <BackToTop />
    </>
  );
}
