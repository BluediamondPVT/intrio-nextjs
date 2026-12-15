import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import {
  extractClientIp,
  extractGeoFromHeaders,
  isLocalIp,
  normalizeReferrer,
  parseUserAgent,
} from "@/lib/analyticsHelpers";
import { connectDB } from "@/lib/db";
import { PageVisitModel } from "@/models/PageVisit";

const VISITOR_COOKIE = "intrio_vid";

async function fallbackGeoLookup(ip: string): Promise<{
  country?: string;
  region?: string;
  city?: string;
  timezone?: string;
} | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(`https://ipapi.co/${encodeURIComponent(ip)}/json/`, {
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = (await res.json()) as {
      country_name?: string;
      region?: string;
      city?: string;
      timezone?: string;
    };
    return {
      country: data.country_name,
      region: data.region,
      city: data.city,
      timezone: data.timezone,
    };
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const ua = request.headers.get("user-agent") || "";
    const parsedUa = parseUserAgent(ua);
    if (parsedUa.isBot) {
      return NextResponse.json({ tracked: false, reason: "bot" });
    }

    const body = (await request.json().catch(() => ({}))) as {
      path?: string;
      referrer?: string;
      screen?: string;
      language?: string;
      timezone?: string;
      utmSource?: string;
      utmMedium?: string;
      utmCampaign?: string;
    };

    const rawPath = (body.path || "/").slice(0, 300);
    if (rawPath.startsWith("/admin") || rawPath.startsWith("/login")) {
      return NextResponse.json({ tracked: false, reason: "studio-route" });
    }

    const cookieHeader = request.headers.get("cookie") || "";
    const vidMatch = cookieHeader.match(/(?:^|;\s*)intrio_vid=([^;]+)/);
    const existingVid = vidMatch?.[1] ? decodeURIComponent(vidMatch[1]) : null;
    const visitorId = existingVid || randomUUID();

    const ip = extractClientIp(request.headers);
    let geo = extractGeoFromHeaders(request.headers, ip, body.timezone);

    if (geo.country === "Unknown" && !isLocalIp(ip)) {
      const lookedUp = await fallbackGeoLookup(ip);
      if (lookedUp) {
        geo = {
          country: lookedUp.country || geo.country,
          region: lookedUp.region || geo.region,
          city: lookedUp.city || geo.city,
          timezone: lookedUp.timezone || geo.timezone,
        };
      }
    }

    const dateKey = new Date().toISOString().slice(0, 10);

    await connectDB();
    await PageVisitModel.create({
      visitorId,
      path: rawPath,
      referrer: normalizeReferrer(body.referrer),
      utmSource: (body.utmSource || "").slice(0, 80),
      utmMedium: (body.utmMedium || "").slice(0, 80),
      utmCampaign: (body.utmCampaign || "").slice(0, 120),
      ip,
      country: geo.country,
      region: geo.region,
      city: geo.city,
      timezone: geo.timezone,
      deviceType: parsedUa.deviceType,
      browser: parsedUa.browser,
      os: parsedUa.os,
      userAgent: ua.slice(0, 300),
      screen: (body.screen || "").slice(0, 32),
      language: (body.language || "").slice(0, 32),
      dateKey,
    });

    const response = NextResponse.json({ tracked: true });
    if (!existingVid) {
      response.cookies.set(VISITOR_COOKIE, visitorId, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
      });
    }
    return response;
  } catch (err) {
    console.error("[POST /api/analytics/track]", err);
    return NextResponse.json({ tracked: false }, { status: 200 });
  }
}
