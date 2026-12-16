export interface LeadEmailContext {
  leadId: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  source?: "contact" | "calculator" | "brochure";
  quoteSummary?: string;
  journey?: {
    visitCount: number;
    totalPageViews: number;
    totalDurationSec: number;
    city: string;
    country: string;
    deviceType: string;
    browser: string;
    lastPath: string;
    recentPaths: string[];
  } | null;
}

export interface EmailSendResult {
  status: "sent" | "skipped" | "failed";
  detail: string;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDuration(sec: number): string {
  if (!sec || sec <= 0) return "0s";
  if (sec < 60) return `${sec}s`;
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return rem > 0 ? `${mins}m ${rem}s` : `${mins}m`;
}

function buildWhatsAppUrl(phone: string, name: string): string {
  const digits = phone.replace(/\D/g, "").replace(/^0+/, "");
  const normalized = digits.length <= 10 && digits ? `91${digits}` : digits;
  const firstName = name.trim().split(/\s+/)[0] || "there";
  const text = `Hi ${firstName}, thank you for contacting Eagle Interior Wala (Eagle 3D Flooring)! We received your inquiry and would love to discuss your space.`;
  return normalized
    ? `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`
    : "#";
}

function buildAdminAlertHtml(ctx: LeadEmailContext, siteUrl: string): string {
  const safeName = escapeHtml(ctx.name);
  const safeEmail = escapeHtml(ctx.email);
  const safePhone = escapeHtml(ctx.phone);
  const safeMsg = escapeHtml(ctx.message).replace(/\n/g, "<br/>");
  const isCalculator = ctx.source === "calculator";
  const isBrochure = ctx.source === "brochure";
  const safeQuote = ctx.quoteSummary
    ? escapeHtml(ctx.quoteSummary).replace(/\n/g, "<br/>")
    : "";
  const waUrl = buildWhatsAppUrl(ctx.phone, ctx.name);
  const telUrl = `tel:${ctx.phone.replace(/[^\d+]/g, "")}`;

  const journeyBlock = ctx.journey
    ? `
      <div style="margin-top:20px;padding:16px;background:#F7F5F3;border:1px solid #E2DDD6;">
        <div style="font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:#805231;font-weight:700;margin-bottom:8px;">
          Visitor Journey Intelligence
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:13px;color:#341F16;">
          <tr>
            <td style="padding:4px 0;"><strong>Visits:</strong> ${ctx.journey.visitCount}</td>
            <td style="padding:4px 0;"><strong>Pages Viewed:</strong> ${ctx.journey.totalPageViews}</td>
          </tr>
          <tr>
            <td style="padding:4px 0;"><strong>Time on Site:</strong> ${formatDuration(ctx.journey.totalDurationSec)}</td>
            <td style="padding:4px 0;"><strong>Location:</strong> ${escapeHtml(ctx.journey.city)}, ${escapeHtml(ctx.journey.country)}</td>
          </tr>
          <tr>
            <td style="padding:4px 0;"><strong>Device:</strong> ${escapeHtml(ctx.journey.deviceType)} · ${escapeHtml(ctx.journey.browser)}</td>
            <td style="padding:4px 0;"><strong>Last Page:</strong> ${escapeHtml(ctx.journey.lastPath)}</td>
          </tr>
        </table>
        ${
          ctx.journey.recentPaths.length > 0
            ? `<div style="margin-top:8px;font-size:12px;color:#524036;"><strong>Pages Visited:</strong> ${ctx.journey.recentPaths
                .map((p) => escapeHtml(p))
                .join(" &rarr; ")}</div>`
            : ""
        }
      </div>
    `
    : "";

  return `
    <div style="background:#F0EBE5;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;color:#341F16;">
      <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #DFD8CE;">
        <div style="background:#34241C;padding:24px 28px;color:#FFFFFF;">
          <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C98F65;font-weight:700;">
            ${
              isCalculator
                ? "Eagle Interior Wala · Quote Calculator Lead"
                : isBrochure
                ? "Eagle Interior Wala · Lookbook Download Lead"
                : "Eagle Interior Wala · New Lead Alert"
            }
          </div>
          <h1 style="margin:6px 0 0;font-size:22px;font-weight:500;text-transform:uppercase;letter-spacing:0.5px;">
            ${
              isCalculator
                ? "Instant Interior Estimate Request"
                : isBrochure
                ? "2026 Studio Lookbook Download"
                : "New Consultation Inquiry"
            }
          </h1>
        </div>

        <div style="padding:28px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr>
              <td style="padding:8px 0;border-bottom:1px solid #EEE9E2;color:#7A6A60;width:110px;">Name</td>
              <td style="padding:8px 0;border-bottom:1px solid #EEE9E2;font-weight:700;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;border-bottom:1px solid #EEE9E2;color:#7A6A60;">Email</td>
              <td style="padding:8px 0;border-bottom:1px solid #EEE9E2;">${safeEmail}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;border-bottom:1px solid #EEE9E2;color:#7A6A60;">Phone</td>
              <td style="padding:8px 0;border-bottom:1px solid #EEE9E2;font-weight:700;">${safePhone}</td>
            </tr>
          </table>

          <div style="margin-top:18px;padding:16px;background:#F7F5F3;border-left:3px solid #805231;font-size:14px;line-height:1.6;">
            <div style="font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#805231;font-weight:700;margin-bottom:6px;">
              ${isCalculator ? "Estimated Project Scope & Client Note" : "Client Message"}
            </div>
            ${safeQuote && safeQuote !== safeMsg ? `<div style="margin-bottom:8px;font-weight:600;color:#341F16;">${safeQuote}</div>` : ""}
            ${safeMsg}
          </div>

          ${journeyBlock}

          <div style="margin-top:24px;">
            <a href="${waUrl}" style="display:inline-block;padding:11px 18px;background:#15803d;color:#FFFFFF;text-decoration:none;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-right:8px;margin-bottom:8px;">
              Reply on WhatsApp
            </a>
            <a href="${telUrl}" style="display:inline-block;padding:11px 18px;background:#34241C;color:#FFFFFF;text-decoration:none;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-right:8px;margin-bottom:8px;">
              Call Client
            </a>
            <a href="${siteUrl}/admin" style="display:inline-block;padding:11px 18px;background:#805231;color:#FFFFFF;text-decoration:none;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;">
              Open Admin Panel
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
}

function buildClientConfirmationHtml(
  ctx: LeadEmailContext,
  siteUrl: string
): string {
  const safeName = escapeHtml(ctx.name);
  const safeMsg = escapeHtml(ctx.message).replace(/\n/g, "<br/>");

  return `
    <div style="background:#F0EBE5;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;color:#341F16;">
      <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #DFD8CE;">
        <div style="background:#34241C;padding:28px;color:#FFFFFF;">
          <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C98F65;font-weight:700;">
            Eagle Interior Wala — By Eagle 3D Flooring
          </div>
          <h1 style="margin:8px 0 0;font-size:24px;font-weight:400;text-transform:uppercase;">
            Thank You For Reaching Out
          </h1>
        </div>

        <div style="padding:28px;font-size:15px;line-height:1.7;">
          <p style="margin-top:0;">Hi <strong>${safeName}</strong>,</p>
          <p>
            We have received your interior design inquiry. Our senior design team is reviewing your
            details and will contact you shortly to schedule your consultation.
          </p>

          <div style="margin:20px 0;padding:16px;background:#F7F5F3;border-left:3px solid #805231;font-size:14px;">
            <div style="font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#805231;font-weight:700;margin-bottom:6px;">
              Your Submitted Note
            </div>
            ${safeMsg}
          </div>

          <p style="margin-bottom:20px;">
            In the meantime, feel free to explore our latest residential and commercial case studies:
          </p>

          <a href="${siteUrl}/projects" style="display:inline-block;padding:12px 24px;background:#805231;color:#FFFFFF;text-decoration:none;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1px;">
            Explore Our Projects &rarr;
          </a>

          <div style="margin-top:28px;padding-top:18px;border-top:1px solid #EEE9E2;font-size:13px;color:#7A6A60;">
            <div><strong>Eagle Interior Wala · Eagle 3D Flooring</strong></div>
            <div>Chamunda Complex, Narpoli, Bhiwandi, Maharashtra 421305 · +91 81800 11030</div>
            <div>Monday – Sunday, 09:30 – 21:30</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

async function sendViaResend(payload: {
  apiKey: string;
  from: string;
  to: string[];
  replyTo?: string;
  subject: string;
  html: string;
}): Promise<{ ok: boolean; error?: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${payload.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: payload.from,
        to: payload.to,
        reply_to: payload.replyTo,
        subject: payload.subject,
        html: payload.html,
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) {
      const errText = await res.text().catch(() => "Resend error");
      return { ok: false, error: errText.slice(0, 200) };
    }
    return { ok: true };
  } catch (err) {
    clearTimeout(timer);
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Email request failed",
    };
  }
}

