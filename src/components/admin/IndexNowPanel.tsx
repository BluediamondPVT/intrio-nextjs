"use client";

import { CheckCircle2, Globe2, Radio, Send } from "lucide-react";
import { useEffect, useState } from "react";

interface IndexNowInfo {
  siteUrl: string;
  host: string;
  keyLocation: string;
  isLocalhost: boolean;
  totalUrls: number;
}

interface IndexNowSubmitResponse {
  status?: "submitted" | "skipped" | "failed";
  detail?: string;
  submittedUrls?: string[];
  error?: string;
}

export function IndexNowPanel() {
  const [info, setInfo] = useState<IndexNowInfo | null>(null);
  const [pinging, setPinging] = useState(false);
  const [result, setResult] = useState<IndexNowSubmitResponse | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch("/api/seo/indexnow");
        const data = (await res.json()) as IndexNowInfo;
        if (active && res.ok) {
          setInfo(data);
        }
      } catch {
        // ignore passive fetch failure
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, []);

  const handleBulkPing = async () => {
    setPinging(true);
    setResult(null);
    try {
      const res = await fetch("/api/seo/indexnow", { method: "POST" });
      const data = (await res.json()) as IndexNowSubmitResponse;
      setResult(data);
    } catch {
      setResult({
        status: "failed",
        detail: "Network error while contacting IndexNow.",
      });
    } finally {
      setPinging(false);
    }
  };

  return (
    <div className="bg-[var(--bg-light)] border border-black/10 p-6 sm:p-8 mt-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[1.6px] font-semibold text-[var(--primary-color)] mb-1">
            <Radio className="h-4 w-4" />
            <span>Instant Search Indexing · IndexNow</span>
          </div>
          <h3 className="text-[22px] mb-1">
            Auto-Ping Search Engines on Publish
          </h3>
          <p className="text-[13px] opacity-75 mb-0">
            Every published Blog, Project, and Service automatically notifies Bing, ChatGPT Search, and Yandex via IndexNow.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void handleBulkPing()}
          disabled={pinging}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--primary-color)] hover:bg-[var(--bg-dark-1)] text-white text-[12px] uppercase tracking-wider font-semibold border-0 cursor-pointer transition-colors shrink-0 self-start md:self-center disabled:opacity-60"
        >
          <Send className="h-3.5 w-3.5" />
          <span>
            {pinging
              ? "Pinging Search Engines..."
              : `Ping All ${info?.totalUrls ?? ""} URLs Now`}
          </span>
        </button>
      </div>

      {info && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[12.5px] bg-white border border-black/10 p-4 mb-4">
          <div>
            <span className="block text-[10px] uppercase tracking-wider opacity-60">
              Configured Site URL
            </span>
            <span className="font-medium break-all inline-flex items-center gap-1.5 mt-0.5">
              <Globe2 className="h-3.5 w-3.5 text-[var(--primary-color)] shrink-0" />
              {info.siteUrl}
            </span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-wider opacity-60">
              Key Verification File
            </span>
            <span className="font-mono text-[11.5px] break-all mt-0.5 block">
              {info.keyLocation}
            </span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-wider opacity-60">
              Auto-Ping Status
            </span>
            <span
              className={`mt-0.5 inline-block px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                info.isLocalhost
                  ? "bg-amber-950/10 text-amber-900"
                  : "bg-emerald-950/10 text-emerald-800"
              }`}
            >
              {info.isLocalhost
                ? "Standby (Localhost)"
                : "Active Live Production"}
            </span>
          </div>
        </div>
      )}

      {result && (
        <div
          className={`px-4 py-3 text-[13px] flex items-center gap-2.5 border-l-4 ${
            result.status === "submitted"
              ? "bg-[var(--bg-dark-1)] text-white border-[var(--primary-color)]"
              : result.status === "skipped"
              ? "bg-amber-950/5 text-amber-950 border-amber-600"
              : "bg-red-950/5 text-red-900 border-red-700"
          }`}
        >
          <CheckCircle2 className="h-4 w-4 text-[var(--primary-color)] shrink-0" />
          <span>{result.detail || result.error}</span>
        </div>
      )}
    </div>
  );
}
