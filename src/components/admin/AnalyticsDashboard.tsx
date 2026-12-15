"use client";

import { motion } from "framer-motion";
import {
  Activity,
  BarChart3,
  Globe2,
  Laptop,
  MapPin,
  RefreshCw,
  Search,
  Smartphone,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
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

interface RecentVisit {
  id: string;
  visitorId: string;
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
  };
  daily: DailyPoint[];
  topPages: CountItem[];
  topLocations: LocationItem[];
  devices: CountItem[];
  browsers: CountItem[];
  operatingSystems: CountItem[];
  referrers: CountItem[];
  recentVisits: RecentVisit[];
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

        {/* Horizontal Gridlines & Y Labels */}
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

        {/* X Axis Labels + Interactive Hover Targets */}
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

      {/* Hover Tooltip Bar */}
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

export function AnalyticsDashboard() {
  const [days, setDays] = useState<7 | 14 | 30>(14);
  const [chartStyle, setChartStyle] = useState<"area" | "bar">("area");
  const [data, setData] = useState<AnalyticsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [logSearch, setLogSearch] = useState("");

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

  if (loading && !data) {
    return (
      <div className="bg-[var(--bg-light)] border border-black/10 p-12 text-center">
        <div className="subtitle mb-2">Visitor Intelligence</div>
        <p className="mb-0">Loading live visitor graphs from MongoDB...</p>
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

  return (
    <div className="space-y-8">
      {/* Header + Range Selector */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <Reveal variant="fadeInUp">
            <div className="subtitle">Visitor Intelligence</div>
            <h1 className="text-[36px] md:text-[52px] leading-[1] mb-2">
              Traffic &amp; Client Insights
            </h1>
            <p className="mb-0">
              Real-time daily visitors, geographic locations, IP logs, and device breakdown from MongoDB.
            </p>
          </Reveal>
        </div>

        <div className="flex flex-wrap items-center gap-2">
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
            label: "Locations Reached",
            value: data.topLocations.length,
            sub: data.topLocations[0]
              ? `Top: ${data.topLocations[0].city}, ${data.topLocations[0].country}`
              : "Awaiting visitors",
            Icon: Globe2,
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

      {/* Dark Espresso Hero Daily Traffic Graph */}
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
            <p className="text-[14px] opacity-75 mb-0">
              No location records yet. Open any public page (e.g. Home or Projects) to record a visit.
            </p>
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

      {/* Detailed Client IP & Location Log Table */}
      <div className="bg-[var(--bg-light)] border border-black/10 p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <div className="subtitle mb-0">Live Session Log</div>
            <h3 className="mb-1 text-[22px]">
              Recent Client Visits (IP, Location &amp; Device)
            </h3>
            <p className="text-[13px] mb-0 opacity-75">
              Note: On localhost, IP shows as <code>127.0.0.1</code> (Localhost). Once deployed live
              on Cloudflare, real public IPs, cities, and countries appear automatically.
            </p>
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
                <th className="py-3 px-4 font-semibold">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 px-4 text-center opacity-70">
                    No visitor logs recorded yet. Visit any public page (e.g.{" "}
                    <Link href="/" className="text-[var(--primary-color)] underline">
                      Home
                    </Link>
                    ) and refresh!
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
                        ID: {visit.visitorId}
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
                    <td className="py-3 px-4 max-w-[220px] truncate">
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
                      <div>{visit.referrer}</div>
                      {visit.utmSource && (
                        <div className="text-[11px] text-[var(--primary-color)]">
                          utm: {visit.utmSource}
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
