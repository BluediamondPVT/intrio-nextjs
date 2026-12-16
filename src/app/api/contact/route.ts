import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { dispatchLeadEmails, type LeadEmailContext } from "@/lib/mailer";
import { LeadModel } from "@/models/Lead";
import { VisitorEventModel } from "@/models/VisitorEvent";
import { VisitorProfileModel } from "@/models/VisitorProfile";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      phone?: string;
      message?: string;
      source?: "contact" | "calculator" | "brochure";
      quoteSummary?: string;
      path?: string;
    };

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim().toLowerCase() ?? "";
    const phone = body.phone?.trim() ?? "";
    const source: "contact" | "calculator" | "brochure" =
      body.source === "calculator"
        ? "calculator"
        : body.source === "brochure"
        ? "brochure"
        : "contact";
    const quoteSummary = (body.quoteSummary ?? "").trim();
    const rawMessage = body.message?.trim() ?? "";
    const message =
      rawMessage ||
      (source === "calculator" && quoteSummary
        ? quoteSummary
        : source === "brochure"
        ? "Requested the 2026 Intrio Studio E-Brochure & Lookbook."
        : "");
    const eventPath =
      body.path?.trim() ||
      (source === "calculator"
        ? "/cost-calculator"
        : source === "brochure"
        ? "/brochure"
        : "/contact");

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const cookieHeader = request.headers.get("cookie") || "";
    const vidMatch = cookieHeader.match(/(?:^|;\s*)intrio_vid=([^;]+)/);
    const visitorId = vidMatch?.[1] ? decodeURIComponent(vidMatch[1]) : "";

    await connectDB();

    let journey: LeadEmailContext["journey"] = null;

    if (visitorId) {
      const [profileDoc, pageEvents] = await Promise.all([
        VisitorProfileModel.findOneAndUpdate(
          { visitorId },
          {
            $set: {
              isLead: true,
              leadName: name,
              leadEmail: email,
              leadPhone: phone,
              lastSeenAt: new Date(),
            },
            $inc: { totalEvents: 1 },
          },
          { new: true }
        ).lean() as Promise<{
          visitCount?: number;
          totalPageViews?: number;
          totalDurationSec?: number;
          city?: string;
          country?: string;
          deviceType?: string;
          browser?: string;
          lastPath?: string;
        } | null>,
        VisitorEventModel.find({ visitorId, type: "page_view" })
          .sort({ createdAt: 1 })
          .limit(8)
          .lean() as Promise<Array<{ path: string }>>,
      ]);

      await VisitorEventModel.create({
        visitorId,
        sessionId: "lead-conversion",
        type: "form_submit",
        path: eventPath,
        label:
          source === "calculator"
            ? `Requested Interior Cost Quote (${name})`
            : source === "brochure"
            ? `Downloaded Studio Lookbook (${name})`
            : `Submitted Consultation Form (${name})`,
        target: email,
        elementType: "form",
      });

      if (profileDoc) {
        journey = {
          visitCount: profileDoc.visitCount ?? 1,
          totalPageViews: profileDoc.totalPageViews ?? 1,
          totalDurationSec: profileDoc.totalDurationSec ?? 0,
          city: profileDoc.city || "Unknown",
          country: profileDoc.country || "Unknown",
          deviceType: profileDoc.deviceType || "Desktop",
          browser: profileDoc.browser || "Other",
          lastPath: profileDoc.lastPath || eventPath,
          recentPaths: pageEvents.map((e) => e.path),
        };
      }
    }

    const createdLead = await LeadModel.create({
      visitorId,
      name,
      email,
      phone,
      message,
      source,
      quoteSummary,
    });

    const emailResult = await dispatchLeadEmails({
      leadId: String(createdLead._id),
      name,
      email,
      phone,
      message,
      source,
      quoteSummary,
      journey,
    });

    await LeadModel.findByIdAndUpdate(createdLead._id, {
      $set: {
        emailAlertStatus: emailResult.status,
        emailAlertDetail: emailResult.detail,
      },
    });

    return NextResponse.json(
      {
        ok: true,
        emailStatus: emailResult.status,
        message: "Thank you! Our design team will contact you shortly.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/contact]", err);
    return NextResponse.json(
      { error: "Unable to submit your message right now. Please try again." },
      { status: 500 }
    );
  }
}
