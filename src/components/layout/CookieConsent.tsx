"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Cookie, ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { FxButton } from "@/components/ui/FxButton";

const STORAGE_KEY = "intrio_cookie_consent_v1";
const COOKIE_NAME = "intrio_consent";
const CONSENT_EVENT = "intrio-cookie-consent-updated";
const OPEN_SETTINGS_EVENT = "intrio-open-cookie-settings";

export interface CookiePreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

const emptySubscribe = () => () => {};

function useHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

let cachedRaw: string | null = null;
let cachedPrefs: CookiePreferences | null = null;

function readConsent(): CookiePreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      cachedRaw = null;
      cachedPrefs = null;
      return null;
    }
    if (raw === cachedRaw) return cachedPrefs;
    const parsed = JSON.parse(raw) as CookiePreferences;
    if (parsed && parsed.essential === true) {
      cachedRaw = raw;
      cachedPrefs = parsed;
      return parsed;
    }
  } catch {
    // Ignore invalid storage
  }
  return null;
}

function subscribeConsent(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function saveConsent(prefs: CookiePreferences): void {
  if (typeof window === "undefined") return;
  const serialized = JSON.stringify(prefs);
  window.localStorage.setItem(STORAGE_KEY, serialized);
  cachedRaw = serialized;
  cachedPrefs = prefs;

  const mode =
    prefs.analytics && prefs.marketing
      ? "all"
      : !prefs.analytics && !prefs.marketing
      ? "essential"
      : "custom";

  document.cookie = `${COOKIE_NAME}=${mode}; path=/; max-age=15552000; SameSite=Lax`;
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function CookieConsent() {
  const hydrated = useHydrated();
  const savedPrefs = useSyncExternalStore(
    subscribeConsent,
    readConsent,
    () => null
  );

  const [manualOpen, setManualOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const handleOpen = () => {
      const existing = readConsent();
      if (existing) {
        setAnalytics(existing.analytics);
        setMarketing(existing.marketing);
      }
      setShowDetails(true);
      setManualOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, handleOpen);
  }, []);

  const isVisible = hydrated && (savedPrefs === null || manualOpen);

  const handleAcceptAll = () => {
    saveConsent({
      essential: true,
      analytics: true,
      marketing: true,
      updatedAt: new Date().toISOString(),
    });
    setManualOpen(false);
    setShowDetails(false);
  };

  const handleEssentialOnly = () => {
    saveConsent({
      essential: true,
      analytics: false,
      marketing: false,
      updatedAt: new Date().toISOString(),
    });
    setManualOpen(false);
    setShowDetails(false);
  };

  const handleSaveCustom = () => {
    saveConsent({
      essential: true,
      analytics,
      marketing,
      updatedAt: new Date().toISOString(),
    });
    setManualOpen(false);
    setShowDetails(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          role="dialog"
          aria-modal="false"
          aria-label="Cookie preferences"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed left-4 right-4 sm:right-auto sm:left-6 bottom-4 sm:bottom-6 z-[1015] w-auto sm:w-[440px] bg-[var(--bg-dark-1)] text-light border border-white/15 shadow-2xl p-6"
        >
          {/* Header Row */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-[var(--primary-color)] text-white flex items-center justify-center shrink-0">
                <Cookie className="h-4 w-4" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-[var(--primary-color)] font-semibold">
                  Privacy &amp; Cookies
                </div>
                <h3 className="text-[18px] leading-tight text-white mb-0">
                  Your Cookie Preferences
                </h3>
              </div>
            </div>

            {savedPrefs !== null && (
              <button
                type="button"
                onClick={() => setManualOpen(false)}
                aria-label="Close cookie preferences"
                className="text-white/60 hover:text-white cursor-pointer bg-transparent border-0 p-1"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <p className="text-[14px] leading-[1.6] text-white/80 mb-4">
            Intrio uses essential cookies for site security and optional analytics cookies to
            improve your interior design browsing experience.
          </p>

          {/* Expandable Preferences */}
          <AnimatePresence initial={false}>
            {showDetails && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="space-y-3 mb-5 pt-3 border-t border-white/15 text-[13px]">
                  <div className="flex items-center justify-between gap-3 p-3 bg-[var(--bg-dark-2)] border border-white/10">
                    <div>
                      <div className="font-semibold text-white inline-flex items-center gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Essential Cookies</span>
                      </div>
                      <div className="text-[12px] text-white/65">
                        Required for navigation and security.
                      </div>
                    </div>
                    <span className="text-[11px] uppercase tracking-wider text-emerald-400 font-semibold shrink-0">
                      Always On
                    </span>
                  </div>

                  <label className="flex items-center justify-between gap-3 p-3 bg-[var(--bg-dark-2)] border border-white/10 cursor-pointer">
                    <div>
                      <div className="font-semibold text-white">Analytics &amp; Performance</div>
                      <div className="text-[12px] text-white/65">
                        Helps us understand popular projects and articles.
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={analytics}
                      onChange={(e) => setAnalytics(e.target.checked)}
                      className="accent-[var(--primary-color)] h-4 w-4 shrink-0 cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between gap-3 p-3 bg-[var(--bg-dark-2)] border border-white/10 cursor-pointer">
                    <div>
                      <div className="font-semibold text-white">Marketing &amp; Personalization</div>
                      <div className="text-[12px] text-white/65">
                        Tailors studio updates and consultation offers.
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={marketing}
                      onChange={(e) => setMarketing(e.target.checked)}
                      className="accent-[var(--primary-color)] h-4 w-4 shrink-0 cursor-pointer"
                    />
                  </label>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-2.5">
            <FxButton
              label="Accept All"
              onClick={handleAcceptAll}
              className="!px-5 !py-1.5 !text-[13px] flex-1 sm:flex-initial"
            />

            {showDetails ? (
              <FxButton
                label="Save Preferences"
                variant="dark-trans"
                onClick={handleSaveCustom}
                className="!px-4 !py-1.5 !text-[13px] flex-1 sm:flex-initial"
              />
            ) : (
              <FxButton
                label="Essential Only"
                variant="dark-trans"
                onClick={handleEssentialOnly}
                className="!px-4 !py-1.5 !text-[13px] flex-1 sm:flex-initial"
              />
            )}

            <button
              type="button"
              onClick={() => setShowDetails((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-2 py-2 text-[12px] uppercase tracking-wider text-white/75 hover:text-white cursor-pointer bg-transparent border-0 ml-auto"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>{showDetails ? "Less" : "Customize"}</span>
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

export function CookieSettingsTrigger() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
      className="text-white/70 hover:text-[var(--primary-color)] text-[14px] underline-offset-4 hover:underline cursor-pointer bg-transparent border-0 p-0 transition-colors"
    >
      Cookie Settings
    </button>
  );
}
