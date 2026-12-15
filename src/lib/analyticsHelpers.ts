export interface ParsedClientInfo {
  deviceType: "Desktop" | "Mobile" | "Tablet";
  browser: string;
  os: string;
  isBot: boolean;
}

export function parseUserAgent(uaRaw: string): ParsedClientInfo {
  const ua = uaRaw || "";
  const lower = ua.toLowerCase();

  const isBot =
    /bot|crawler|spider|slurp|headless|lighthouse|pingdom|uptime/i.test(lower);

  let deviceType: "Desktop" | "Mobile" | "Tablet" = "Desktop";
  if (/ipad|tablet|playbook|silk/i.test(lower)) {
    deviceType = "Tablet";
  } else if (/mobile|iphone|ipod|android.*mobile|windows phone/i.test(lower)) {
    deviceType = "Mobile";
  }

  let browser = "Other";
  if (/edg\//i.test(ua)) browser = "Edge";
  else if (/opr\//i.test(ua) || /opera/i.test(ua)) browser = "Opera";
  else if (/chrome\//i.test(ua) && !/edg\//i.test(ua)) browser = "Chrome";
  else if (/safari\//i.test(ua) && !/chrome\//i.test(ua)) browser = "Safari";
  else if (/firefox\//i.test(ua)) browser = "Firefox";

  let os = "Other";
  if (/windows nt/i.test(ua)) os = "Windows";
  else if (/iphone|ipad|ipod/i.test(ua)) os = "iOS";
  else if (/android/i.test(ua)) os = "Android";
  else if (/mac os x|macintosh/i.test(ua)) os = "macOS";
  else if (/linux/i.test(ua)) os = "Linux";

  return { deviceType, browser, os, isBot };
}

export function extractClientIp(headers: Headers): string {
  const cfIp = headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();

  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  const realIp = headers.get("x-real-ip");
  if (realIp) return realIp.trim();

  return "127.0.0.1";
}

export function isLocalIp(ip: string): boolean {
  return (
    ip === "127.0.0.1" ||
    ip === "::1" ||
    ip === "::ffff:127.0.0.1" ||
    ip.startsWith("192.168.") ||
    ip.startsWith("10.")
  );
}

export function extractGeoFromHeaders(
  headers: Headers,
  ip: string,
  clientTimezone?: string
): { country: string; region: string; city: string; timezone: string } {
  const cfCountry = headers.get("cf-ipcountry");
  const cfCity = headers.get("cf-ipcity");
  const cfRegion = headers.get("cf-region");
  const cfTimezone = headers.get("cf-timezone");

  const vercelCountry = headers.get("x-vercel-ip-country");
  const vercelCity = headers.get("x-vercel-ip-city");
  const vercelRegion = headers.get("x-vercel-ip-country-region");
  const vercelTz = headers.get("x-vercel-ip-timezone");

  const rawCountry = cfCountry || vercelCountry || "";
  const rawCity = cfCity || vercelCity || "";
  const rawRegion = cfRegion || vercelRegion || "";
  const rawTz = cfTimezone || vercelTz || clientTimezone || "";

  if (rawCountry || rawCity) {
    return {
      country: rawCountry || "Unknown",
      region: rawRegion,
      city: rawCity ? decodeURIComponent(rawCity) : "Unknown",
      timezone: rawTz,
    };
  }

  if (isLocalIp(ip)) {
    return {
      country: "Local Dev",
      region: "",
      city: "Localhost",
      timezone: rawTz,
    };
  }

  return {
    country: "Unknown",
    region: rawRegion,
    city: "Unknown",
    timezone: rawTz,
  };
}

export function normalizeReferrer(refRaw?: string): string {
  if (!refRaw) return "Direct";
  try {
    const url = new URL(refRaw);
    return url.hostname.replace(/^www\./, "") || "Direct";
  } catch {
    return "Direct";
  }
}
