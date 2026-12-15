"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useState } from "react";
import { BackToTop } from "@/components/layout/BackToTop";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { ExtraDrawer } from "@/components/layout/ExtraDrawer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { VisitTracker } from "@/components/layout/VisitTracker";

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
      <Header onOpenExtra={() => setExtraOpen(true)} />
      <ExtraDrawer isOpen={extraOpen} onClose={() => setExtraOpen(false)} />
      <div className="flex min-h-screen flex-col">
        <div className="flex-1">{children}</div>
        <Footer />
      </div>
      <BackToTop />
      <CookieConsent />
      <VisitTracker />
    </>
  );
}
