"use client";

import {
  Check,
  Copy,
  Mail,
  MessageCircle,
  MessageSquarePlus,
  Phone,
  Send,
} from "lucide-react";
import { useState } from "react";

export interface LeadReplyRecord {
  channel: "whatsapp" | "email" | "call" | "note";
  text: string;
  sentAt: string;
}

export interface LeadQuickTarget {
  id?: string;
  name: string;
  email: string;
  phone: string;
  message?: string;
  status?: "new" | "contacted" | "archived";
  replies?: LeadReplyRecord[];
}

function formatWhatsAppDigits(rawPhone: string, defaultCc: string): string {
  const digits = rawPhone.replace(/\D/g, "").replace(/^0+/, "");
  if (!digits) return "";
  if (digits.length <= 10 && defaultCc) {
    return `${defaultCc}${digits}`;
  }
  return digits;
}

function buildTemplates(name: string) {
  const firstName = name.trim().split(/\s+/)[0] || "there";
  return [
    {
      id: "consult",
      label: "Consultation Call",
      text: `Hi ${firstName}, thank you for reaching out to Eagle Interior Wala (Eagle 3D Flooring)! We received your inquiry and would love to schedule a quick consultation or free site measurement across Thane / Bhiwandi. What time works best for you today?`,
    },
    {
      id: "portfolio",
      label: "Ask Area & Share Ideas",
      text: `Hi ${firstName}, thanks for contacting Eagle Interior Wala! Could you share your flat location (e.g. Thane West / Bhiwandi), approximate carpet area, and services needed (flooring, stretch ceiling, kitchen, or full interior) so we can share tailored designs & quotes?`,
    },
    {
      id: "followup",
      label: "Quick Follow-Up",
      text: `Hi ${firstName}, following up on your recent inquiry with Eagle Interior Wala. Let us know if you would like to visit our Chamunda Complex showroom or book a free home catalog visit.`,
    },
  ];
}

