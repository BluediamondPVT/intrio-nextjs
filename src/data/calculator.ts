export type CurrencyCode = "INR" | "USD";

export type SpaceTypeId =
  | "residential"
  | "commercial"
  | "hospitality"
  | "single-room";

export type FinishTierId = "essential" | "signature" | "bespoke";

export type TimelineId = "standard" | "express";

export type ScopeAddonId =
  | "kitchen"
  | "wardrobes"
  | "ceiling-lighting"
  | "flooring-walls"
  | "furniture-decor"
  | "smart-automation";

export interface SpaceTypeOption {
  id: SpaceTypeId;
  label: string;
  subtitle: string;
  multiplier: number;
  defaultSqFt: number;
  defaultAddons: ScopeAddonId[];
}

export interface LayoutPresetOption {
  id: string;
  label: string;
  sqFt: number;
  spaceType: SpaceTypeId;
  hint: string;
}

export interface FinishTierOption {
  id: FinishTierId;
  label: string;
  tagline: string;
  rateInrPerSqFt: number;
  rateUsdPerSqFt: number;
  highlights: string[];
}

export interface ScopeAddonOption {
  id: ScopeAddonId;
  label: string;
  description: string;
  category: "woodwork" | "civil" | "lighting" | "furniture" | "smart";
  inrFixed: number;
  inrPerSqFt: number;
  usdFixed: number;
  usdPerSqFt: number;
  weeksAdded: number;
}

export interface CalculatorInput {
  currency: CurrencyCode;
  spaceType: SpaceTypeId;
  areaSqFt: number;
  tier: FinishTierId;
  timeline: TimelineId;
  addons: ScopeAddonId[];
}

export interface BreakdownLine {
  key: string;
  label: string;
  minAmount: number;
  maxAmount: number;
  sharePercent: number;
}

export interface EstimateResult {
  currency: CurrencyCode;
  areaSqFt: number;
  minCost: number;
  maxCost: number;
  avgRatePerSqFt: number;
  estimatedWeeksMin: number;
  estimatedWeeksMax: number;
  breakdown: BreakdownLine[];
}

export const SPACE_TYPES: SpaceTypeOption[] = [
  {
    id: "residential",
    label: "Apartment / Villa",
    subtitle: "Full home turnkey design & execution",
    multiplier: 1.0,
    defaultSqFt: 1450,
    defaultAddons: [
      "kitchen",
      "wardrobes",
      "ceiling-lighting",
      "flooring-walls",
    ],
  },
  {
    id: "commercial",
    label: "Office / Studio",
    subtitle: "Workstations, cabins, acoustics & brand zone",
    multiplier: 1.12,
    defaultSqFt: 1800,
    defaultAddons: ["ceiling-lighting", "flooring-walls", "furniture-decor"],
  },
  {
    id: "hospitality",
    label: "Cafe / Retail / Lounge",
    subtitle: "Custom millwork, facade & feature lighting",
    multiplier: 1.25,
    defaultSqFt: 1200,
    defaultAddons: [
      "ceiling-lighting",
      "flooring-walls",
      "furniture-decor",
      "smart-automation",
    ],
  },
  {
    id: "single-room",
    label: "Room Makeover",
    subtitle: "Living room, master suite or kitchen refresh",
    multiplier: 0.96,
    defaultSqFt: 420,
    defaultAddons: ["ceiling-lighting", "furniture-decor"],
  },
];

export const LAYOUT_PRESETS: LayoutPresetOption[] = [
  {
    id: "1bhk",
    label: "1 BHK / Suite",
    sqFt: 650,
    spaceType: "residential",
    hint: "~650 sq.ft",
  },
  {
    id: "2bhk",
    label: "2 BHK Home",
    sqFt: 1050,
    spaceType: "residential",
    hint: "~1,050 sq.ft",
  },
  {
    id: "3bhk",
    label: "3 BHK Residence",
    sqFt: 1550,
    spaceType: "residential",
    hint: "~1,550 sq.ft",
  },
  {
    id: "villa",
    label: "4+ BHK / Villa",
    sqFt: 2800,
    spaceType: "residential",
    hint: "~2,800 sq.ft",
  },
  {
    id: "office",
    label: "Boutique Office",
    sqFt: 1800,
    spaceType: "commercial",
    hint: "~1,800 sq.ft",
  },
  {
    id: "cafe",
    label: "Retail / Cafe",
    sqFt: 1200,
    spaceType: "hospitality",
    hint: "~1,200 sq.ft",
  },
];

