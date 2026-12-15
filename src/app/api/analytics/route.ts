import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { PageVisitModel } from "@/models/PageVisit";

function buildDateWindow(days: number): string[] {
  const keys: string[] = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - i);
    keys.push(d.toISOString().slice(0, 10));
  }
  return keys;
}

export async function GET(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {

    const { searchParams } = new URL(request.url);
    const daysParam = Number(searchParams.get("days") || "14");
    const days = daysParam === 7 || daysParam === 30 ? daysParam : 14;

    const dateKeys = buildDateWindow(days);
    const startKey = dateKeys[0];
    const todayKey = dateKeys[dateKeys.length - 1];

    await connectDB();

    const [
      dailyAgg,
      topPagesAgg,
      topLocationsAgg,
      devicesAgg,
      browsersAgg,
      osAgg,
      referrersAgg,
      recentDocs,
      distinctVisitorsAll,
      distinctVisitorsToday,
      totalViewsRange,
      todayViewsCount,
    ] = await Promise.all([
      PageVisitModel.aggregate([
        { $match: { dateKey: { $gte: startKey } } },
        {
          $group: {
            _id: "$dateKey",
            views: { $sum: 1 },
            visitors: { $addToSet: "$visitorId" },
          },
        },
        {
          $project: {
            _id: 1,
            views: 1,
            uniqueVisitors: { $size: "$visitors" },
          },
        },
      ]),
      PageVisitModel.aggregate([
        { $match: { dateKey: { $gte: startKey } } },
        { $group: { _id: "$path", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 8 },
      ]),
      PageVisitModel.aggregate([
        { $match: { dateKey: { $gte: startKey } } },
        {
          $group: {
            _id: { city: "$city", country: "$country" },
            count: { $sum: 1 },
            visitors: { $addToSet: "$visitorId" },
          },
        },
        {
          $project: {
            _id: 1,
            count: 1,
            uniqueVisitors: { $size: "$visitors" },
          },
        },
        { $sort: { count: -1 } },
        { $limit: 8 },
      ]),
      PageVisitModel.aggregate([
        { $match: { dateKey: { $gte: startKey } } },
        { $group: { _id: "$deviceType", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      PageVisitModel.aggregate([
        { $match: { dateKey: { $gte: startKey } } },
        { $group: { _id: "$browser", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      PageVisitModel.aggregate([
        { $match: { dateKey: { $gte: startKey } } },
        { $group: { _id: "$os", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      PageVisitModel.aggregate([
        { $match: { dateKey: { $gte: startKey } } },
        { $group: { _id: "$referrer", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 6 },
      ]),
      PageVisitModel.find({})
        .sort({ createdAt: -1 })
        .limit(60)
        .lean(),
      PageVisitModel.distinct("visitorId", { dateKey: { $gte: startKey } }),
      PageVisitModel.distinct("visitorId", { dateKey: todayKey }),
      PageVisitModel.countDocuments({ dateKey: { $gte: startKey } }),
      PageVisitModel.countDocuments({ dateKey: todayKey }),
    ]);

    const dailyMap = new Map<string, { views: number; uniqueVisitors: number }>();
    for (const row of dailyAgg as Array<{
      _id: string;
      views: number;
      uniqueVisitors: number;
    }>) {
      dailyMap.set(row._id, {
        views: row.views,
        uniqueVisitors: row.uniqueVisitors,
      });
    }

    const daily = dateKeys.map((key) => {
      const entry = dailyMap.get(key) ?? { views: 0, uniqueVisitors: 0 };
      const label = new Date(`${key}T00:00:00Z`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        timeZone: "UTC",
      });
      return {
        dateKey: key,
        label,
        views: entry.views,
        uniqueVisitors: entry.uniqueVisitors,
      };
    });

    const devices = (devicesAgg as Array<{ _id: string; count: number }>).map(
      (d) => ({ name: d._id || "Desktop", count: d.count })
    );
    const mobileCount =
      devices.find((d) => d.name === "Mobile")?.count ?? 0;
    const mobileShare =
      totalViewsRange > 0 ? Math.round((mobileCount / totalViewsRange) * 100) : 0;

    const recentVisits = (
      recentDocs as Array<{
        _id: unknown;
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
        createdAt?: Date;
      }>
    ).map((doc) => ({
      id: String(doc._id),
      visitorId: doc.visitorId.slice(0, 8),
      path: doc.path,
      ip: doc.ip,
      country: doc.country || "Unknown",
      region: doc.region || "",
      city: doc.city || "Unknown",
      timezone: doc.timezone || "",
      deviceType: doc.deviceType || "Desktop",
      browser: doc.browser || "Other",
      os: doc.os || "Other",
      screen: doc.screen || "—",
      language: doc.language || "—",
      referrer: doc.referrer || "Direct",
      utmSource: doc.utmSource || "",
      createdAt: doc.createdAt
        ? new Date(doc.createdAt).toISOString()
        : new Date().toISOString(),
    }));

    return NextResponse.json({
      days,
      summary: {
        totalViews: totalViewsRange,
        uniqueVisitors: distinctVisitorsAll.length,
        todayViews: todayViewsCount,
        todayVisitors: distinctVisitorsToday.length,
        mobileShare,
      },
      daily,
      topPages: (topPagesAgg as Array<{ _id: string; count: number }>).map(
        (p) => ({ name: p._id, count: p.count })
      ),
      topLocations: (
        topLocationsAgg as Array<{
          _id: { city?: string; country?: string };
          count: number;
          uniqueVisitors: number;
        }>
      ).map((loc) => ({
        city: loc._id?.city || "Unknown",
        country: loc._id?.country || "Unknown",
        count: loc.count,
        uniqueVisitors: loc.uniqueVisitors,
      })),
      devices,
      browsers: (browsersAgg as Array<{ _id: string; count: number }>).map(
        (b) => ({ name: b._id || "Other", count: b.count })
      ),
      operatingSystems: (osAgg as Array<{ _id: string; count: number }>).map(
        (o) => ({ name: o._id || "Other", count: o.count })
      ),
      referrers: (referrersAgg as Array<{ _id: string; count: number }>).map(
        (r) => ({ name: r._id || "Direct", count: r.count })
      ),
      recentVisits,
    });
  } catch (err) {
    console.error("[GET /api/analytics]", err);
    return NextResponse.json(
      { error: "Failed to load visitor analytics from MongoDB." },
      { status: 500 }
    );
  }
}
