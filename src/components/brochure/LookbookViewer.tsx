"use client";

import {
  BookOpenCheck,
  Check,
  Download,
  Lock,
  MessageCircle,
  Printer,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { FINISH_TIERS } from "@/data/calculator";
import type { ProjectItem } from "@/data/projects";
import type { ServiceItem } from "@/data/services";
import {
  defaultStudioSettings,
  type StudioSettingsData,
} from "@/data/settings";

const UNLOCK_KEY = "intrio_lookbook_unlocked_v1";

function subscribeUnlocked(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

interface LookbookViewerProps {
  projects: ProjectItem[];
  services: ServiceItem[];
  settings?: StudioSettingsData;
}

export function LookbookViewer({
  projects,
  services,
  settings = defaultStudioSettings,
}: LookbookViewerProps) {
  const storedUnlocked = useSyncExternalStore(
    subscribeUnlocked,
    () => window.localStorage.getItem(UNLOCK_KEY) === "1",
    () => false
  );

  const [sessionUnlocked, setSessionUnlocked] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const unlocked = storedUnlocked || sessionUnlocked;

  const waHref = (() => {
    const cleanDigits = (settings.whatsappDigits || "12125550134").replace(
      /\D/g,
      ""
    );
    const msg = `Hi ${settings.brandName}, I just downloaded your 2026 Studio Lookbook & Brochure and would like to discuss an interior design project.`;
    return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(msg)}`;
  })();

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please enter your name, email, and WhatsApp/phone number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: `Downloaded 2026 Studio Lookbook & Brochure${
            city.trim() ? ` (Location / Space: ${city.trim()})` : ""
          }`,
          source: "brochure",
          path: "/brochure",
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Unable to unlock lookbook right now.");
        return;
      }

      try {
        window.localStorage.setItem(UNLOCK_KEY, "1");
      } catch {
        // ignore storage restrictions
      }
      setSessionUnlocked(true);
    } catch {
      setError("Network error while unlocking the lookbook.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!unlocked) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Lookbook Preview Cover */}
        <div className="lg:col-span-6 bg-[var(--bg-dark-1)] text-white p-8 md:p-10 border border-black/15 relative overflow-hidden">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[2px] font-semibold text-[#C98F65] mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            <span>2026 Studio Dossier</span>
          </div>
          <h2 className="text-white mb-4">
            {settings.brandName} Portfolio Lookbook &amp; Material Guide
          </h2>
          <p className="text-white/80 mb-6 leading-relaxed">
            Explore our latest executed residences, turnkey material palettes,
            per-sq.ft tier guide, and architectural workflow in one clean,
            printable studio brochure.
          </p>

          <div className="grid grid-cols-2 gap-3 mb-6">
            {projects.slice(0, 2).map((p) => (
              <div key={p.id} className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover opacity-85"
                />
              </div>
            ))}
          </div>

          <ul className="m-0 p-0 list-none space-y-2 text-[13.5px] text-white/85">
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[var(--primary-color)]" />
              <span>{projects.length}+ Executed Case Studies &amp; Specs</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[var(--primary-color)]" />
              <span>Turnkey Material Tiers (Essential to Bespoke Atelier)</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[var(--primary-color)]" />
              <span>Save Instantly as Print-Ready PDF Brochure</span>
            </li>
          </ul>
        </div>

        {/* Right: Lead Gate Form */}
        <div className="lg:col-span-6 bg-[var(--bg-light)] border border-black/10 p-7 md:p-10">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[1.6px] font-semibold text-[var(--primary-color)] mb-2">
            <Lock className="h-3.5 w-3.5" />
            <span>Instant Access</span>
          </div>
          <h3 className="text-[28px] mb-2">
            Unlock &amp; Download 2026 Studio Lookbook
          </h3>
          <p className="text-[14px] opacity-80 mb-6">
            Enter your contact details for instant access to our full digital
            portfolio brochure and turnkey pricing guide.
          </p>

          <form onSubmit={handleUnlock} className="space-y-4" noValidate>
            <div>
              <input
                type="text"
                placeholder="Your Full Name *"
                aria-label="Your Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-black/15 text-[14px] outline-none focus:border-[var(--primary-color)]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                type="email"
                placeholder="Email Address *"
                aria-label="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-black/15 text-[14px] outline-none focus:border-[var(--primary-color)]"
              />
              <input
                type="tel"
                placeholder="Phone / WhatsApp *"
                aria-label="Phone or WhatsApp"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-black/15 text-[14px] outline-none focus:border-[var(--primary-color)]"
              />
            </div>

            <div>
              <input
                type="text"
                placeholder="City & Property Type (e.g. Mumbai 3 BHK)"
                aria-label="City and Property Type"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-black/15 text-[14px] outline-none focus:border-[var(--primary-color)]"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-950/5 border-l-4 border-red-700 text-red-900 text-[13px]">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              data-track="Unlock Studio Lookbook"
              className="w-full py-3.5 px-6 bg-[var(--primary-color)] hover:bg-[var(--bg-dark-1)] text-white text-[13px] font-semibold uppercase tracking-[1.4px] border-0 cursor-pointer transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              <span>
                {submitting
                  ? "Unlocking Lookbook..."
                  : "Unlock & View Lookbook Now"}
              </span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Top Action Strip (hidden on print) */}
      <div className="print:hidden bg-[var(--bg-dark-1)] text-white p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <BookOpenCheck className="h-6 w-6 text-[#C98F65] shrink-0" />
          <div>
            <div className="text-[12px] uppercase tracking-wider text-[#C98F65] font-semibold">
              2026 Lookbook Unlocked
            </div>
            <div className="text-[14px] text-white/85">
              Click Print / Save PDF to download this complete studio dossier offline.
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            data-track="Brochure Save PDF"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--primary-color)] hover:bg-[#99633c] text-white text-[12px] uppercase tracking-wider font-semibold border-0 cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>Save PDF / Print</span>
          </button>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            data-track="Brochure WhatsApp"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#15803d] hover:bg-[#166534] text-white text-[12px] uppercase tracking-wider font-semibold no-underline"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Discuss on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Printable Architectural Brochure Body */}
      <div className="bg-white border border-black/10 p-6 sm:p-10 md:p-14 space-y-12">
        {/* Brochure Cover Header */}
        <div className="border-b-2 border-[var(--heading-font-color)] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="subtitle mb-2">
              {settings.brandName} · Interior Architecture &amp; Turnkey Design
            </div>
            <h2 className="text-[32px] md:text-[44px] leading-[1.05] mb-2">
              2026 Portfolio Lookbook &amp; Services Dossier
            </h2>
            <p className="mb-0 max-w-xl opacity-80">
              Curated residential &amp; commercial transformations engineered for
              warm minimalism, tactile longevity, and effortless everyday flow.
            </p>
          </div>
          <div className="text-[13px] space-y-1 opacity-85 md:text-right shrink-0">
            <div className="font-semibold text-[var(--heading-font-color)]">
              {settings.address}
            </div>
            <div>
              {settings.phoneDisplay} · {settings.email}
            </div>
            <div>{settings.hours}</div>
          </div>
        </div>

        {/* Finish Tiers Guide */}
        <div>
          <div className="subtitle mb-2">Turnkey Specifications</div>
          <h3 className="text-[26px] mb-5">Material &amp; Finish Tiers</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FINISH_TIERS.map((tier) => (
              <div
                key={tier.id}
                className="bg-[var(--bg-light)] border border-black/10 p-5 space-y-3"
              >
                <div className="text-[11px] uppercase tracking-wider text-[var(--primary-color)] font-semibold">
                  ₹{tier.rateInrPerSqFt.toLocaleString("en-IN")}/sq.ft | $
                  {tier.rateUsdPerSqFt}/sq.ft base
                </div>
                <h4 className="text-[20px] mb-0">{tier.label}</h4>
                <p className="text-[13px] opacity-80 mb-0">{tier.tagline}</p>
                <ul className="m-0 p-0 list-none space-y-1.5 pt-2 border-t border-black/10 text-[12.5px]">
                  {tier.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-[var(--primary-color)] mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Core Services */}
        <div>
          <div className="subtitle mb-2">Capabilities</div>
          <h3 className="text-[26px] mb-5">End-to-End Studio Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((svc) => (
              <div
                key={svc.slug}
                className="border border-black/10 p-4 flex items-start gap-4"
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-black/5">
                  <Image
                    src={svc.image}
                    alt={svc.title}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-[17px] mb-1">{svc.title}</h4>
                  <p className="text-[13px] opacity-80 mb-0">{svc.shortDesc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Projects */}
        <div>
          <div className="subtitle mb-2">Executed Works</div>
          <h3 className="text-[26px] mb-5">Featured Project Portfolio</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.slice(0, 4).map((proj) => (
              <div
                key={proj.id}
                className="border border-black/10 overflow-hidden bg-[var(--bg-light)]"
              >
                <div className="relative aspect-[16/10] bg-[var(--bg-dark-1)]">
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <div className="text-[11px] uppercase tracking-wider text-[var(--primary-color)] font-semibold">
                    {proj.location} · {proj.year} · {proj.budget}
                  </div>
                  <h4 className="text-[20px] mb-0">{proj.title}</h4>
                  <p className="text-[13px] opacity-80 mb-0 line-clamp-2">
                    {proj.headline || proj.introText}
                  </p>
                  <Link
                    href={`/projects/${proj.slug}`}
                    className="print:hidden inline-block text-[12px] text-[var(--primary-color)] no-underline hover:underline pt-1"
                  >
                    View Case Study →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