export const FINISH_TIERS: FinishTierOption[] = [
  {
    id: "essential",
    label: "Essential Warmth",
    tagline: "Clean lines, matte laminates & functional turnkey planning",
    rateInrPerSqFt: 980,
    rateUsdPerSqFt: 24,
    highlights: [
      "BWR plywood + branded matte laminates",
      "Standard POP ceiling & architectural LED basics",
      "2D space plan + 3D concept views",
    ],
  },
  {
    id: "signature",
    label: "Signature Luxury",
    tagline: "Warm fluted wood, quartz counters & bespoke ambient lighting",
    rateInrPerSqFt: 1580,
    rateUsdPerSqFt: 38,
    highlights: [
      "HDHMR + PU / natural veneer & fluted accents",
      "Soft-close Hettich / Blum hardware & feature lights",
      "Full 3D photoreal renders + dedicated site lead",
    ],
  },
  {
    id: "bespoke",
    label: "Bespoke Atelier",
    tagline: "Italian marble, brass inlays, custom furniture & turn-key curation",
    rateInrPerSqFt: 2450,
    rateUsdPerSqFt: 62,
    highlights: [
      "Natural stone, brass trims, curved millwork & micro-cement",
      "Imported fittings, concealed track lighting & art curation",
      "White-glove turnkey handover & styling",
    ],
  },
];

export const SCOPE_ADDONS: ScopeAddonOption[] = [
  {
    id: "kitchen",
    label: "Modular Kitchen & Utility",
    description: "Carcass cabinetry, quartz counter, tall unit & Blum channels",
    category: "woodwork",
    inrFixed: 165000,
    inrPerSqFt: 95,
    usdFixed: 3600,
    usdPerSqFt: 1.8,
    weeksAdded: 1.5,
  },
  {
    id: "wardrobes",
    label: "Wardrobes & Storage Joinery",
    description: "Floor-to-ceiling wardrobes, vanity units & TV console",
    category: "woodwork",
    inrFixed: 110000,
    inrPerSqFt: 185,
    usdFixed: 2400,
    usdPerSqFt: 3.2,
    weeksAdded: 1.5,
  },
  {
    id: "ceiling-lighting",
    label: "False Ceiling & Architectural Lighting",
    description: "Gypsum coves, magnetic tracks, warm dimmers & wiring",
    category: "lighting",
    inrFixed: 45000,
    inrPerSqFt: 155,
    usdFixed: 1200,
    usdPerSqFt: 2.8,
    weeksAdded: 1.0,
  },
  {
    id: "flooring-walls",
    label: "Wall Cladding, Paint & Civil Finishes",
    description: "Limewash / royal matte paint, timber panelling & wet areas",
    category: "civil",
    inrFixed: 55000,
    inrPerSqFt: 145,
    usdFixed: 1400,
    usdPerSqFt: 2.6,
    weeksAdded: 1.0,
  },
  {
    id: "furniture-decor",
    label: "Loose Furniture, Rugs & Drapery",
    description: "Custom sofa, dining table, sheer curtains & styled accents",
    category: "furniture",
    inrFixed: 140000,
    inrPerSqFt: 190,
    usdFixed: 3200,
    usdPerSqFt: 4.0,
    weeksAdded: 1.0,
  },
  {
    id: "smart-automation",
    label: "Smart Scenes & Climate Controls",
    description: "App/voice lighting scenes, motorized blinds & smart locks",
    category: "smart",
    inrFixed: 85000,
    inrPerSqFt: 65,
    usdFixed: 1800,
    usdPerSqFt: 1.4,
    weeksAdded: 0.5,
  },
];

export const DEFAULT_CALCULATOR_INPUT: CalculatorInput = {
  currency: "INR",
  spaceType: "residential",
  areaSqFt: 1450,
  tier: "signature",
  timeline: "standard",
  addons: ["kitchen", "wardrobes", "ceiling-lighting", "flooring-walls"],
};

export function clampAreaSqFt(raw: number): number {
  if (!Number.isFinite(raw)) return 1000;
  return Math.min(10000, Math.max(200, Math.round(raw)));
}

