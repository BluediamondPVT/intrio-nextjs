export const DEFAULT_INDEXNOW_KEY = "intrio-indexnow-2026";

export interface IndexNowResult {
  status: "submitted" | "skipped" | "failed";
  detail: string;
  httpStatus?: number;
  keyLocation: string;
  submittedUrls: string[];
}

export function getIndexNowConfig() {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  )
    .trim()
    .replace(/\/$/, "");

  const customKey = (process.env.INDEXNOW_KEY || "").trim();
  const key = customKey || DEFAULT_INDEXNOW_KEY;

  const customKeyLocation = (process.env.INDEXNOW_KEY_LOCATION || "").trim();
  const keyLocation = customKeyLocation
    ? customKeyLocation
    : customKey
    ? `${siteUrl}/indexnow-key.txt`
    : `${siteUrl}/${DEFAULT_INDEXNOW_KEY}.txt`;

  let host = "localhost";
  let isLocalhost = true;
  try {
    const parsed = new URL(siteUrl);
    host = parsed.host;
    isLocalhost =
      parsed.hostname === "localhost" ||
      parsed.hostname === "127.0.0.1" ||
      parsed.hostname === "0.0.0.0" ||
      parsed.hostname.endsWith(".local");
  } catch {
    host = "localhost";
    isLocalhost = true;
  }

  return {
    siteUrl,
    host,
    key,
    keyLocation,
    isLocalhost,
  };
}

export async function submitUrlsToIndexNow(
  pathsOrUrls: string[]
): Promise<IndexNowResult> {
  const config = getIndexNowConfig();

  const urlSet = new Set<string>();
  for (const raw of pathsOrUrls) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    if (/^https?:\/\//i.test(trimmed)) {
      urlSet.add(trimmed);
    } else {
      const normalizedPath = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
      urlSet.add(`${config.siteUrl}${normalizedPath}`);
    }
  }

  const submittedUrls = Array.from(urlSet).slice(0, 10000);
  if (submittedUrls.length === 0) {
    return {
      status: "skipped",
      detail: "No indexable URLs provided.",
      keyLocation: config.keyLocation,
      submittedUrls: [],
    };
  }

  if (config.isLocalhost) {
    return {
      status: "skipped",
      detail:
        "Localhost detected: IndexNow pings auto-activate once NEXT_PUBLIC_SITE_URL points to your live domain.",
      keyLocation: config.keyLocation,
      submittedUrls,
    };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify({
        host: config.host,
        key: config.key,
        keyLocation: config.keyLocation,
        urlList: submittedUrls,
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (res.ok || res.status === 202) {
      return {
        status: "submitted",
        httpStatus: res.status,
        detail: `Pinged IndexNow (${submittedUrls.length} URL${submittedUrls.length === 1 ? "" : "s"} accepted, HTTP ${res.status}).`,
        keyLocation: config.keyLocation,
        submittedUrls,
      };
    }

    const bodyText = await res.text().catch(() => "");
    return {
      status: "failed",
      httpStatus: res.status,
      detail: `IndexNow returned HTTP ${res.status}${bodyText ? `: ${bodyText.slice(0, 140)}` : ""}`,
      keyLocation: config.keyLocation,
      submittedUrls,
    };
  } catch (err) {
    clearTimeout(timer);
    return {
      status: "failed",
      detail: err instanceof Error ? err.message : "IndexNow request failed",
      keyLocation: config.keyLocation,
      submittedUrls,
    };
  }
}
