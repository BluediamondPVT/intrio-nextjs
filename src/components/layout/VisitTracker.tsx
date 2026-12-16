"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const CONSENT_STORAGE_KEY = "intrio_cookie_consent_v1";
const SESSION_KEY = "intrio_sid_v1";

type QueuedEventType =
  | "session_start"
  | "page_view"
  | "page_leave"
  | "click"
  | "scroll"
  | "form_start";

interface QueuedEvent {
  type: QueuedEventType;
  path: string;
  label?: string;
  target?: string;
  elementType?: string;
  depth?: number;
  durationSec?: number;
  timestamp: number;
}

function isAnalyticsOptedOut(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { analytics?: boolean };
    return parsed.analytics === false;
  } catch {
    return false;
  }
}

function getOrCreateSession(): { sessionId: string; isNewSession: boolean } {
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY);
    if (existing) {
      return { sessionId: existing, isNewSession: false };
    }
    const created =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `sid-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    window.sessionStorage.setItem(SESSION_KEY, created);
    return { sessionId: created, isNewSession: true };
  } catch {
    return { sessionId: `sid-${Date.now()}`, isNewSession: false };
  }
}

function extractReadableLabel(el: HTMLElement): string {
  const custom = el.getAttribute("data-track");
  if (custom) return custom.trim().slice(0, 120);

  const aria = el.getAttribute("aria-label");
  if (aria && aria.trim()) return aria.trim().slice(0, 120);

  const rawText = (el.innerText || el.textContent || "")
    .replace(/\s+/g, " ")
    .trim();
  if (rawText) return rawText.slice(0, 120);

  const imgAlt = el.querySelector("img")?.getAttribute("alt");
  if (imgAlt && imgAlt.trim()) return imgAlt.trim().slice(0, 120);

  const href = el.getAttribute("href");
  if (href) return href.slice(0, 120);

  return el.tagName.toLowerCase();
}

export function VisitTracker() {
  const pathname = usePathname();
  const queueRef = useRef<QueuedEvent[]>([]);
  const sessionRef = useRef<{ sessionId: string; newPending: boolean } | null>(
    null
  );
  const currentPathRef = useRef<string>("");
  const pageEnterAtRef = useRef<number>(0);
  const scrollMilestonesRef = useRef<Set<number>>(new Set());
  const formStartedRef = useRef<Set<string>>(new Set());
  const lastClickRef = useRef<{ sig: string; at: number } | null>(null);

  const getClientInfo = () => {
    const params = new URLSearchParams(window.location.search);
    return {
      referrer: document.referrer || "",
      screen: `${window.screen.width}x${window.screen.height}`,
      language: navigator.language || "",
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
      utmSource: params.get("utm_source") || "",
      utmMedium: params.get("utm_medium") || "",
      utmCampaign: params.get("utm_campaign") || "",
    };
  };

  const flushEvents = (useBeacon = false) => {
    if (queueRef.current.length === 0) return;
    if (isAnalyticsOptedOut()) {
      queueRef.current = [];
      return;
    }

    const batch = queueRef.current.splice(0, 50);
    const session = sessionRef.current ?? {
      sessionId: getOrCreateSession().sessionId,
      newPending: false,
    };

    const payload = JSON.stringify({
      sessionId: session.sessionId,
      isNewSession: session.newPending,
      clientInfo: getClientInfo(),
      events: batch,
    });

    // Clear new-session flag after sending once
    if (sessionRef.current) {
      sessionRef.current.newPending = false;
    }

    if (useBeacon && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/analytics/events", blob);
      return;
    }

    void fetch("/api/analytics/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  };

  // Track route entry & route exit (with exact dwell time)
  useEffect(() => {
    if (!pathname) return;
    if (pathname.startsWith("/admin") || pathname.startsWith("/login")) return;
    if (isAnalyticsOptedOut()) return;

    const now = Date.now();

    if (!sessionRef.current) {
      const { sessionId, isNewSession } = getOrCreateSession();
      sessionRef.current = { sessionId, newPending: isNewSession };
      if (isNewSession) {
        queueRef.current.push({
          type: "session_start",
          path: pathname,
          label: "Started New Visit Session",
          elementType: "session",
          timestamp: now,
        });
      }
    }

    // Close previous page view if navigating between client routes
    if (currentPathRef.current && currentPathRef.current !== pathname) {
      const durationSec = Math.max(
        1,
        Math.round((now - pageEnterAtRef.current) / 1000)
      );
      queueRef.current.push({
        type: "page_leave",
        path: currentPathRef.current,
        label: `Left ${currentPathRef.current}`,
        durationSec,
        timestamp: now,
      });
    }

    if (currentPathRef.current !== pathname) {
      currentPathRef.current = pathname;
      pageEnterAtRef.current = now;
      scrollMilestonesRef.current = new Set();
      formStartedRef.current = new Set();

      queueRef.current.push({
        type: "page_view",
        path: pathname,
        label: document.title || pathname,
        elementType: "page",
        timestamp: now,
      });

      flushEvents(false);
    }
  });

  // Global listeners: Clicks, Scroll Milestones, Form Starts, Periodic Flush & Page Exit
  useEffect(() => {
    if (!pathname) return;
    if (pathname.startsWith("/admin") || pathname.startsWith("/login")) return;

    const onClick = (e: MouseEvent) => {
      if (isAnalyticsOptedOut()) return;
      const targetEl = e.target as HTMLElement | null;
      if (!targetEl) return;

      const interactive = targetEl.closest(
        'a, button, [role="button"], summary'
      ) as HTMLElement | null;
      if (!interactive) return;
      if (interactive.closest('[aria-label="Cookie preferences"]')) return;

      const label = extractReadableLabel(interactive);
      const href = interactive.getAttribute("href") || "";
      const sig = `${currentPathRef.current}|${label}|${href}`;
      const now = Date.now();

      if (
        lastClickRef.current &&
        lastClickRef.current.sig === sig &&
        now - lastClickRef.current.at < 500
      ) {
        return;
      }
      lastClickRef.current = { sig, at: now };

      const tag = interactive.tagName.toLowerCase();
      const elementType =
        tag === "a"
          ? "link"
          : interactive.hasAttribute("aria-expanded")
          ? "accordion"
          : "button";

      queueRef.current.push({
        type: "click",
        path: currentPathRef.current || window.location.pathname,
        label,
        target: href.slice(0, 200),
        elementType,
        timestamp: now,
      });

      if (queueRef.current.length >= 6) {
        flushEvents(false);
      }
    };

    const onScroll = () => {
      if (isAnalyticsOptedOut()) return;
      const doc = document.documentElement;
      const totalHeight = doc.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;

      const pct = Math.min(
        100,
        Math.round((window.scrollY / totalHeight) * 100)
      );
      const milestones = [25, 50, 75, 100];
      for (const m of milestones) {
        if (pct >= m && !scrollMilestonesRef.current.has(m)) {
          scrollMilestonesRef.current.add(m);
          queueRef.current.push({
            type: "scroll",
            path: currentPathRef.current || window.location.pathname,
            label: `Scrolled ${m}%`,
            depth: m,
            elementType: "scroll",
            timestamp: Date.now(),
          });
        }
      }
    };

    const onFocusIn = (e: FocusEvent) => {
      if (isAnalyticsOptedOut()) return;
      const el = e.target as HTMLElement | null;
      const form = el?.closest("form");
      if (!form) return;

      const formId = form.id || "form";
      if (formStartedRef.current.has(formId)) return;
      formStartedRef.current.add(formId);

      queueRef.current.push({
        type: "form_start",
        path: currentPathRef.current || window.location.pathname,
        label:
          formId === "contact_form"
            ? "Started Consultation Form"
            : `Started Form (${formId})`,
        target: `#${formId}`,
        elementType: "form",
        timestamp: Date.now(),
      });
    };

    const recordLeaveAndFlush = () => {
      if (!currentPathRef.current || pageEnterAtRef.current === 0) return;
      const now = Date.now();
      const durationSec = Math.max(
        1,
        Math.round((now - pageEnterAtRef.current) / 1000)
      );
      pageEnterAtRef.current = now;
      queueRef.current.push({
        type: "page_leave",
        path: currentPathRef.current,
        label: `Time spent on ${currentPathRef.current}`,
        durationSec,
        timestamp: now,
      });
      flushEvents(true);
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        recordLeaveAndFlush();
      }
    };

    const intervalId = setInterval(() => {
      flushEvents(false);
    }, 4000);

    document.addEventListener("click", onClick, { capture: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", recordLeaveAndFlush);

    return () => {
      clearInterval(intervalId);
      document.removeEventListener("click", onClick, { capture: true });
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pagehide", recordLeaveAndFlush);
    };
  });

  return null;
}
