"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useState } from "react";
import { BackToTop } from "@/components/layout/BackToTop";
import { ClarityScript } from "@/components/layout/ClarityScript";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { ExtraDrawer } from "@/components/layout/ExtraDrawer";
import { FloatingContactBar } from "@/components/layout/FloatingContactBar";
import { Footer } from "@/components/layout/Footer";
import { GoogleAnalyticsScript } from "@/components/layout/GoogleAnalyticsScript";
import { Header } from "@/components/layout/Header";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { VisitTracker } from "@/components/layout/VisitTracker";
import {
  defaultStudioSettings,
  type StudioSettingsData,
} from "@/data/settings";

export function SiteShell({
  children,
  settings = defaultStudioSettings,
}: {
  children: ReactNode;
  settings?: StudioSettingsData;
}) {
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
      <ExtraDrawer
        isOpen={extraOpen}
        onClose={() => setExtraOpen(false)}
        settings={settings}
      />
      <div className="flex min-h-screen flex-col">
        <div className="flex-1">{children}</div>
        <Footer settings={settings} />
      </div>
      <BackToTop />
      <FloatingContactBar settings={settings} />
      <CookieConsent />
      <VisitTracker />
      <ClarityScript />
      <GoogleAnalyticsScript />
    </>
  );
}