export async function dispatchLeadEmails(
  ctx: LeadEmailContext
): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return {
      status: "skipped",
      detail: "Set RESEND_API_KEY in .env.local to enable instant email alerts.",
    };
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Intrio Studio <onboarding@resend.dev>";
  const adminEmail =
    process.env.ADMIN_ALERT_EMAIL?.trim() ||
    process.env.ADMIN_SEED_EMAIL?.trim() ||
    "admin@intrio.com";
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/$/, "");

  const [adminResult, clientResult] = await Promise.all([
    sendViaResend({
      apiKey,
      from: fromEmail,
      to: [adminEmail],
      replyTo: ctx.email,
      subject: ctx.source === "calculator"
        ? `New Quote Calculator Lead: ${ctx.name} (${ctx.phone})`
        : ctx.source === "brochure"
        ? `Studio Lookbook Downloaded: ${ctx.name} (${ctx.phone})`
        : `New Eagle Interior Wala Lead: ${ctx.name} (${ctx.phone})`,
      html: buildAdminAlertHtml(ctx, siteUrl),
    }),
    sendViaResend({
      apiKey,
      from: fromEmail,
      to: [ctx.email],
      replyTo: adminEmail,
      subject: "We received your inquiry — Eagle Interior Wala",
      html: buildClientConfirmationHtml(ctx, siteUrl),
    }),
  ]);

  if (!adminResult.ok) {
    return {
      status: "failed",
      detail: adminResult.error || "Admin email alert failed",
    };
  }

  if (!clientResult.ok) {
    return {
      status: "sent",
      detail: `Admin alerted (${adminEmail}); client auto-reply skipped/failed (${clientResult.error}).`,
    };
  }

  return {
    status: "sent",
    detail: `Admin alerted (${adminEmail}) + client confirmation sent to ${ctx.email}.`,
  };
}
