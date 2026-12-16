import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { LeadModel } from "@/models/Lead";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const docs = (await LeadModel.find({})
      .sort({ createdAt: -1 })
      .limit(100)
      .lean()) as Array<{
      _id: unknown;
      visitorId?: string;
      name: string;
      email: string;
      phone: string;
      message: string;
      source?: "contact" | "calculator";
      quoteSummary?: string;
      status: string;
      emailAlertStatus?: "sent" | "skipped" | "failed";
      emailAlertDetail?: string;
      replies?: Array<{ channel: string; text: string; sentAt: Date }>;
      createdAt: Date;
    }>;

    return NextResponse.json({
      leads: docs.map((d) => ({
        id: String(d._id),
        visitorId: d.visitorId || "",
        name: d.name,
        email: d.email,
        phone: d.phone,
        message: d.message,
        source: d.source || "contact",
        quoteSummary: d.quoteSummary || "",
        status: d.status || "new",
        emailAlertStatus: d.emailAlertStatus || "skipped",
        emailAlertDetail: d.emailAlertDetail || "",
        replies: (d.replies ?? []).map((r) => ({
          channel: r.channel,
          text: r.text,
          sentAt: new Date(r.sentAt).toISOString(),
        })),
        createdAt: new Date(d.createdAt).toISOString(),
      })),
    });
  } catch (err) {
    console.error("[GET /api/leads]", err);
    return NextResponse.json(
      { error: "Failed to load contact leads." },
      { status: 500 }
    );
  }
}
