"use client";

import { motion } from "framer-motion";
import {
  Calculator,
  Check,
  Clock,
  Layers,
  MessageCircle,
  Phone,
  Printer,
  RotateCcw,
  Ruler,
  Sparkles,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  buildQuoteSummaryText,
  calculateInteriorEstimate,
  clampAreaSqFt,
  DEFAULT_CALCULATOR_INPUT,
  FINISH_TIERS,
  formatMoney,
  formatMoneyRange,
  LAYOUT_PRESETS,
  SCOPE_ADDONS,
  SPACE_TYPES,
  type CalculatorInput,
  type CurrencyCode,
  type ScopeAddonId,
  type SpaceTypeId,
} from "@/data/calculator";
import {
  defaultStudioSettings,
  type StudioSettingsData,
} from "@/data/settings";

interface CostCalculatorProps {
  settings?: StudioSettingsData;
}

export function CostCalculator({
  settings = defaultStudioSettings,
}: CostCalculatorProps) {
  const [input, setInput] = useState<CalculatorInput>(DEFAULT_CALCULATOR_INPUT);
  const [activePreset, setActivePreset] = useState<string>("3bhk");

  // Lead capture form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const estimate = useMemo(() => calculateInteriorEstimate(input), [input]);
  const summaryText = useMemo(
    () => buildQuoteSummaryText(input, estimate, notes),
    [input, estimate, notes]
  );

  const waHref = useMemo(() => {
    const cleanDigits = (settings.whatsappDigits || "12125550134").replace(
      /\D/g,
      ""
    );
    const intro = `Hi ${settings.brandName || "Intrio"} Team, here is my project estimate from the Cost Calculator:\n\n${summaryText}`;
    return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(intro)}`;
  }, [settings.whatsappDigits, settings.brandName, summaryText]);

  const handleSpaceChange = (spaceId: SpaceTypeId) => {
    const match = SPACE_TYPES.find((s) => s.id === spaceId);
    if (!match) return;
    setActivePreset("");
    setInput((prev) => ({
      ...prev,
      spaceType: spaceId,
      areaSqFt: match.defaultSqFt,
      addons: [...match.defaultAddons],
    }));
  };

  const handlePresetClick = (presetId: string) => {
    const preset = LAYOUT_PRESETS.find((p) => p.id === presetId);
    const space = SPACE_TYPES.find((s) => s.id === preset?.spaceType);
    if (!preset) return;
    setActivePreset(presetId);
    setInput((prev) => ({
      ...prev,
      spaceType: preset.spaceType,
      areaSqFt: preset.sqFt,
      addons: space ? [...space.defaultAddons] : prev.addons,
    }));
  };

  const toggleAddon = (addonId: ScopeAddonId) => {
    setInput((prev) => {
      const exists = prev.addons.includes(addonId);
      const nextAddons = exists
        ? prev.addons.filter((id) => id !== addonId)
        : [...prev.addons, addonId];
      return { ...prev, addons: nextAddons };
    });
  };

  const handleCurrencyChange = (currency: CurrencyCode) => {
    setInput((prev) => ({ ...prev, currency }));
  };

  const handleReset = () => {
    setInput(DEFAULT_CALCULATOR_INPUT);
    setActivePreset("3bhk");
    setSubmitted(false);
    setSubmitError(null);
  };

  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setSubmitError("Please enter your name, email, and phone number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setSubmitError("Please enter a valid email address.");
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
          message: summaryText,
          source: "calculator",
          quoteSummary: summaryText,
          path: "/cost-calculator",
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setSubmitError(data.error || "Unable to submit estimate request.");
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError("Network error while sending your estimate.");
    } finally {
      setSubmitting(false);
    }
  };

  const maxLineCost = Math.max(
    1,
    ...estimate.breakdown.map((b) => b.maxAmount)
  );

  return (
    <div className="space-y-8">
      {/* Quick Presets & Currency Bar */}
      <div className="bg-[var(--bg-light)] border border-black/10 p-5 md:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[1.6px] font-semibold text-[var(--primary-color)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Quick Property Presets</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {LAYOUT_PRESETS.map((preset) => {
              const selected = activePreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  data-track={`Preset ${preset.label}`}
                  onClick={() => handlePresetClick(preset.id)}
                  className={`px-3.5 py-2 text-[12px] uppercase tracking-wider border transition-colors cursor-pointer ${
                    selected
                      ? "bg-[var(--bg-dark-1)] text-white border-[var(--bg-dark-1)] font-semibold"
                      : "bg-white text-[var(--heading-font-color)] border-black/10 hover:border-[var(--primary-color)]"
                  }`}
                >
                  <span>{preset.label}</span>
                  <span className="ml-1.5 opacity-60 text-[10px]">
                    ({preset.hint})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 self-start lg:self-center">
          <span className="text-[11px] uppercase tracking-[1.5px] opacity-65">
            Currency
          </span>
          <div className="inline-flex border border-black/15 bg-white">
            {(["INR", "USD"] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                data-track={`Currency ${curr}`}
                onClick={() => handleCurrencyChange(curr)}
                className={`px-3.5 py-2 text-[12px] uppercase tracking-wider font-semibold cursor-pointer border-0 transition-colors ${
                  input.currency === curr
                    ? "bg-[var(--primary-color)] text-white"
                    : "bg-transparent text-[var(--heading-font-color)] hover:bg-black/5"
                }`}
              >
                {curr === "INR" ? "₹ INR" : "$ USD"}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleReset}
            title="Reset Calculator"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-[12px] uppercase tracking-wider bg-black/5 text-[var(--heading-font-color)] hover:bg-black/10 border-0 cursor-pointer transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Two-Column Configurator + Sticky Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: 4 Configuration Steps */}
        <div className="lg:col-span-7 space-y-8">
          {/* STEP 1: Space Type */}
          <div className="bg-[var(--bg-light)] border border-black/10 p-6 md:p-7">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[1.6px] font-semibold text-[var(--primary-color)] mb-1">
              <Layers className="h-3.5 w-3.5" />
              <span>Step 01 • Space Category</span>
            </div>
            <h2 className="text-[24px] md:text-[28px] mb-5">
              What Type of Space Are We Designing?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SPACE_TYPES.map((space) => {
                const active = input.spaceType === space.id;
                return (
                  <button
                    key={space.id}
                    type="button"
                    data-track={`Space ${space.label}`}
                    onClick={() => handleSpaceChange(space.id)}
                    className={`text-left p-4 border transition-all cursor-pointer ${
                      active
                        ? "bg-[var(--bg-dark-1)] text-white border-[var(--bg-dark-1)]"
                        : "bg-white text-[var(--heading-font-color)] border-black/10 hover:border-[var(--primary-color)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-semibold text-[15px] uppercase tracking-wide">
                        {space.label}
                      </span>
                      <span
                        className={`h-4 w-4 rounded-full flex items-center justify-center border ${
                          active
                            ? "bg-[var(--primary-color)] border-[var(--primary-color)] text-white"
                            : "border-black/25"
                        }`}
                      >
                        {active && <Check className="h-2.5 w-2.5" />}
                      </span>
                    </div>
                    <p
                      className={`text-[13px] mb-0 leading-snug ${
                        active ? "text-white/75" : "opacity-70"
                      }`}
                    >
                      {space.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 2: Carpet Area */}
          <div className="bg-[var(--bg-light)] border border-black/10 p-6 md:p-7">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[1.6px] font-semibold text-[var(--primary-color)] mb-1">
                  <Ruler className="h-3.5 w-3.5" />
                  <span>Step 02 • Carpet Area</span>
                </div>
                <h2 className="text-[24px] md:text-[28px] mb-0">
                  Total Built-Up / Carpet Area
                </h2>
              </div>

              <div className="flex items-center gap-2 bg-white border border-black/15 px-3 py-2 shrink-0">
                <input
                  type="number"
                  min={200}
                  max={10000}
                  step={50}
                  aria-label="Area in square feet"
                  value={input.areaSqFt}
                  onChange={(e) => {
                    setActivePreset("");
                    setInput((prev) => ({
                      ...prev,
                      areaSqFt: clampAreaSqFt(Number(e.target.value)),
                    }));
                  }}
                  className="w-[82px] text-right font-semibold text-[18px] text-[var(--heading-font-color)] bg-transparent border-0 outline-none"
                />
                <span className="text-[12px] uppercase tracking-wider opacity-60">
                  sq.ft
                </span>
              </div>
            </div>

            <div className="pt-2">
              <input
                type="range"
                min={200}
                max={6000}
                step={50}
                aria-label="Adjust square footage slider"
                value={Math.min(6000, input.areaSqFt)}
                onChange={(e) => {
                  setActivePreset("");
                  setInput((prev) => ({
                    ...prev,
                    areaSqFt: Number(e.target.value),
                  }));
                }}
                className="w-full h-2 accent-[var(--primary-color)] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] uppercase tracking-wider opacity-60 mt-2">
                <span>200 sq.ft</span>
                <span>1,500 sq.ft</span>
                <span>3,000 sq.ft</span>
                <span>4,500 sq.ft</span>
                <span>6,000+ sq.ft</span>
              </div>
            </div>
          </div>

          {/* STEP 3: Finish Tier */}
          <div className="bg-[var(--bg-light)] border border-black/10 p-6 md:p-7">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[1.6px] font-semibold text-[var(--primary-color)] mb-1">
              <Calculator className="h-3.5 w-3.5" />
              <span>Step 03 • Material Palette</span>
            </div>
            <h2 className="text-[24px] md:text-[28px] mb-5">
              Select Finish &amp; Craftsmanship Tier
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {FINISH_TIERS.map((tier) => {
                const active = input.tier === tier.id;
                const unitRate =
                  input.currency === "INR"
                    ? `₹${tier.rateInrPerSqFt.toLocaleString("en-IN")}/sq.ft base`
                    : `$${tier.rateUsdPerSqFt}/sq.ft base`;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    data-track={`Tier ${tier.label}`}
                    onClick={() =>
                      setInput((prev) => ({ ...prev, tier: tier.id }))
                    }
                    className={`relative text-left p-4 border flex flex-col justify-between transition-all cursor-pointer ${
                      active
                        ? "bg-[var(--bg-dark-1)] text-white border-[var(--bg-dark-1)] shadow-md"
                        : "bg-white text-[var(--heading-font-color)] border-black/10 hover:border-[var(--primary-color)]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[11px] uppercase tracking-[1.4px] font-semibold text-[var(--primary-color)]">
                          {tier.id === "signature" ? "Most Popular" : tier.id}
                        </span>
                        {active && (
                          <Check className="h-4 w-4 text-[var(--primary-color)]" />
                        )}
                      </div>
                      <h3
                        className={`text-[18px] mb-1 ${
                          active ? "text-white" : "text-[var(--heading-font-color)]"
                        }`}
                      >
                        {tier.label}
                      </h3>
                      <p
                        className={`text-[12.5px] leading-snug mb-3 ${
                          active ? "text-white/75" : "opacity-75"
                        }`}
                      >
                        {tier.tagline}
                      </p>
                      <ul className="m-0 p-0 list-none space-y-1.5 mb-4">
                        {tier.highlights.map((h) => (
                          <li
                            key={h}
                            className={`text-[12px] flex items-start gap-1.5 ${
                              active ? "text-white/85" : "opacity-80"
                            }`}
                          >
                            <span className="text-[var(--primary-color)] mt-0.5">
                              •
                            </span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className={`pt-3 border-t text-[12px] font-semibold uppercase tracking-wider ${
                        active
                          ? "border-white/15 text-[#E8C8AC]"
                          : "border-black/10 text-[var(--primary-color)]"
                      }`}
                    >
                      {unitRate}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 4: Scope Add-ons & Timeline */}
          <div className="bg-[var(--bg-light)] border border-black/10 p-6 md:p-7 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[1.6px] font-semibold text-[var(--primary-color)] mb-1">
                <Clock className="h-3.5 w-3.5" />
                <span>Step 04 • Scope &amp; Timeline</span>
              </div>
              <h2 className="text-[24px] md:text-[28px] mb-4">
                Customize Rooms, Joinery &amp; Delivery Speed
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SCOPE_ADDONS.map((addon) => {
                  const enabled = input.addons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      data-track={`Addon ${addon.label}`}
                      onClick={() => toggleAddon(addon.id)}
                      className={`text-left p-4 border transition-all cursor-pointer flex items-start gap-3 ${
                        enabled
                          ? "bg-white border-[var(--primary-color)] shadow-xs"
                          : "bg-white/60 border-black/10 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <span
                        className={`mt-0.5 h-5 w-5 shrink-0 flex items-center justify-center border transition-colors ${
                          enabled
                            ? "bg-[var(--primary-color)] border-[var(--primary-color)] text-white"
                            : "bg-transparent border-black/25"
                        }`}
                      >
                        {enabled && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <div>
                        <div className="font-semibold text-[14px] text-[var(--heading-font-color)]">
                          {addon.label}
                        </div>
                        <div className="text-[12px] opacity-75 leading-snug mt-0.5">
                          {addon.description}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-semibold text-[14px] uppercase tracking-wider text-[var(--heading-font-color)]">
                  Execution Timeline
                </div>
                <div className="text-[12.5px] opacity-75">
                  Express deploys double shift site supervision (+10% cost).
                </div>
              </div>
              <div className="inline-flex border border-black/15 bg-white self-start">
                {(
                  [
                    { id: "standard", label: "Standard Pace" },
                    { id: "express", label: "Express (+10%)" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    data-track={`Timeline ${opt.label}`}
                    onClick={() =>
                      setInput((prev) => ({ ...prev, timeline: opt.id }))
                    }
                    className={`px-4 py-2 text-[12px] uppercase tracking-wider font-semibold border-0 cursor-pointer transition-colors ${
                      input.timeline === opt.id
                        ? "bg-[var(--bg-dark-1)] text-white"
                        : "bg-transparent text-[var(--heading-font-color)] hover:bg-black/5"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Sticky Dark Luxury Estimate & Lead Capture */}
        <aside className="lg:col-span-5 lg:sticky lg:top-[96px] bg-[var(--bg-dark-1)] text-white p-6 md:p-8 border border-black/20 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] uppercase tracking-[2px] font-semibold text-[#C98F65]">
                Instant Studio Estimate
              </span>
              <span className="text-[12px] text-white/70">
                {estimate.areaSqFt.toLocaleString()} sq.ft
              </span>
            </div>

            <motion.div
              key={`${estimate.minCost}-${estimate.maxCost}-${estimate.currency}`}
              initial={{ opacity: 0.65, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-2"
            >
              <div className="text-[30px] sm:text-[36px] leading-[1.1] font-normal text-white">
                {formatMoneyRange(
                  estimate.minCost,
                  estimate.maxCost,
                  estimate.currency
                )}
              </div>
            </motion.div>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-[12.5px] text-white/75">
              <span>
                Avg:{" "}
                <strong className="text-white font-semibold">
                  {formatMoney(estimate.avgRatePerSqFt, estimate.currency)}/sq.ft
                </strong>
              </span>
              <span>•</span>
              <span>
                Est. Delivery:{" "}
                <strong className="text-white font-semibold">
                  {estimate.estimatedWeeksMin}–{estimate.estimatedWeeksMax} Weeks
                </strong>
              </span>
            </div>
          </div>

          {/* Category Breakdown Bars */}
          <div className="pt-5 border-t border-white/15 space-y-3.5">
            <div className="text-[11px] uppercase tracking-[1.6px] text-white/60 font-semibold">
              Estimated Budget Allocation
            </div>
            {estimate.breakdown.map((line) => {
              const barPct = Math.max(
                10,
                Math.round((line.maxAmount / maxLineCost) * 100)
              );
              return (
                <div key={line.key} className="space-y-1">
                  <div className="flex items-center justify-between gap-3 text-[12.5px]">
                    <span className="text-white/85">{line.label}</span>
                    <span className="font-semibold text-[#E8C8AC] shrink-0">
                      {formatMoneyRange(
                        line.minAmount,
                        line.maxAmount,
                        estimate.currency
                      )}
                    </span>
                  </div>
                  <div className="h-[5px] bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-[var(--primary-color)] transition-all duration-300"
                      style={{ width: `${barPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Direct WhatsApp + Print Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              data-track="Calculator WhatsApp Quote"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#15803d] hover:bg-[#166534] text-white text-[12px] uppercase tracking-wider font-semibold no-underline transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send on WhatsApp</span>
            </a>
            <button
              type="button"
              data-track="Calculator Print Estimate"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-white/10 hover:bg-white/20 text-white text-[12px] uppercase tracking-wider font-semibold border-0 cursor-pointer transition-colors"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Save PDF</span>
            </button>
          </div>

          {/* Inline Lead Capture Form */}
          <div className="pt-5 border-t border-white/15">
            {submitted ? (
              <div className="p-4 bg-emerald-950/60 border border-emerald-500/40 space-y-3">
                <div className="text-[12px] uppercase tracking-wider font-semibold text-emerald-300">
                  Estimate Locked &amp; Sent!
                </div>
                <p className="text-[13.5px] text-white/90 mb-0 leading-relaxed">
                  We have saved your{" "}
                  <strong>
                    {formatMoneyRange(
                      estimate.minCost,
                      estimate.maxCost,
                      estimate.currency
                    )}
                  </strong>{" "}
                  estimate and emailed a copy to <strong>{email}</strong>. Our
                  senior architect will reach out shortly.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={`tel:${settings.phoneE164}`}
                    data-track="Calculator Post-Submit Call"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white text-[var(--heading-font-color)] text-[11px] uppercase tracking-wider font-semibold no-underline"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call {settings.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-3.5 py-2 bg-white/10 text-white text-[11px] uppercase tracking-wider border-0 cursor-pointer"
                  >
                    Modify Estimate
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitQuote} className="space-y-3" noValidate>
                <div>
                  <div className="text-[12px] uppercase tracking-[1.4px] font-semibold text-[#C98F65]">
                    Lock This Price + Free 3D Consultation
                  </div>
                  <p className="text-[12.5px] text-white/70 mb-0 mt-0.5">
                    Get an itemized BOQ sheet and schedule a free studio call.
                  </p>
                </div>

                <input
                  type="text"
                  placeholder="Full Name *"
                  aria-label="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 text-white placeholder:text-white/50 text-[14px] outline-none focus:border-[#C98F65]"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="email"
                    placeholder="Email Address *"
                    aria-label="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 text-white placeholder:text-white/50 text-[14px] outline-none focus:border-[#C98F65]"
                  />
                  <input
                    type="tel"
                    placeholder="Phone / WhatsApp *"
                    aria-label="Phone or WhatsApp"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 text-white placeholder:text-white/50 text-[14px] outline-none focus:border-[#C98F65]"
                  />
                </div>

                <input
                  type="text"
                  placeholder="City / Project Location or Note (optional)"
                  aria-label="City or Project Note"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 text-white placeholder:text-white/50 text-[14px] outline-none focus:border-[#C98F65]"
                />

                {submitError && (
                  <div className="p-2.5 bg-red-950/60 border border-red-400/40 text-red-200 text-[12.5px]">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  data-track="Submit Quote Calculator Lead"
                  className="w-full py-3.5 px-5 bg-[var(--primary-color)] hover:bg-[#99633c] text-white text-[13px] font-semibold uppercase tracking-[1.4px] border-0 cursor-pointer transition-colors disabled:opacity-60"
                >
                  {submitting
                    ? "Sending Estimate..."
                    : "Get Detailed Quote & Free Consultation →"}
                </button>
              </form>
            )}
          </div>

          <p className="text-[11px] text-white/50 mb-0 leading-relaxed">
            * Indicative architectural range based on standard site conditions.
            Final turnkey BOQ is confirmed after floor-plan review or site
            measurement.
          </p>
        </aside>
      </div>
    </div>
  );
}
