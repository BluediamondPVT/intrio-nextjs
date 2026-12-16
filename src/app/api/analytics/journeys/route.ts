import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { LeadModel } from "@/models/Lead";
import { VisitorEventModel } from "@/models/VisitorEvent";
import { VisitorProfileModel } from "@/models/VisitorProfile";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const visitorId = searchParams.get("visitorId")?.trim();
    const filter = searchParams.get("filter") || "all";

    await connectDB();

    if (visitorId) {
      const [profile, events, leads] = await Promise.all([
        VisitorProfileModel.findOne({ visitorId }).lean(),
        VisitorEventModel.find({ visitorId })
          .sort({ createdAt: -1 })
          .limit(250)
          .lean(),
        LeadModel.find({ visitorId }).sort({ createdAt: -1 }).lean(),
      ]);

      return NextResponse.json({
        profile: profile
          ? {
              ...profile,
              id: String((profile as { _id: unknown })._id),
            }
          : null,
        events: (
          events as Array<{
            _id: unknown;
            visitorId: string;
            sessionId: string;
            type: string;
            path: string;
            label: string;
            target: string;
            elementType: string;
            depth: number;
            durationSec: number;
            referrer: string;
            createdAt: Date;
          }>
        ).map((e) => ({
          id: String(e._id),
          sessionId: e.sessionId,
          type: e.type,
          path: e.path,
          label: e.label,
          target: e.target,
          elementType: e.elementType,
          depth: e.depth,
          durationSec: e.durationSec,
          referrer: e.referrer,
          createdAt: new Date(e.createdAt).toISOString(),
        })),
        leads: (
          leads as Array<{
            _id: unknown;
            name: string;
            email: string;
            phone: string;
            message: string;
            status: string;
            replies?: Array<{ channel: string; text: string; sentAt: Date }>;
            createdAt: Date;
          }>
        ).map((l) => ({
          id: String(l._id),
          name: l.name,
          email: l.email,
          phone: l.phone,
          message: l.message,
          status: l.status,
          replies: (l.replies ?? []).map((r) => ({
            channel: r.channel,
            text: r.text,
            sentAt: new Date(r.sentAt).toISOString(),
          })),
          createdAt: new Date(l.createdAt).toISOString(),
        })),
      });
    }

    const query: Record<string, unknown> = {};
    if (filter === "leads") query.isLead = true;
    if (filter === "returning") query.visitCount = { $gte: 2 };

    const profiles = (await VisitorProfileModel.find(query)
      .sort({ lastSeenAt: -1 })
      .limit(80)
      .lean()) as Array<{
      _id: unknown;
      visitorId: string;
      visitCount: number;
      totalPageViews: number;
      totalEvents: number;
      totalDurationSec: number;
      firstSeenAt: Date;
      lastSeenAt: Date;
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
    }>;

    return NextResponse.json({
      profiles: profiles.map((p) => ({
        id: String(p._id),
        visitorId: p.visitorId,
        visitCount: p.visitCount ?? 1,
        totalPageViews: p.totalPageViews ?? 0,
        totalEvents: p.totalEvents ?? 0,
        totalDurationSec: p.totalDurationSec ?? 0,
        firstSeenAt: new Date(p.firstSeenAt).toISOString(),
        lastSeenAt: new Date(p.lastSeenAt).toISOString(),
        ip: p.ip,
        country: p.country,
        region: p.region,
        city: p.city,
        timezone: p.timezone,
        deviceType: p.deviceType,
        browser: p.browser,
        os: p.os,
        screen: p.screen,
        language: p.language,
        firstReferrer: p.firstReferrer,
        lastReferrer: p.lastReferrer,
        utmSource: p.utmSource,
        landingPath: p.landingPath,
        lastPath: p.lastPath,
        isLead: Boolean(p.isLead),
        leadName: p.leadName || "",
        leadEmail: p.leadEmail || "",
        leadPhone: p.leadPhone || "",
      })),
    });
  } catch (err) {
    console.error("[GET /api/analytics/journeys]", err);
    return NextResponse.json(
      { error: "Failed to load client journeys." },
      { status: 500 }
    );
  }
}
