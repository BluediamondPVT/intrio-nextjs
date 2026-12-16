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
import { VisitorEventModel, type VisitorEventType } from "@/models/VisitorEvent";
import { VisitorProfileModel } from "@/models/VisitorProfile";

const VISITOR_COOKIE = "intrio_vid";

interface IncomingEvent {
  type?: VisitorEventType;
  path?: string;
  label?: string;
  target?: string;
  elementType?: string;
  depth?: number;
  durationSec?: number;
  timestamp?: number;
}

const VALID_TYPES = new Set<VisitorEventType>([
  "session_start",
  "page_view",
  "page_leave",
  "click",
  "scroll",
  "form_start",
  "form_submit",
]);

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
      return NextResponse.json({ ok: true, ignored: "bot" });
    }

    const rawText = await request.text();
    if (!rawText) {
      return NextResponse.json({ ok: true, ignored: "empty" });
    }

    const body = JSON.parse(rawText) as {
      sessionId?: string;
      isNewSession?: boolean;
      clientInfo?: {
        referrer?: string;
        screen?: string;
        language?: string;
        timezone?: string;
        utmSource?: string;
        utmMedium?: string;
        utmCampaign?: string;
      };
      events?: IncomingEvent[];
    };

    const incomingEvents = Array.isArray(body.events)
      ? body.events
          .filter(
            (ev): ev is IncomingEvent & { type: VisitorEventType } =>
              Boolean(ev && ev.type && VALID_TYPES.has(ev.type)) &&
              !String(ev.path || "").startsWith("/admin") &&
              !String(ev.path || "").startsWith("/login")
          )
          .slice(0, 50)
      : [];

    if (incomingEvents.length === 0) {
      return NextResponse.json({ ok: true, count: 0 });
    }

    const cookieHeader = request.headers.get("cookie") || "";
    const vidMatch = cookieHeader.match(/(?:^|;\s*)intrio_vid=([^;]+)/);
    const existingVid = vidMatch?.[1] ? decodeURIComponent(vidMatch[1]) : null;
    const visitorId = existingVid || randomUUID();
    const sessionId = (body.sessionId || randomUUID()).slice(0, 64);

    const ip = extractClientIp(request.headers);
    const clientInfo = body.clientInfo ?? {};
    let geo = extractGeoFromHeaders(request.headers, ip, clientInfo.timezone);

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

    const referrerHost = normalizeReferrer(clientInfo.referrer);
    const now = new Date();

    const pageViews = incomingEvents.filter((e) => e.type === "page_view");
    const addedDuration = incomingEvents.reduce(
      (sum, e) =>
        sum +
        (e.type === "page_leave" && typeof e.durationSec === "number"
          ? Math.max(0, Math.min(3600, Math.round(e.durationSec)))
          : 0),
      0
    );

    const firstPath = String(incomingEvents[0]?.path || "/").slice(0, 300);
    const lastPath = String(
      incomingEvents[incomingEvents.length - 1]?.path || "/"
    ).slice(0, 300);

    await connectDB();

    await VisitorProfileModel.findOneAndUpdate(
      { visitorId },
      {
        $set: {
          lastSeenAt: now,
          ip,
          country: geo.country,
          region: geo.region,
          city: geo.city,
          timezone: geo.timezone,
          deviceType: parsedUa.deviceType,
          browser: parsedUa.browser,
          os: parsedUa.os,
          screen: (clientInfo.screen || "").slice(0, 32),
          language: (clientInfo.language || "").slice(0, 32),
          lastReferrer: referrerHost,
          lastPath,
          ...(clientInfo.utmSource
            ? { utmSource: clientInfo.utmSource.slice(0, 80) }
            : {}),
          ...(clientInfo.utmCampaign
            ? { utmCampaign: clientInfo.utmCampaign.slice(0, 120) }
            : {}),
        },
        $inc: {
          visitCount: body.isNewSession ? 1 : 0,
          totalPageViews: pageViews.length,
          totalEvents: incomingEvents.length,
          totalDurationSec: addedDuration,
        },
        $setOnInsert: {
          visitorId,
          firstSeenAt: now,
          firstReferrer: referrerHost,
          landingPath: firstPath,
        },
      },
      { upsert: true, new: true }
    );

    const eventDocs = incomingEvents.map((ev, idx) => {
      const ts =
        typeof ev.timestamp === "number" &&
        ev.timestamp > 0 &&
        Math.abs(Date.now() - ev.timestamp) < 1000 * 60 * 60 * 24
          ? new Date(ev.timestamp)
          : new Date(now.getTime() + idx);
      return {
        visitorId,
        sessionId,
        type: ev.type,
        path: String(ev.path || "/").slice(0, 300),
        label: String(ev.label || "").slice(0, 180),
        target: String(ev.target || "").slice(0, 300),
        elementType: String(ev.elementType || "").slice(0, 40),
        depth:
          typeof ev.depth === "number"
            ? Math.max(0, Math.min(100, Math.round(ev.depth)))
            : 0,
        durationSec:
          typeof ev.durationSec === "number"
            ? Math.max(0, Math.min(3600, Math.round(ev.durationSec)))
            : 0,
        referrer: referrerHost,
        createdAt: ts,
      };
    });

    await VisitorEventModel.insertMany(eventDocs, { ordered: false });

    // Also feed daily summary charts via PageVisitModel on page_view events
    if (pageViews.length > 0) {
      const dateKey = now.toISOString().slice(0, 10);
      const pageVisitDocs = pageViews.map((pv) => ({
        visitorId,
        path: String(pv.path || "/").slice(0, 300),
        referrer: referrerHost,
        utmSource: (clientInfo.utmSource || "").slice(0, 80),
        utmMedium: (clientInfo.utmMedium || "").slice(0, 80),
        utmCampaign: (clientInfo.utmCampaign || "").slice(0, 120),
        ip,
        country: geo.country,
        region: geo.region,
        city: geo.city,
        timezone: geo.timezone,
        deviceType: parsedUa.deviceType,
        browser: parsedUa.browser,
        os: parsedUa.os,
        userAgent: ua.slice(0, 300),
        screen: (clientInfo.screen || "").slice(0, 32),
        language: (clientInfo.language || "").slice(0, 32),
        dateKey,
      }));
      await PageVisitModel.insertMany(pageVisitDocs, { ordered: false });
    }

    const response = NextResponse.json({ ok: true, count: eventDocs.length });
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
    console.error("[POST /api/analytics/events]", err);
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