export function LeadQuickActions({
  lead,
  variant = "light",
  onReplyLogged,
}: {
  lead: LeadQuickTarget;
  variant?: "light" | "dark";
  onReplyLogged?: (
    leadId: string,
    status: "new" | "contacted" | "archived",
    replies: LeadReplyRecord[]
  ) => void;
}) {
  const templates = buildTemplates(lead.name);
  const [composerOpen, setComposerOpen] = useState(false);
  const [countryCode, setCountryCode] = useState("91");
  const [replyText, setReplyText] = useState(templates[0].text);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [localReplies, setLocalReplies] = useState<LeadReplyRecord[]>(
    lead.replies ?? []
  );

  const waDigits = formatWhatsAppDigits(lead.phone, countryCode);
  const waHref = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(replyText)}`
    : "#";
  const telHref = `tel:${lead.phone.replace(/[^\d+]/g, "")}`;
  const mailHref = `mailto:${lead.email}?subject=${encodeURIComponent(
    "Re: Your Interior Design Inquiry — Eagle Interior Wala"
  )}&body=${encodeURIComponent(replyText)}`;

  const logChannelAction = async (
    channel: "whatsapp" | "email" | "call",
    text: string
  ) => {
    if (!lead.id) return;
    try {
      const res = await fetch(`/api/leads/${lead.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reply: { channel, text },
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          status?: "new" | "contacted" | "archived";
          replies?: LeadReplyRecord[];
        };
        if (data.replies) {
          setLocalReplies(data.replies);
          onReplyLogged?.(
            lead.id,
            data.status ?? "contacted",
            data.replies
          );
        }
      }
    } catch {
      // Non-blocking audit log
    }
  };

  const copyValue = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const isDark = variant === "dark";

  return (
    <div className="space-y-3">
      {/* Direct 1-Click Action Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        {waDigits && (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => void logChannelAction("whatsapp", replyText)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#15803d] hover:bg-[#166534] text-white text-[12px] uppercase tracking-wider font-semibold no-underline transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>
        )}

        {lead.email && (
          <a
            href={mailHref}
            onClick={() => void logChannelAction("email", replyText)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[var(--primary-color)] hover:opacity-90 text-white text-[12px] uppercase tracking-wider font-semibold no-underline transition-opacity"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Email</span>
          </a>
        )}

        {lead.phone && (
          <a
            href={telHref}
            onClick={() =>
              void logChannelAction("call", `Called ${lead.phone}`)
            }
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] uppercase tracking-wider font-semibold no-underline transition-colors ${
              isDark
                ? "bg-white/15 hover:bg-white/25 text-white"
                : "bg-[var(--bg-dark-1)] hover:bg-[var(--primary-color)] text-white"
            }`}
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call Now</span>
          </a>
        )}

        <button
          type="button"
          onClick={() => setComposerOpen((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 px-3 py-2 text-[12px] uppercase tracking-wider font-semibold cursor-pointer border transition-colors ${
            isDark
              ? "bg-transparent border-white/25 text-white hover:bg-white/10"
              : "bg-[var(--bg-default)] border-black/15 text-[var(--heading-font-color)] hover:border-[var(--primary-color)]"
          }`}
        >
          <MessageSquarePlus className="h-3.5 w-3.5" />
          <span>{composerOpen ? "Hide Reply Box" : "Return Message"}</span>
        </button>

        {lead.phone && (
          <button
            type="button"
            onClick={() => void copyValue("phone", lead.phone)}
            className={`inline-flex items-center gap-1 px-2.5 py-2 text-[11px] uppercase tracking-wider cursor-pointer border-0 ${
              isDark
                ? "bg-white/10 text-white/80 hover:text-white"
                : "bg-black/5 text-[var(--heading-font-color)] hover:bg-black/10"
            }`}
          >
            {copiedKey === "phone" ? (
              <Check className="h-3 w-3 text-emerald-500" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
            <span>{copiedKey === "phone" ? "Copied" : "Copy Phone"}</span>
          </button>
        )}
      </div>

      {/* Expandable Return Message Composer */}
      {composerOpen && (
        <div
          className={`p-4 border space-y-3 ${
            isDark
              ? "bg-[var(--bg-dark-2)] border-white/15 text-white"
              : "bg-[var(--bg-default)]/60 border-black/15 text-[var(--heading-font-color)]"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] uppercase tracking-wider font-semibold opacity-80">
              Quick Templates (1-Click Fill)
            </span>

            <div className="flex items-center gap-1.5 text-[11px]">
              <span className="opacity-75">WhatsApp Code:</span>
              {[
                { label: "+91 (IN)", code: "91" },
                { label: "+1 (US)", code: "1" },
                { label: "+971 (AE)", code: "971" },
                { label: "As-is", code: "" },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setCountryCode(opt.code)}
                  className={`px-2 py-0.5 cursor-pointer border-0 text-[11px] ${
                    countryCode === opt.code
                      ? "bg-[var(--primary-color)] text-white font-semibold"
                      : isDark
                      ? "bg-white/10 text-white/75"
                      : "bg-black/10 text-[var(--heading-font-color)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {templates.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setReplyText(tpl.text)}
                className={`px-2.5 py-1 text-[11px] uppercase tracking-wider cursor-pointer border transition-colors ${
                  replyText === tpl.text
                    ? "bg-[var(--primary-color)] text-white border-[var(--primary-color)]"
                    : isDark
                    ? "bg-white/5 text-white/85 border-white/15 hover:bg-white/15"
                    : "bg-white text-[var(--heading-font-color)] border-black/15 hover:border-[var(--primary-color)]"
                }`}
              >
                {tpl.label}
              </button>
            ))}
          </div>

          <textarea
            rows={3}
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Write your reply message..."
            className={`w-full p-3 text-[13px] outline-none border ${
              isDark
                ? "bg-[var(--bg-dark-1)] text-white border-white/20 focus:border-[var(--primary-color)]"
                : "bg-white text-[var(--heading-font-color)] border-black/15 focus:border-[var(--primary-color)]"
            }`}
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {waDigits && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => void logChannelAction("whatsapp", replyText)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#15803d] hover:bg-[#166534] text-white text-[12px] uppercase tracking-wider font-semibold no-underline"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send on WhatsApp</span>
                </a>
              )}

              {lead.email && (
                <a
                  href={mailHref}
                  onClick={() => void logChannelAction("email", replyText)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[var(--primary-color)] hover:opacity-90 text-white text-[12px] uppercase tracking-wider font-semibold no-underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Send via Email</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => void copyValue("msg", replyText)}
              className={`inline-flex items-center gap-1 px-3 py-1.5 text-[11px] uppercase tracking-wider cursor-pointer border-0 ${
                isDark
                  ? "bg-white/10 text-white hover:bg-white/20"
                  : "bg-black/10 text-[var(--heading-font-color)] hover:bg-black/15"
              }`}
            >
              {copiedKey === "msg" ? (
                <Check className="h-3 w-3 text-emerald-400" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              <span>{copiedKey === "msg" ? "Message Copied" : "Copy Text"}</span>
            </button>
          </div>

          {localReplies.length > 0 && (
            <div className="pt-2 border-t border-white/10 space-y-1 text-[11px] opacity-80">
              <div className="uppercase tracking-wider font-semibold">
                Reply History
              </div>
              {localReplies
                .slice(-3)
                .reverse()
                .map((r, i) => (
                  <div key={`${r.sentAt}-${i}`} className="truncate">
                    <span className="uppercase font-semibold">{r.channel}</span>{" "}
                    · {new Date(r.sentAt).toLocaleString("en-GB")} — {r.text}
                  </div>
                ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
