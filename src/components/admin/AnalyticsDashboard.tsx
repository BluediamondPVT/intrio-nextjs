"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ArrowDownUp,
  BarChart3,
  Clock,
  Eye,
  FileCheck2,
  Globe2,
  History,
  Laptop,
  Mail,
  MapPin,
  MousePointerClick,
  Phone,
  RefreshCw,
  Search,
  Smartphone,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  LeadQuickActions,
  type LeadReplyRecord,
} from "@/components/admin/LeadQuickActions";
import { Reveal } from "@/components/ui/Reveal";

interface DailyPoint {
  dateKey: string;
  label: string;
  views: number;
  uniqueVisitors: number;
}

interface CountItem {
  name: string;
  count: number;
}

interface LocationItem {
  city: string;
  country: string;
  count: number;
  uniqueVisitors: number;
}

interface ClickItem {
  label: string;
  target: string;
  count: number;
}

interface ScrollItem {
  depth: number;
  count: number;
}

interface RecentVisit {
  id: string;
  visitorId: string;
  shortVisitorId: string;
  path: string;
  ip: string;
  country: string;
  region: string;
  city: string;
  timezone: string;
  deviceType: string;
  browser: string;
  os: string;
  screen: string;
  language: string;
  referrer: string;
  utmSource: string;
  createdAt: string;
}

interface AnalyticsPayload {
  days: number;
  summary: {
    totalViews: number;
    uniqueVisitors: number;
    todayViews: number;
    todayVisitors: number;
    mobileShare: number;
    avgDurationSec: number;
  };
  daily: DailyPoint[];
  topPages: CountItem[];
  topLocations: LocationItem[];
  devices: CountItem[];
  browsers: CountItem[];
  operatingSystems: CountItem[];
  referrers: CountItem[];
  topClicks: ClickItem[];
  scrollDepth: ScrollItem[];
  recentVisits: RecentVisit[];
}

interface VisitorProfile {
  id: string;
  visitorId: string;
  visitCount: number;
  totalPageViews: number;
  totalEvents: number;
  totalDurationSec: number;
  firstSeenAt: string;
  lastSeenAt: string;
  ip: string;
  country: string;
  region: string;
  city: string;
  timezone: string;
  deviceType: string;
  browser: string;
  os: string;
  screen: string;
  language: string;
  firstReferrer: string;
  lastReferrer: string;
  utmSource: string;
  landingPath: string;
  lastPath: string;
  isLead: boolean;
  leadName: string;
  leadEmail: string;
  leadPhone: string;
}

interface VisitorEventItem {
  id: string;
  sessionId: string;
  type:
    | "session_start"
    | "page_view"
    | "page_leave"
    | "click"
    | "scroll"
    | "form_start"
    | "form_submit";
  path: string;
  label: string;
  target: string;
  elementType: string;
  depth: number;
  durationSec: number;
  referrer: string;
  createdAt: string;
}

interface LeadItem {
  id: string;
  visitorId: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  source?: "contact" | "calculator" | "brochure";
  quoteSummary?: string;
  status: "new" | "contacted" | "archived";
  emailAlertStatus?: "sent" | "skipped" | "failed";
  emailAlertDetail?: string;
  replies?: LeadReplyRecord[];
  createdAt: string;
}

type AnalyticsSubTab = "overview" | "journeys" | "leads";
type JourneyFilter = "all" | "leads" | "returning";

function formatDuration(sec: number): string {
  if (!sec || sec <= 0) return "0s";
  if (sec < 60) return `${sec}s`;
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return rem > 0 ? `${mins}m ${rem}s` : `${mins}m`;
}

