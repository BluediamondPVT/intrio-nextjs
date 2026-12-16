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

function canLoadClarity(): boolean {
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

export function ClarityScript() {
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;
  const allowed = useSyncExternalStore(
    subscribe,
    canLoadClarity,
    () => false
  );

  if (!clarityId || !allowed) return null;

  return (
    <Script id="ms-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${clarityId}");`}
    </Script>
  );
}
