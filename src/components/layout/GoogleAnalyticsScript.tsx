"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";

const CONSENT_STORAGE_KEY = "intrio_cookie_consent_v1";
const CONSENT_EVENT = "intrio-cookie-consent-updated";

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function canLoadAnalytics(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return true;
    const parsed = JSON.parse(raw) as { analytics?: boolean };
    return parsed.analytics !== false;
  } catch {
    return true;
  }
}

export function GoogleAnalyticsScript() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const allowed = useSyncExternalStore(
    subscribe,
    canLoadAnalytics,
    () => false
  );

  if (!gaId || !allowed) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('consent', 'default', { 'analytics_storage': 'granted' }); gtag('config', '${gaId}');`}
      </Script>
    </>
  );
}
