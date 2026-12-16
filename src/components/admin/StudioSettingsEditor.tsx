"use client";

import { CheckCircle2, Globe, MessageCircle, Phone, Video } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { AdminSecurityPanel } from "@/components/admin/AdminSecurityPanel";
import { IndexNowPanel } from "@/components/admin/IndexNowPanel";
import { FxButton } from "@/components/ui/FxButton";
import { Reveal } from "@/components/ui/Reveal";
import {
  defaultStudioSettings,
  toYouTubeEmbedUrl,
  type StudioSettingsData,
} from "@/data/settings";

export function StudioSettingsEditor() {
  const router = useRouter();
  const [form, setForm] = useState<StudioSettingsData>(defaultStudioSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadSettings() {
      try {
        const res = await fetch("/api/settings");
        const data = (await res.json()) as { settings?: StudioSettingsData };
        if (active && res.ok && data.settings) {
          setForm(data.settings);
        }
      } catch {
        // Keep defaults on error
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadSettings();
    return () => {
      active = false;
    };
  }, []);

  const updateField = <K extends keyof StudioSettingsData>(
    key: K,
    value: StudioSettingsData[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const updateSocial = (
    key: keyof StudioSettingsData["social"],
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      social: { ...prev.social, [key]: value },
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSavedMsg(null);

    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await res.json()) as {
        settings?: StudioSettingsData;
        error?: string;
      };

      if (!res.ok || !data.settings) {
        setError(data.error || "Failed to save studio settings.");
        return;
      }

      setForm(data.settings);
      setSavedMsg(
        "Studio settings updated! Floating toolbar, footer, drawer, social icons, and homepage video are now live."
      );
      router.refresh();
    } catch {
      setError("Network error while saving settings.");
    } finally {
      setSaving(false);
    }
  };

  const labelClass =
    "block text-[12px] uppercase tracking-wider font-semibold text-[var(--heading-font-color)] mb-2";
  const inputClass =
    "w-full px-3.5 py-2.5 bg-white border border-black/15 text-[var(--heading-font-color)] outline-none focus:border-[var(--primary-color)] transition-colors";

  if (loading) {
    return (
      <div className="bg-[var(--bg-light)] border border-black/10 p-12 text-center">
        <div className="subtitle mb-2">Studio Settings</div>
        <p className="mb-0">Loading studio configuration from MongoDB...</p>
      </div>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <Reveal variant="fadeInUp">
            <div className="subtitle">No-Code Site Control</div>
            <h1 className="text-[36px] md:text-[52px] leading-[1] mb-2">
              Studio Settings
            </h1>
            <p className="mb-0">
              Update WhatsApp, phone, email, address, social profiles, and homepage promo video in real time.
            </p>
          </Reveal>
        </div>

        <FxButton
          type="submit"
          disabled={saving}
          label={saving ? "Saving..." : "Save All Settings"}
          arrow
        />
      </div>

      {error && (
        <div className="px-4 py-3 bg-red-950/5 border-l-2 border-red-700 text-red-800 text-[14px]">
          {error}
        </div>
      )}

      {savedMsg && (
        <div className="px-5 py-3.5 bg-[var(--bg-dark-1)] text-white flex items-center gap-3 border-l-4 border-[var(--primary-color)]">
          <CheckCircle2 className="h-5 w-5 text-[var(--primary-color)] shrink-0" />
          <span className="text-[14px]">{savedMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Left: Contact & Floating Toolbar */}
        <div className="xl:col-span-6 space-y-6">
          <div className="bg-[var(--bg-light)] border border-black/10 p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between">
              <div className="subtitle mb-0">Contact &amp; Footer NAP</div>
              <Phone className="h-4 w-4 text-[var(--primary-color)]" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="set-brand" className={labelClass}>
                  Studio Name
                </label>
                <input
                  id="set-brand"
                  type="text"
                  value={form.brandName}
                  onChange={(e) => updateField("brandName", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="set-email" className={labelClass}>
                  Public Email
                </label>
                <input
                  id="set-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="set-phone-disp" className={labelClass}>
                  Phone (Display Text)
                </label>
                <input
                  id="set-phone-disp"
                  type="text"
                  value={form.phoneDisplay}
                  onChange={(e) => updateField("phoneDisplay", e.target.value)}
                  placeholder="+91 98765 43210"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="set-phone-e164" className={labelClass}>
                  Phone (Call Link / E.164)
                </label>
                <input
                  id="set-phone-e164"
                  type="text"
                  value={form.phoneE164}
                  onChange={(e) => updateField("phoneE164", e.target.value)}
                  placeholder="+919876543210"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="set-address" className={labelClass}>
                Studio Address
              </label>
              <input
                id="set-address"
                type="text"
                value={form.address}
                onChange={(e) => updateField("address", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="set-hours" className={labelClass}>
                Working Hours
              </label>
              <input
                id="set-hours"
                type="text"
                value={form.hours}
                onChange={(e) => updateField("hours", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="bg-[var(--bg-light)] border border-black/10 p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between">
              <div className="subtitle mb-0">Floating Bottom-Right Toolbar</div>
              <MessageCircle className="h-4 w-4 text-[#15803d]" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="set-wa-digits" className={labelClass}>
                  WhatsApp Number (With Country Code)
                </label>
                <input
                  id="set-wa-digits"
                  type="text"
                  value={form.whatsappDigits}
                  onChange={(e) => updateField("whatsappDigits", e.target.value)}
                  placeholder="919876543210"
                  className={inputClass}
                />
                <p className="mt-1 mb-0 text-[12px] opacity-70">
                  Digits only, e.g. <code>919876543210</code> or <code>12125550134</code>.
                </p>
              </div>

              <div>
                <label htmlFor="set-lead-cc" className={labelClass}>
                  Default Lead Reply Code
                </label>
                <input
                  id="set-lead-cc"
                  type="text"
                  value={form.defaultLeadCountryCode}
                  onChange={(e) =>
                    updateField("defaultLeadCountryCode", e.target.value)
                  }
                  placeholder="91"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="set-wa-msg" className={labelClass}>
                Pre-Filled WhatsApp Greeting
              </label>
              <textarea
                id="set-wa-msg"
                rows={2}
                value={form.whatsappPrefill}
                onChange={(e) => updateField("whatsappPrefill", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Right: Social Links & Homepage Video */}
        <div className="xl:col-span-6 space-y-6">
          <div className="bg-[var(--bg-light)] border border-black/10 p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <div className="subtitle mb-0">Social Media Profiles</div>
              <Globe className="h-4 w-4 text-[var(--primary-color)]" />
            </div>

            <div>
              <label htmlFor="soc-ig" className={labelClass}>
                Instagram URL
              </label>
              <input
                id="soc-ig"
                type="url"
                value={form.social.instagram}
                onChange={(e) => updateSocial("instagram", e.target.value)}
                placeholder="https://instagram.com/yourstudio"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="soc-fb" className={labelClass}>
                Facebook URL
              </label>
              <input
                id="soc-fb"
                type="url"
                value={form.social.facebook}
                onChange={(e) => updateSocial("facebook", e.target.value)}
                placeholder="https://facebook.com/yourstudio"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="soc-yt" className={labelClass}>
                YouTube Channel URL
              </label>
              <input
                id="soc-yt"
                type="url"
                value={form.social.youtube}
                onChange={(e) => updateSocial("youtube", e.target.value)}
                placeholder="https://youtube.com/@yourstudio"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="soc-x" className={labelClass}>
                X (Twitter) URL
              </label>
              <input
                id="soc-x"
                type="url"
                value={form.social.twitter}
                onChange={(e) => updateSocial("twitter", e.target.value)}
                placeholder="https://x.com/yourstudio"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="soc-wa" className={labelClass}>
                Footer WhatsApp Link
              </label>
              <input
                id="soc-wa"
                type="url"
                value={form.social.whatsapp}
                onChange={(e) => updateSocial("whatsapp", e.target.value)}
                placeholder="https://wa.me/919876543210"
                className={inputClass}
              />
            </div>
          </div>

          <div className="bg-[var(--bg-light)] border border-black/10 p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <div className="subtitle mb-0">Homepage Video Showcase</div>
              <Video className="h-4 w-4 text-[var(--primary-color)]" />
            </div>

            <div>
              <label htmlFor="set-yt-video" className={labelClass}>
                YouTube Watch / Share / Embed URL
              </label>
              <input
                id="set-yt-video"
                type="text"
                value={form.youtubeVideoUrl}
                onChange={(e) => updateField("youtubeVideoUrl", e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className={inputClass}
              />
              <p className="mt-1.5 mb-0 text-[12px] opacity-75">
                Resolved Embed URL: <code>{toYouTubeEmbedUrl(form.youtubeVideoUrl)}</code>
              </p>
            </div>
          </div>
        </div>
      </div>
      </form>
      <IndexNowPanel />
      <AdminSecurityPanel />
    </>
  );
}
