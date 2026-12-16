import mongoose from "mongoose";
import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { dispatchLeadEmails } from "@/lib/mailer";
import { LeadModel } from "@/models/Lead";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid lead ID." }, { status: 400 });
    }

    const body = (await request.json()) as {
      status?: string;
      resendAlert?: boolean;
      reply?: { channel?: string; text?: string };
    };

    await connectDB();

    if (body.resendAlert) {
      const existing = (await LeadModel.findById(id).lean()) as {
        _id: unknown;
        name: string;
        email: string;
        phone: string;
        message: string;
        source?: "contact" | "calculator";
        quoteSummary?: string;
      } | null;

      if (!existing) {
        return NextResponse.json({ error: "Lead not found." }, { status: 404 });
      }

      const emailResult = await dispatchLeadEmails({
        leadId: String(existing._id),
        name: existing.name,
        email: existing.email,
        phone: existing.phone,
        message: existing.message,
        source: existing.source,
        quoteSummary: existing.quoteSummary,
      });

      await LeadModel.findByIdAndUpdate(id, {
        $set: {
          emailAlertStatus: emailResult.status,
          emailAlertDetail: emailResult.detail,
        },
      });

      return NextResponse.json({
        ok: true,
        emailAlertStatus: emailResult.status,
        emailAlertDetail: emailResult.detail,
      });
    }

    const updateQuery: Record<string, unknown> = {};

    if (body.status !== undefined) {
      if (
        body.status !== "new" &&
        body.status !== "contacted" &&
        body.status !== "archived"
      ) {
        return NextResponse.json(
          { error: "Invalid lead status." },
          { status: 400 }
        );
      }
      updateQuery.$set = { status: body.status };
    }

    if (body.reply) {
      const ch = body.reply.channel;
      if (
        ch !== "whatsapp" &&
        ch !== "email" &&
        ch !== "call" &&
        ch !== "note"
      ) {
        return NextResponse.json(
          { error: "Invalid reply channel." },
          { status: 400 }
        );
      }
      updateQuery.$push = {
        replies: {
          channel: ch,
          text: String(body.reply.text ?? "").slice(0, 1000),
          sentAt: new Date(),
        },
      };
      if (!updateQuery.$set) {
        updateQuery.$set = { status: "contacted" };
      }
    }

    if (Object.keys(updateQuery).length === 0) {
      return NextResponse.json(
        { error: "No update payload provided." },
        { status: 400 }
      );
    }

    const updated = (await LeadModel.findByIdAndUpdate(id, updateQuery, {
      new: true,
    }).lean()) as {
      _id: unknown;
      status: string;
      replies?: Array<{ channel: string; text: string; sentAt: Date }>;
    } | null;

    if (!updated) {
      return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    }

    return NextResponse.json({
      ok: true,
      status: updated.status,
      replies: (updated.replies ?? []).map((r) => ({
        channel: r.channel,
        text: r.text,
        sentAt: new Date(r.sentAt).toISOString(),
      })),
    });
  } catch (err) {
    console.error("[PATCH /api/leads/[id]]", err);
    return NextResponse.json(
      { error: "Failed to update lead." },
      { status: 500 }
    );
  }
}