export function calculateInteriorEstimate(
  input: CalculatorInput
): EstimateResult {
  const areaSqFt = clampAreaSqFt(input.areaSqFt);
  const space =
    SPACE_TYPES.find((s) => s.id === input.spaceType) ?? SPACE_TYPES[0];
  const tier =
    FINISH_TIERS.find((t) => t.id === input.tier) ?? FINISH_TIERS[1];

  const isInr = input.currency === "INR";
  const tierScale =
    input.tier === "essential" ? 0.88 : input.tier === "signature" ? 1.0 : 1.32;
  const expressMultiplier = input.timeline === "express" ? 1.1 : 1.0;

  const baseRate = isInr ? tier.rateInrPerSqFt : tier.rateUsdPerSqFt;
  const designAndMgmtBase = areaSqFt * baseRate * 0.34 * space.multiplier;

  const buckets: Record<
    "woodwork" | "civil" | "lighting" | "furniture" | "design",
    number
  > = {
    woodwork: areaSqFt * baseRate * 0.24 * space.multiplier,
    civil: areaSqFt * baseRate * 0.18 * space.multiplier,
    lighting: areaSqFt * baseRate * 0.12 * space.multiplier,
    furniture: areaSqFt * baseRate * 0.12 * space.multiplier,
    design: designAndMgmtBase,
  };

  let extraWeeks = 0;

  for (const addonId of input.addons) {
    const addon = SCOPE_ADDONS.find((a) => a.id === addonId);
    if (!addon) continue;

    const fixed = isInr ? addon.inrFixed : addon.usdFixed;
    const perSq = isInr ? addon.inrPerSqFt : addon.usdPerSqFt;
    const addonTotal =
      (fixed + areaSqFt * perSq) * tierScale * space.multiplier;

    if (addon.category === "smart") {
      buckets.lighting += addonTotal;
    } else {
      buckets[addon.category] += addonTotal;
    }
    extraWeeks += addon.weeksAdded;
  }

  const rawMid =
    (buckets.woodwork +
      buckets.civil +
      buckets.lighting +
      buckets.furniture +
      buckets.design) *
    expressMultiplier;

  const minCost = Math.round(rawMid * 0.92);
  const maxCost = Math.round(rawMid * 1.1);

  const labelMap: Array<{
    key: keyof typeof buckets;
    label: string;
  }> = [
    { key: "woodwork", label: "Custom Woodwork & Modular Joinery" },
    { key: "civil", label: "Civil, Wall Cladding & Surface Finishes" },
    { key: "lighting", label: "Ceiling, Lighting & Smart Automation" },
    { key: "furniture", label: "Furniture, Soft Furnishings & Styling" },
    { key: "design", label: "3D Architecture, Drawings & Execution Mgmt" },
  ];

  const totalRaw = Math.max(1, rawMid / expressMultiplier);

  const breakdown: BreakdownLine[] = labelMap.map(({ key, label }) => {
    const val = buckets[key] * expressMultiplier;
    return {
      key,
      label,
      minAmount: Math.round(val * 0.92),
      maxAmount: Math.round(val * 1.1),
      sharePercent: Math.max(4, Math.round((buckets[key] / totalRaw) * 100)),
    };
  });

  // Compute realistic project timeline
  const areaWeeks = areaSqFt >= 2500 ? 4 : areaSqFt >= 1500 ? 2 : 0;
  const baseWeeks = 4 + areaWeeks + Math.round(extraWeeks * 0.7);
  const adjustedWeeks =
    input.timeline === "express"
      ? Math.max(4, Math.round(baseWeeks * 0.72))
      : baseWeeks;

  return {
    currency: input.currency,
    areaSqFt,
    minCost,
    maxCost,
    avgRatePerSqFt: Math.round(rawMid / areaSqFt),
    estimatedWeeksMin: adjustedWeeks,
    estimatedWeeksMax: adjustedWeeks + 2,
    breakdown,
  };
}

export function formatMoney(amount: number, currency: CurrencyCode): string {
  if (currency === "INR") {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(2)} Cr`;
    }
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2)} L`;
    }
    return `₹${Math.round(amount).toLocaleString("en-IN")}`;
  }
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}

export function formatMoneyRange(
  min: number,
  max: number,
  currency: CurrencyCode
): string {
  return `${formatMoney(min, currency)} – ${formatMoney(max, currency)}`;
}

export function buildQuoteSummaryText(
  input: CalculatorInput,
  estimate: EstimateResult,
  clientNote?: string
): string {
  const spaceLabel =
    SPACE_TYPES.find((s) => s.id === input.spaceType)?.label ??
    input.spaceType;
  const tierLabel =
    FINISH_TIERS.find((t) => t.id === input.tier)?.label ?? input.tier;
  const addonLabels = input.addons
    .map((id) => SCOPE_ADDONS.find((a) => a.id === id)?.label)
    .filter(Boolean);

  const lines = [
    `[Quote Estimate] ${spaceLabel} • ${estimate.areaSqFt.toLocaleString()} sq.ft • ${tierLabel}`,
    `Estimated Investment: ${formatMoneyRange(estimate.minCost, estimate.maxCost, estimate.currency)} (~${formatMoney(estimate.avgRatePerSqFt, estimate.currency)}/sq.ft)`,
    `Timeline Preference: ${input.timeline === "express" ? "Express" : "Standard"} (${estimate.estimatedWeeksMin}–${estimate.estimatedWeeksMax} weeks)`,
    `Included Scope: ${addonLabels.length ? addonLabels.join(", ") : "Core Design & Finishes"}`,
  ];

  if (clientNote?.trim()) {
    lines.push(`Client Notes: ${clientNote.trim()}`);
  }

  return lines.join("\n");
}