function DailyTrafficChart({
  daily,
  chartStyle,
}: {
  daily: DailyPoint[];
  chartStyle: "area" | "bar";
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const width = 920;
  const height = 280;
  const padLeft = 44;
  const padRight = 20;
  const padTop = 24;
  const padBottom = 38;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const maxVal = Math.max(
    4,
    ...daily.map((d) => Math.max(d.views, d.uniqueVisitors))
  );
  const yTicks = [0, Math.round(maxVal / 2), maxVal];

  const getX = (idx: number) => {
    if (daily.length <= 1) return padLeft + innerW / 2;
    return padLeft + (idx / (daily.length - 1)) * innerW;
  };
  const getY = (val: number) => padTop + innerH - (val / maxVal) * innerH;

  const viewsLine = daily
    .map((d, idx) => `${idx === 0 ? "M" : "L"} ${getX(idx)} ${getY(d.views)}`)
    .join(" ");
  const viewsArea =
    daily.length > 0
      ? `${viewsLine} L ${getX(daily.length - 1)} ${padTop + innerH} L ${getX(
          0
        )} ${padTop + innerH} Z`
      : "";

  const visitorsLine = daily
    .map(
      (d, idx) =>
        `${idx === 0 ? "M" : "L"} ${getX(idx)} ${getY(d.uniqueVisitors)}`
    )
    .join(" ");

  const activePoint =
    hoverIdx !== null && daily[hoverIdx] ? daily[hoverIdx] : null;
  const barSlot = daily.length > 0 ? innerW / daily.length : innerW;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible select-none"
        role="img"
        aria-label="Daily website visitors and page views chart"
      >
        <defs>
          <linearGradient id="intrioViewsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#805231" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#805231" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {yTicks.map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="rgba(255,255,255,0.1)"
                strokeDasharray="4 4"
              />
              <text
                x={padLeft - 10}
                y={y + 4}
                textAnchor="end"
                fill="rgba(255,255,255,0.55)"
                fontSize="11"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {chartStyle === "area" ? (
          <>
            {viewsArea && (
              <motion.path
                d={viewsArea}
                fill="url(#intrioViewsGrad)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
            )}
            {viewsLine && (
              <motion.path
                d={viewsLine}
                fill="none"
                stroke="#c98f65"
                strokeWidth="2.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7 }}
              />
            )}
            {visitorsLine && (
              <motion.path
                d={visitorsLine}
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeDasharray="5 4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: 0.1 }}
              />
            )}
          </>
        ) : (
          daily.map((d, idx) => {
            const centerX = padLeft + idx * barSlot + barSlot / 2;
            const bw = Math.min(18, Math.max(5, barSlot * 0.34));
            const vh = (d.views / maxVal) * innerH;
            const uh = (d.uniqueVisitors / maxVal) * innerH;
            return (
              <g key={d.dateKey}>
                <motion.rect
                  x={centerX - bw - 1}
                  y={padTop + innerH - vh}
                  width={bw}
                  height={vh}
                  fill="#805231"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  style={{ transformOrigin: `${centerX}px ${padTop + innerH}px` }}
                  transition={{ duration: 0.4, delay: idx * 0.015 }}
                />
                <motion.rect
                  x={centerX + 1}
                  y={padTop + innerH - uh}
                  width={bw}
                  height={uh}
                  fill="#f0ebe5"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  style={{ transformOrigin: `${centerX}px ${padTop + innerH}px` }}
                  transition={{ duration: 0.4, delay: idx * 0.015 }}
                />
              </g>
            );
          })
        )}

        {daily.map((d, idx) => {
          const x =
            chartStyle === "area"
              ? getX(idx)
              : padLeft + idx * barSlot + barSlot / 2;
          const showLabel =
            daily.length <= 14 || idx % 3 === 0 || idx === daily.length - 1;
          const isHovered = hoverIdx === idx;

          return (
            <g key={d.dateKey}>
              {showLabel && (
                <text
                  x={x}
                  y={height - 10}
                  textAnchor="middle"
                  fill={isHovered ? "#ffffff" : "rgba(255,255,255,0.55)"}
                  fontSize="11"
                >
                  {d.label}
                </text>
              )}

              {isHovered && (
                <>
                  <line
                    x1={x}
                    y1={padTop}
                    x2={x}
                    y2={padTop + innerH}
                    stroke="rgba(255,255,255,0.28)"
                  />
                  {chartStyle === "area" && (
                    <>
                      <circle
                        cx={x}
                        cy={getY(d.views)}
                        r="5"
                        fill="#c98f65"
                        stroke="#34241C"
                        strokeWidth="2"
                      />
                      <circle
                        cx={x}
                        cy={getY(d.uniqueVisitors)}
                        r="4.5"
                        fill="#ffffff"
                        stroke="#34241C"
                        strokeWidth="2"
                      />
                    </>
                  )}
                </>
              )}

              <rect
                x={x - Math.max(12, barSlot / 2)}
                y={padTop}
                width={Math.max(24, barSlot)}
                height={innerH + 10}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoverIdx(idx)}
                onMouseLeave={() => setHoverIdx(null)}
              />
            </g>
          );
        })}
      </svg>

      <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-[13px]">
        <div className="flex items-center gap-5">
          <span className="inline-flex items-center gap-2 text-white/85">
            <span className="w-3 h-3 bg-[#c98f65] inline-block" />
            Page Views
          </span>
          <span className="inline-flex items-center gap-2 text-white/85">
            <span className="w-3 h-3 bg-[#f0ebe5] inline-block" />
            Unique Visitors
          </span>
        </div>

        <div className="text-white/90">
          {activePoint ? (
            <span>
              <strong>{activePoint.label}:</strong> {activePoint.uniqueVisitors}{" "}
              unique visitors · {activePoint.views} views
            </span>
          ) : (
            <span className="text-white/55">
              Hover over any day on the chart to inspect daily traffic
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function eventBadgeMeta(type: VisitorEventItem["type"]) {
  switch (type) {
    case "session_start":
      return {
        label: "NEW VISIT",
        cls: "bg-[var(--bg-dark-1)] text-white",
      };
    case "page_view":
      return {
        label: "OPENED PAGE",
        cls: "bg-[var(--primary-color)] text-white",
      };
    case "page_leave":
      return {
        label: "TIME SPENT",
        cls: "bg-black/10 text-[var(--heading-font-color)]",
      };
    case "click":
      return {
        label: "CLICKED",
        cls: "bg-amber-900/15 text-amber-950 border border-amber-900/25",
      };
    case "scroll":
      return {
        label: "SCROLLED",
        cls: "bg-stone-200 text-stone-800",
      };
    case "form_start":
      return {
        label: "FORM STARTED",
        cls: "bg-sky-900/15 text-sky-950 border border-sky-900/25",
      };
    case "form_submit":
      return {
        label: "CONVERTED LEAD",
        cls: "bg-emerald-700 text-white",
      };
  }
}

export function AnalyticsDashboard() {
  const [subTab, setSubTab] = useState<AnalyticsSubTab>("overview");
  const [days, setDays] = useState<7 | 14 | 30>(14);
  const [chartStyle, setChartStyle] = useState<"area" | "bar">("area");

  const [data, setData] = useState<AnalyticsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [logSearch, setLogSearch] = useState("");

  // Client Journeys State
  const [journeyFilter, setJourneyFilter] = useState<JourneyFilter>("all");
  const [journeySearch, setJourneySearch] = useState("");
  const [profiles, setProfiles] = useState<VisitorProfile[]>([]);
  const [selectedVisitorId, setSelectedVisitorId] = useState<string | null>(null);
  const [selectedDetail, setSelectedDetail] = useState<{
    profile: VisitorProfile | null;
    events: VisitorEventItem[];
    leads: LeadItem[];
  } | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // Leads State
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [loadingLeads, setLoadingLeads] = useState(false);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const res = await fetch(`/api/analytics?days=${days}`);
        const json = (await res.json()) as AnalyticsPayload & { error?: string };
        if (!active) return;
        if (!res.ok) {
          setError(json.error || "Failed to load visitor analytics.");
          return;
        }
        setError(null);
        setData(json);
      } catch {
        if (active) setError("Network error while loading analytics.");
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, [days]);

  useEffect(() => {
    if (subTab !== "journeys") return;
    let active = true;

    async function loadProfiles() {
      try {
        const res = await fetch(`/api/analytics/journeys?filter=${journeyFilter}`);
        const json = (await res.json()) as { profiles?: VisitorProfile[] };
        if (!active || !res.ok) return;
        const list = json.profiles ?? [];
        setProfiles(list);
        if (list.length > 0 && !selectedVisitorId) {
          setSelectedVisitorId(list[0].visitorId);
        }
      } catch {
        // Ignore transient network errors
      }
    }

    void loadProfiles();
    return () => {
      active = false;
    };
  }, [subTab, journeyFilter, selectedVisitorId]);

  useEffect(() => {
    if (subTab !== "journeys" || !selectedVisitorId) return;
    let active = true;

    async function loadDetail() {
      setLoadingDetail(true);
      try {
        const res = await fetch(
          `/api/analytics/journeys?visitorId=${encodeURIComponent(
            selectedVisitorId!
          )}`
        );
        const json = (await res.json()) as {
          profile?: VisitorProfile | null;
          events?: VisitorEventItem[];
          leads?: LeadItem[];
        };
        if (!active || !res.ok) return;
        setSelectedDetail({
          profile: json.profile ?? null,
          events: json.events ?? [],
          leads: json.leads ?? [],
        });
      } finally {
        if (active) setLoadingDetail(false);
      }
    }

    void loadDetail();
    return () => {
      active = false;
    };
  }, [subTab, selectedVisitorId]);

  useEffect(() => {
    if (subTab !== "leads") return;
    let active = true;

    async function loadLeads() {
      setLoadingLeads(true);
      try {
        const res = await fetch("/api/leads");
        const json = (await res.json()) as { leads?: LeadItem[] };
        if (active && res.ok) {
          setLeads(json.leads ?? []);
        }
      } finally {
        if (active) setLoadingLeads(false);
      }
    }

    void loadLeads();
    return () => {
      active = false;
    };
  }, [subTab]);

  const handleRefresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/analytics?days=${days}`);
      const json = (await res.json()) as AnalyticsPayload & { error?: string };
      if (!res.ok) {
        setError(json.error || "Failed to load visitor analytics.");
        return;
      }
      setData(json);
    } catch {
      setError("Network error while loading analytics.");
    } finally {
      setLoading(false);
    }
  }, [days]);

  const openVisitorJourney = (visitorId: string) => {
    if (!visitorId) return;
    setSelectedVisitorId(visitorId);
    setSubTab("journeys");
  };

  const updateLeadStatus = async (
    leadId: string,
    status: "new" | "contacted" | "archived"
  ) => {
    const res = await fetch(`/api/leads/${leadId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setLeads((prev) =>
        prev.map((l) => (l.id === leadId ? { ...l, status } : l))
      );
    }
  };

  const handleResendLeadAlert = async (leadId: string) => {
    const res = await fetch(`/api/leads/${leadId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resendAlert: true }),
    });
    if (res.ok) {
      const json = (await res.json()) as {
        emailAlertStatus?: "sent" | "skipped" | "failed";
        emailAlertDetail?: string;
      };
      setLeads((prev) =>
        prev.map((l) =>
          l.id === leadId
            ? {
                ...l,
                emailAlertStatus: json.emailAlertStatus ?? l.emailAlertStatus,
                emailAlertDetail: json.emailAlertDetail ?? l.emailAlertDetail,
              }
            : l
        )
      );
    }
  };

  const filteredLogs = useMemo(() => {
    if (!data) return [];
    const q = logSearch.trim().toLowerCase();
    if (!q) return data.recentVisits;
    return data.recentVisits.filter(
      (v) =>
        v.ip.toLowerCase().includes(q) ||
        v.city.toLowerCase().includes(q) ||
        v.country.toLowerCase().includes(q) ||
        v.path.toLowerCase().includes(q) ||
        v.browser.toLowerCase().includes(q) ||
        v.os.toLowerCase().includes(q) ||
        v.referrer.toLowerCase().includes(q)
    );
  }, [data, logSearch]);

  const filteredProfiles = useMemo(() => {
    const q = journeySearch.trim().toLowerCase();
    if (!q) return profiles;
    return profiles.filter(
      (p) =>
        p.visitorId.toLowerCase().includes(q) ||
        p.ip.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.country.toLowerCase().includes(q) ||
        p.leadName.toLowerCase().includes(q) ||
        p.leadEmail.toLowerCase().includes(q) ||
        p.leadPhone.toLowerCase().includes(q) ||
        p.lastPath.toLowerCase().includes(q)
    );
  }, [profiles, journeySearch]);

  if (loading && !data) {
    return (
      <div className="bg-[var(--bg-light)] border border-black/10 p-12 text-center">
        <div className="subtitle mb-2">Visitor Intelligence</div>
        <p className="mb-0">Loading live visitor analytics from MongoDB...</p>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="bg-red-950/5 border-l-4 border-red-700 p-6 text-red-900">
        {error}
      </div>
    );
  }

  if (!data) return null;

  const maxLoc = Math.max(1, ...data.topLocations.map((l) => l.count));
  const maxPage = Math.max(1, ...data.topPages.map((p) => p.count));
  const maxDevice = Math.max(1, ...data.devices.map((d) => d.count));
  const maxRef = Math.max(1, ...data.referrers.map((r) => r.count));
  const maxClick = Math.max(1, ...(data.topClicks ?? []).map((c) => c.count));
  const maxScroll = Math.max(1, ...(data.scrollDepth ?? []).map((s) => s.count));

  return (
    <div className="space-y-8">
      {/* Header + Sub-Navigation */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <Reveal variant="fadeInUp">
            <div className="subtitle">End-Level Client Intelligence</div>
            <h1 className="text-[36px] md:text-[52px] leading-[1] mb-2">
              Traffic &amp; Client Journeys
            </h1>
            <p className="mb-0">
              Track every visit count, page time, button click, scroll depth, IP location, and lead journey.
            </p>
          </Reveal>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "overview", label: "Overview & Graphs", Icon: BarChart3 },
              { id: "journeys", label: "Client Journeys (A–Z)", Icon: History },
              { id: "leads", label: "Leads & Inquiries", Icon: UserCheck },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSubTab(id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-[12px] uppercase tracking-wider cursor-pointer border-0 transition-colors ${
                subTab === id
                  ? "bg-[var(--bg-dark-1)] text-white font-semibold"
                  : "bg-[var(--bg-light)] text-[var(--heading-font-color)] border border-black/10 hover:bg-black/10"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* SUB-TAB 1: OVERVIEW & GRAPHS */}
      {subTab === "overview" && (
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {([7, 14, 30] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    setLoading(true);
                    setDays(d);
                  }}
                  className={`px-3.5 py-2 text-[12px] uppercase tracking-wider cursor-pointer border-0 transition-colors ${
                    days === d
                      ? "bg-[var(--primary-color)] text-white font-semibold"
                      : "bg-[var(--bg-light)] text-[var(--heading-font-color)] border border-black/10 hover:bg-black/10"
                  }`}
                >
                  {d} Days
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => void handleRefresh()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[var(--bg-dark-1)] text-white text-[12px] uppercase tracking-wider hover:bg-[var(--primary-color)] transition-colors cursor-pointer border-0"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: `Unique Visitors (${days}d)`,
                value: data.summary.uniqueVisitors,
                sub: `${data.summary.todayVisitors} today`,
                Icon: Users,
              },
              {
                label: `Total Page Views (${days}d)`,
                value: data.summary.totalViews,
                sub: `${data.summary.todayViews} views today`,
                Icon: Activity,
              },
              {
                label: "Avg Time Per Page",
                value: formatDuration(data.summary.avgDurationSec),
                sub: `${data.topLocations.length} locations reached`,
                Icon: Clock,
              },
              {
                label: "Mobile Traffic Share",
                value: `${data.summary.mobileShare}%`,
                sub: `${100 - data.summary.mobileShare}% Desktop / Tablet`,
                Icon: Smartphone,
              },
            ].map(({ label, value, sub, Icon }, idx) => (
              <Reveal key={label} variant="fadeInUp" delay={idx * 0.06}>
                <div className="bg-[var(--bg-light)] border border-black/10 p-6 h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[12px] uppercase tracking-wider text-[var(--body-font-color)]">
                      {label}
                    </span>
                    <Icon className="h-4 w-4 text-[var(--primary-color)] shrink-0" />
                  </div>
                  <div className="text-[32px] leading-none text-[var(--heading-font-color)] mb-2">
                    {value}
                  </div>
                  <div className="text-[12px] text-[var(--primary-color)] truncate">
                    {sub}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Dark Espresso Daily Chart */}
          <section className="bg-[var(--bg-dark-1)] text-light border border-white/10 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-[var(--primary-color)] font-semibold mb-1">
                  Daily Traffic Trend
                </div>
                <h2 className="text-[24px] sm:text-[28px] text-white mb-0">
                  Visitors &amp; Views Over Last {days} Days
                </h2>
              </div>

              <div className="flex items-center gap-1 bg-[var(--bg-dark-2)] p-1 border border-white/10">
                <button
                  type="button"
                  onClick={() => setChartStyle("area")}
                  className={`px-3 py-1.5 text-[12px] uppercase tracking-wider cursor-pointer border-0 transition-colors ${
                    chartStyle === "area"
                      ? "bg-[var(--primary-color)] text-white"
                      : "bg-transparent text-white/70 hover:text-white"
                  }`}
                >
                  Area Line
                </button>
                <button
                  type="button"
                  onClick={() => setChartStyle("bar")}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 text-[12px] uppercase tracking-wider cursor-pointer border-0 transition-colors ${
                    chartStyle === "bar"
                      ? "bg-[var(--primary-color)] text-white"
                      : "bg-transparent text-white/70 hover:text-white"
                  }`}
                >
                  <BarChart3 className="h-3.5 w-3.5" />
                  <span>Bars</span>
                </button>
              </div>
            </div>

            <DailyTrafficChart daily={data.daily} chartStyle={chartStyle} />
          </section>

          {/* Breakdown Grids */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Clicked Buttons & CTAs */}
            <div className="bg-[var(--bg-light)] border border-black/10 p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <div className="subtitle mb-0">Interaction Heatmap</div>
                  <h3 className="mb-0 text-[22px]">Top Clicked Buttons &amp; Links</h3>
                </div>
                <MousePointerClick className="h-5 w-5 text-[var(--primary-color)]" />
              </div>

              {!data.topClicks || data.topClicks.length === 0 ? (
                <p className="text-[14px] opacity-75 mb-0">
                  No button clicks captured yet. Click links/buttons on the public site to see live stats.
                </p>
              ) : (
                <div className="space-y-3.5">
                  {data.topClicks.map((item, idx) => (
                    <div key={`${item.label}-${idx}`}>
                      <div className="flex items-center justify-between text-[14px] mb-1 gap-3">
                        <span className="font-medium text-[var(--heading-font-color)] truncate">
                          {item.label}
                          {item.target && (
                            <span className="ml-2 text-[12px] opacity-60">
                              → {item.target}
                            </span>
                          )}
                        </span>
                        <span className="text-[13px] shrink-0">{item.count} clicks</span>
                      </div>
                      <div className="w-full h-2 bg-black/5">
                        <div
                          className="h-full bg-[var(--primary-color)]"
                          style={{ width: `${Math.round((item.count / maxClick) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Scroll Depth Funnel */}
            <div className="bg-[var(--bg-light)] border border-black/10 p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <div className="subtitle mb-0">Reader Engagement</div>
                  <h3 className="mb-0 text-[22px]">Scroll Depth Milestones</h3>
                </div>
                <ArrowDownUp className="h-5 w-5 text-[var(--primary-color)]" />
              </div>

              {!data.scrollDepth || data.scrollDepth.length === 0 ? (
                <p className="text-[14px] opacity-75 mb-0">
                  No scroll milestones recorded yet. Scroll down public pages to populate depth bars.
                </p>
              ) : (
                <div className="space-y-4">
                  {[25, 50, 75, 100].map((milestone) => {
                    const found = data.scrollDepth.find((s) => s.depth === milestone);
                    const count = found?.count ?? 0;
                    return (
                      <div key={milestone}>
                        <div className="flex justify-between text-[14px] mb-1">
                          <span className="font-medium text-[var(--heading-font-color)]">
                            Reached {milestone}% of Page
                          </span>
                          <span>{count} times</span>
                        </div>
                        <div className="w-full h-2.5 bg-black/5">
                          <div
                            className="h-full bg-[var(--bg-dark-1)] transition-all"
                            style={{ width: `${Math.round((count / maxScroll) * 100)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Top Locations */}
            <div className="bg-[var(--bg-light)] border border-black/10 p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <div className="subtitle mb-0">Geographic Reach</div>
                  <h3 className="mb-0 text-[22px]">Top Visitor Locations</h3>
                </div>
                <MapPin className="h-5 w-5 text-[var(--primary-color)]" />
              </div>

              {data.topLocations.length === 0 ? (
                <p className="text-[14px] opacity-75 mb-0">No location records yet.</p>
              ) : (
                <div className="space-y-3.5">
                  {data.topLocations.map((loc) => (
                    <div key={`${loc.city}-${loc.country}`}>
                      <div className="flex items-center justify-between text-[14px] mb-1">
                        <span className="font-medium text-[var(--heading-font-color)]">
                          {loc.city}, {loc.country}
                        </span>
                        <span className="text-[13px] text-[var(--body-font-color)]">
                          {loc.uniqueVisitors} visitors · {loc.count} views
                        </span>
                      </div>
                      <div className="w-full h-2 bg-black/5 overflow-hidden">
                        <div
                          className="h-full bg-[var(--primary-color)]"
                          style={{ width: `${Math.round((loc.count / maxLoc) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Top Pages */}
            <div className="bg-[var(--bg-light)] border border-black/10 p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <div className="subtitle mb-0">Content Performance</div>
                  <h3 className="mb-0 text-[22px]">Most Visited Pages</h3>
                </div>
                <Activity className="h-5 w-5 text-[var(--primary-color)]" />
              </div>

              {data.topPages.length === 0 ? (
                <p className="text-[14px] opacity-75 mb-0">No page views recorded yet.</p>
              ) : (
                <div className="space-y-3.5">
                  {data.topPages.map((page) => (
                    <div key={page.name}>
                      <div className="flex items-center justify-between text-[14px] mb-1 gap-3">
                        <Link
                          href={page.name}
                          className="font-medium text-[var(--heading-font-color)] hover:text-[var(--primary-color)] no-underline truncate"
                        >
                          {page.name}
                        </Link>
                        <span className="text-[13px] text-[var(--body-font-color)] shrink-0">
                          {page.count} views
                        </span>
                      </div>
                      <div className="w-full h-2 bg-black/5 overflow-hidden">
                        <div
                          className="h-full bg-[var(--bg-dark-1)]"
                          style={{ width: `${Math.round((page.count / maxPage) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Devices, Browsers, OS */}
            <div className="bg-[var(--bg-light)] border border-black/10 p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="subtitle mb-0">Client Hardware</div>
                  <h3 className="mb-0 text-[22px]">Devices, Browsers &amp; OS</h3>
                </div>
                <Laptop className="h-5 w-5 text-[var(--primary-color)]" />
              </div>

              <div className="space-y-3">
                {data.devices.map((d) => (
                  <div key={d.name}>
                    <div className="flex justify-between text-[14px] mb-1">
                      <span className="font-medium text-[var(--heading-font-color)]">
                        {d.name}
                      </span>
                      <span>{d.count}</span>
                    </div>
                    <div className="w-full h-2 bg-black/5">
                      <div
                        className="h-full bg-[var(--primary-color)]"
                        style={{ width: `${Math.round((d.count / maxDevice) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-black/10">
                <div>
                  <div className="text-[12px] uppercase tracking-wider font-semibold text-[var(--heading-font-color)] mb-2">
                    Browsers
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {data.browsers.map((b) => (
                      <span
                        key={b.name}
                        className="px-2.5 py-1 bg-[var(--bg-default)] text-[12px] text-[var(--heading-font-color)]"
                      >
                        {b.name}: {b.count}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-[12px] uppercase tracking-wider font-semibold text-[var(--heading-font-color)] mb-2">
                    Operating Systems
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {data.operatingSystems.map((o) => (
                      <span
                        key={o.name}
                        className="px-2.5 py-1 bg-[var(--bg-default)] text-[12px] text-[var(--heading-font-color)]"
                      >
                        {o.name}: {o.count}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Traffic Sources */}
            <div className="bg-[var(--bg-light)] border border-black/10 p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <div className="subtitle mb-0">Acquisition</div>
                  <h3 className="mb-0 text-[22px]">Traffic Referrers</h3>
                </div>
                <Globe2 className="h-5 w-5 text-[var(--primary-color)]" />
              </div>

              {data.referrers.length === 0 ? (
                <p className="text-[14px] opacity-75 mb-0">No referral traffic yet.</p>
              ) : (
                <div className="space-y-3.5">
                  {data.referrers.map((r) => (
                    <div key={r.name}>
                      <div className="flex justify-between text-[14px] mb-1">
                        <span className="font-medium text-[var(--heading-font-color)]">
                          {r.name}
                        </span>
                        <span>{r.count} visits</span>
                      </div>
                      <div className="w-full h-2 bg-black/5">
                        <div
                          className="h-full bg-[var(--bg-dark-2)]"
                          style={{ width: `${Math.round((r.count / maxRef) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Recent Client Visits Log Table */}
          <div className="bg-[var(--bg-light)] border border-black/10 p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
              <div>
                <div className="subtitle mb-0">Live Session Log</div>
                <h3 className="mb-1 text-[22px]">
                  Recent Client Visits (Click Any Visitor for Full A–Z Journey)
                </h3>
              </div>

              <div className="relative w-full md:w-[280px]">
                <Search className="h-4 w-4 text-[var(--primary-color)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={logSearch}
                  onChange={(e) => setLogSearch(e.target.value)}
                  placeholder="Filter IP, city, page, OS..."
                  className="w-full pl-9 pr-3 py-2 bg-white border border-black/15 text-[14px] text-[var(--heading-font-color)] outline-none focus:border-[var(--primary-color)]"
                />
              </div>
            </div>

            <div className="overflow-x-auto border border-black/10 bg-white">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="bg-[var(--bg-dark-1)] text-white uppercase tracking-wider text-[11px]">
                    <th className="py-3 px-4 font-semibold">Time</th>
                    <th className="py-3 px-4 font-semibold">IP &amp; Visitor</th>
                    <th className="py-3 px-4 font-semibold">Location &amp; TZ</th>
                    <th className="py-3 px-4 font-semibold">Page Visited</th>
                    <th className="py-3 px-4 font-semibold">Device / OS / Browser</th>
                    <th className="py-3 px-4 font-semibold">Screen &amp; Lang</th>
                    <th className="py-3 px-4 font-semibold">Journey</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10">
                  {filteredLogs.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-8 px-4 text-center opacity-70">
                        No visitor logs recorded yet. Visit any public page to record your first journey.
                      </td>
                    </tr>
                  ) : (
                    filteredLogs.map((visit) => (
                      <tr key={visit.id} className="hover:bg-[var(--bg-default)]/45">
                        <td className="py-3 px-4 whitespace-nowrap text-[var(--body-font-color)]">
                          {new Date(visit.createdAt).toLocaleString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="font-mono font-semibold text-[var(--heading-font-color)]">
                            {visit.ip}
                          </div>
                          <div className="text-[11px] opacity-65">
                            ID: {visit.shortVisitorId}
                          </div>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="font-medium text-[var(--heading-font-color)]">
                            {visit.city}
                            {visit.region ? `, ${visit.region}` : ""}, {visit.country}
                          </div>
                          {visit.timezone && (
                            <div className="text-[11px] opacity-65">{visit.timezone}</div>
                          )}
                        </td>
                        <td className="py-3 px-4 max-w-[200px] truncate">
                          <Link
                            href={visit.path}
                            className="text-[var(--primary-color)] hover:underline no-underline font-medium"
                          >
                            {visit.path}
                          </Link>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="text-[var(--heading-font-color)]">
                            {visit.deviceType} · {visit.os}
                          </div>
                          <div className="text-[11px] opacity-65">{visit.browser}</div>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div>{visit.screen}</div>
                          <div className="text-[11px] opacity-65">{visit.language}</div>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => openVisitorJourney(visit.visitorId)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-[var(--bg-dark-1)] text-white text-[11px] uppercase tracking-wider hover:bg-[var(--primary-color)] cursor-pointer border-0"
                          >
                            <Eye className="h-3 w-3" />
                            <span>A–Z Log</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: CLIENT JOURNEYS (A-Z MOVEMENT TIMELINE) */}
      {subTab === "journeys" && (
        <div className="space-y-6">
          {/* Clarity Banner Hint */}
          <div className="bg-[var(--bg-dark-1)] text-light p-5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[var(--primary-color)] font-semibold mb-1">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Visual Heatmaps &amp; Cursor Replay Ready</span>
              </div>
              <p className="text-[13px] text-white/80 mb-0">
                Every click, scroll, visit count, page duration, and form conversion is stored below.
                Add free <code>NEXT_PUBLIC_CLARITY_ID</code> in <code>.env.local</code> anytime for visual mouse replay.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left List: Visitor Profiles */}
            <div className="lg:col-span-5 bg-[var(--bg-light)] border border-black/10 p-5 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "all", label: "All Visitors" },
                    { id: "leads", label: "Converted Leads" },
                    { id: "returning", label: "Returning (2+)" },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setJourneyFilter(f.id)}
                    className={`px-3 py-1.5 text-[11px] uppercase tracking-wider cursor-pointer border-0 ${
                      journeyFilter === f.id
                        ? "bg-[var(--primary-color)] text-white font-semibold"
                        : "bg-black/5 text-[var(--heading-font-color)]"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="h-4 w-4 text-[var(--primary-color)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={journeySearch}
                  onChange={(e) => setJourneySearch(e.target.value)}
                  placeholder="Search name, IP, city, page..."
                  className="w-full pl-9 pr-3 py-2 bg-white border border-black/15 text-[13px] text-[var(--heading-font-color)] outline-none focus:border-[var(--primary-color)]"
                />
              </div>

              <div className="space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
                {filteredProfiles.length === 0 ? (
                  <div className="py-10 text-center text-[14px] opacity-70">
                    No client journeys recorded yet. Browse public pages to start tracking.
                  </div>
                ) : (
                  filteredProfiles.map((profile) => {
                    const active = selectedVisitorId === profile.visitorId;
                    return (
                      <button
                        key={profile.id}
                        type="button"
                        onClick={() => setSelectedVisitorId(profile.visitorId)}
                        className={`w-full text-left p-4 border transition-colors cursor-pointer ${
                          active
                            ? "bg-[var(--bg-dark-1)] text-white border-[var(--bg-dark-1)]"
                            : "bg-white text-[var(--heading-font-color)] border-black/10 hover:border-[var(--primary-color)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="font-semibold text-[14px] truncate">
                            {profile.isLead
                              ? profile.leadName || "Converted Lead"
                              : `Visitor #${profile.visitorId.slice(0, 8)}`}
                          </span>
                          <span
                            className={`px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold shrink-0 ${
                              profile.isLead
                                ? "bg-emerald-700 text-white"
                                : active
                                ? "bg-[var(--primary-color)] text-white"
                                : "bg-[var(--bg-default)] text-[var(--heading-font-color)]"
                            }`}
                          >
                            {profile.isLead
                              ? "Lead"
                              : `Visit #${profile.visitCount}`}
                          </span>
                        </div>

                        <div
                          className={`text-[12px] mb-2 truncate ${
                            active ? "text-white/75" : "text-[var(--body-font-color)]"
                          }`}
                        >
                          {profile.city}, {profile.country} · {profile.ip}
                        </div>

                        <div
                          className={`flex flex-wrap gap-x-3 gap-y-1 text-[11px] ${
                            active ? "text-white/65" : "opacity-70"
                          }`}
                        >
                          <span>{profile.visitCount} visits</span>
                          <span>{profile.totalPageViews} pages</span>
                          <span>{profile.totalEvents} events</span>
                          <span>{formatDuration(profile.totalDurationSec)}</span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right Detail: Full A-Z Chronological Movement Log */}
            <div className="lg:col-span-7 bg-[var(--bg-light)] border border-black/10 p-6">
              {!selectedVisitorId ? (
                <div className="py-16 text-center opacity-70">
                  Select a visitor from the left to inspect their A-to-Z website movements.
                </div>
              ) : loadingDetail ? (
                <div className="py-16 text-center opacity-70">
                  Loading full client timeline...
                </div>
              ) : selectedDetail?.profile ? (
                <div className="space-y-6">
                  {/* Profile Header Summary */}
                  <div className="bg-[var(--bg-dark-1)] text-white p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="text-[11px] uppercase tracking-widest text-[var(--primary-color)] font-semibold mb-1">
                          {selectedDetail.profile.isLead
                            ? "Identified Lead Profile"
                            : "Anonymous Visitor Profile"}
                        </div>
                        <h3 className="text-white text-[24px] mb-1">
                          {selectedDetail.profile.isLead
                            ? selectedDetail.profile.leadName
                            : `Visitor #${selectedDetail.profile.visitorId.slice(0, 8)}`}
                        </h3>
                        <div className="text-[13px] text-white/75">
                          {selectedDetail.profile.city}
                          {selectedDetail.profile.region
                            ? `, ${selectedDetail.profile.region}`
                            : ""}
                          , {selectedDetail.profile.country} · IP:{" "}
                          <code className="text-white">
                            {selectedDetail.profile.ip}
                          </code>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-[26px] leading-none font-semibold text-white">
                          {selectedDetail.profile.visitCount} Visits
                        </div>
                        <div className="text-[12px] text-white/70 mt-1">
                          Total Time:{" "}
                          {formatDuration(selectedDetail.profile.totalDurationSec)}
                        </div>
                      </div>
                    </div>

                    {selectedDetail.profile.isLead && (
                      <div className="mb-4 p-4 bg-emerald-950/60 border border-emerald-500/30 space-y-3 text-[13px]">
                        <div className="flex flex-wrap gap-4">
                          <span className="inline-flex items-center gap-1.5">
                            <Mail className="h-3.5 w-3.5 text-emerald-400" />
                            {selectedDetail.profile.leadEmail}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Phone className="h-3.5 w-3.5 text-emerald-400" />
                            {selectedDetail.profile.leadPhone}
                          </span>
                        </div>
                        {selectedDetail.leads[0]?.message && (
                          <div className="text-[12px] text-white/85 bg-black/25 p-2.5 border-l-2 border-emerald-400">
                            &ldquo;{selectedDetail.leads[0].message}&rdquo;
                          </div>
                        )}
                        <LeadQuickActions
                          key={
                            selectedDetail.leads[0]?.id ??
                            selectedDetail.profile.visitorId
                          }
                          variant="dark"
                          lead={{
                            id: selectedDetail.leads[0]?.id,
                            name: selectedDetail.profile.leadName,
                            email: selectedDetail.profile.leadEmail,
                            phone: selectedDetail.profile.leadPhone,
                            message: selectedDetail.leads[0]?.message,
                            status: selectedDetail.leads[0]?.status,
                            replies: selectedDetail.leads[0]?.replies,
                          }}
                        />
                      </div>
                    )}

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/15 text-[12px]">
                      <div>
                        <div className="text-white/50">Device / OS</div>
                        <div>
                          {selectedDetail.profile.deviceType} ·{" "}
                          {selectedDetail.profile.os}
                        </div>
                      </div>
                      <div>
                        <div className="text-white/50">Browser / Screen</div>
                        <div>
                          {selectedDetail.profile.browser} ·{" "}
                          {selectedDetail.profile.screen || "—"}
                        </div>
                      </div>
                      <div>
                        <div className="text-white/50">First Source</div>
                        <div>{selectedDetail.profile.firstReferrer}</div>
                      </div>
                      <div>
                        <div className="text-white/50">Landing Page</div>
                        <div className="truncate">
                          {selectedDetail.profile.landingPath}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Chronological Event Timeline */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="mb-0 text-[18px]">
                        Every Action &amp; Movement ({selectedDetail.events.length}{" "}
                        recorded events)
                      </h4>
                      <span className="text-[12px] opacity-65">Newest first</span>
                    </div>

                    <div className="space-y-2.5 max-h-[480px] overflow-y-auto pr-1">
                      {selectedDetail.events.map((ev) => {
                        const meta = eventBadgeMeta(ev.type);
                        return (
                          <div
                            key={ev.id}
                            className="p-3.5 bg-white border border-black/10 flex items-start justify-between gap-3 text-[13px]"
                          >
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold ${meta.cls}`}
                                >
                                  {meta.label}
                                </span>
                                <span className="font-semibold text-[var(--heading-font-color)] break-words">
                                  {ev.label || ev.path}
                                </span>
                              </div>
                              <div className="text-[12px] text-[var(--body-font-color)] flex flex-wrap gap-x-3 gap-y-0.5">
                                <span>Page: {ev.path}</span>
                                {ev.target && <span>Target: {ev.target}</span>}
                                {ev.durationSec > 0 && (
                                  <span className="font-semibold text-[var(--primary-color)]">
                                    Stayed: {formatDuration(ev.durationSec)}
                                  </span>
                                )}
                                {ev.depth > 0 && <span>Depth: {ev.depth}%</span>}
                              </div>
                            </div>

                            <span className="text-[11px] opacity-60 whitespace-nowrap shrink-0">
                              {new Date(ev.createdAt).toLocaleString("en-GB", {
                                day: "2-digit",
                                month: "short",
                                hour: "2-digit",
                                minute: "2-digit",
                                second: "2-digit",
                              })}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center opacity-70">
                  Visitor profile not found.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: LEADS & INQUIRIES */}
      {subTab === "leads" && (
        <div className="bg-[var(--bg-light)] border border-black/10 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="subtitle mb-0">Consultation Requests</div>
              <h3 className="mb-0 text-[22px]">
                Contact Form Leads ({leads.length})
              </h3>
            </div>
            <FileCheck2 className="h-5 w-5 text-[var(--primary-color)]" />
          </div>

          {loadingLeads ? (
            <div className="py-10 text-center opacity-70">Loading inquiries...</div>
          ) : leads.length === 0 ? (
            <div className="py-10 text-center opacity-70">
              No consultation form submissions yet. Submit the{" "}
              <Link href="/contact" className="text-[var(--primary-color)] underline">
                Contact Form
              </Link>{" "}
              to see leads linked with their full visitor journey!
            </div>
          ) : (
            <div className="space-y-4">
              {leads.map((lead) => (
                <div
                  key={lead.id}
                  className="bg-white border border-black/10 p-5 space-y-4"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-3">
                        <h4 className="mb-0 text-[18px]">{lead.name}</h4>
                        {lead.source === "calculator" && (
                          <span className="px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold bg-[#34241C] text-[#F0EBE5]">
                            Quote Calculator
                          </span>
                        )}
                        {lead.source === "brochure" && (
                          <span className="px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold bg-[#805231] text-white">
                            Studio Lookbook
                          </span>
                        )}
                        <span
                          className={`px-2.5 py-0.5 text-[11px] uppercase tracking-wider font-semibold ${
                            lead.status === "new"
                              ? "bg-[var(--primary-color)] text-white"
                              : lead.status === "contacted"
                              ? "bg-emerald-700 text-white"
                              : "bg-black/10 text-[var(--heading-font-color)]"
                          }`}
                        >
                          {lead.status}
                        </span>
                        <span
                          title={lead.emailAlertDetail || "Email alert status"}
                          className={`px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold ${
                            lead.emailAlertStatus === "sent"
                              ? "bg-emerald-950/10 text-emerald-800 border border-emerald-700/20"
                              : lead.emailAlertStatus === "failed"
                              ? "bg-red-950/10 text-red-800 border border-red-700/20"
                              : "bg-amber-950/10 text-amber-900 border border-amber-700/20"
                          }`}
                        >
                          {lead.emailAlertStatus === "sent"
                            ? "Alert Email Sent"
                            : lead.emailAlertStatus === "failed"
                            ? "Alert Failed"
                            : "Email Key Pending"}
                        </span>
                        <span className="text-[12px] opacity-60">
                          {new Date(lead.createdAt).toLocaleString("en-GB")}
                        </span>
                      </div>
                      <div className="text-[13px] flex flex-wrap gap-4 text-[var(--heading-font-color)]">
                        <span>{lead.email}</span>
                        <span>•</span>
                        <span>{lead.phone}</span>
                      </div>
                      <p className="text-[14px] mb-0 opacity-85 whitespace-pre-line">
                        {lead.message}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <select
                        aria-label={`Status for ${lead.name}`}
                        value={lead.status}
                        onChange={(e) =>
                          void updateLeadStatus(
                            lead.id,
                            e.target.value as "new" | "contacted" | "archived"
                          )
                        }
                        className="px-3 py-2 bg-[var(--bg-default)] border border-black/15 text-[12px] uppercase tracking-wider"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="archived">Archived</option>
                      </select>

                      {lead.visitorId && (
                        <button
                          type="button"
                          onClick={() => openVisitorJourney(lead.visitorId)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[var(--bg-dark-1)] text-white text-[12px] uppercase tracking-wider hover:bg-[var(--primary-color)] cursor-pointer border-0"
                        >
                          <History className="h-3.5 w-3.5" />
                          <span>View Journey</span>
                        </button>
                      )}

                      {lead.emailAlertStatus !== "sent" && (
                        <button
                          type="button"
                          onClick={() => void handleResendLeadAlert(lead.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 bg-black/5 text-[var(--heading-font-color)] hover:bg-[var(--primary-color)] hover:text-white text-[11px] uppercase tracking-wider cursor-pointer border-0 transition-colors"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Resend Alert</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-black/10">
                    <LeadQuickActions
                      lead={lead}
                      onReplyLogged={(leadId, nextStatus, nextReplies) => {
                        setLeads((prev) =>
                          prev.map((item) =>
                            item.id === leadId
                              ? { ...item, status: nextStatus, replies: nextReplies }
                              : item
                          )
                        );
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
