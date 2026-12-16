"use client";

import { Mail, MessageCircle, Phone } from "lucide-react";
import {
  defaultStudioSettings,
  type StudioSettingsData,
} from "@/data/settings";

export function FloatingContactBar({
  settings = defaultStudioSettings,
}: {
  settings?: StudioSettingsData;
}) {
  const waDigits = settings.whatsappDigits.replace(/\D/g, "");
  const telClean = settings.phoneE164.replace(/[^\d+]/g, "");

  const items = [
    ...(waDigits
      ? [
          {
            id: "whatsapp",
            label: "WhatsApp Us",
            sub: "Instant chat",
            href: `https://wa.me/${waDigits}?text=${encodeURIComponent(
              settings.whatsappPrefill
            )}`,
            external: true,
            Icon: MessageCircle,
            bgClass: "bg-[#15803d] hover:bg-[#166534] text-white",
            track: "Floating Toolbar: WhatsApp",
          },
        ]
      : []),
    ...(telClean
      ? [
          {
            id: "call",
            label: "Call Studio",
            sub: settings.phoneDisplay,
            href: `tel:${telClean}`,
            external: false,
            Icon: Phone,
            bgClass:
              "bg-[var(--bg-dark-1)] hover:bg-[var(--primary-color)] text-white",
            track: "Floating Toolbar: Call",
          },
        ]
      : []),
    ...(settings.email
      ? [
          {
            id: "mail",
            label: "Email Us",
            sub: settings.email,
            href: `mailto:${settings.email}?subject=${encodeURIComponent(
              `Interior Design Consultation — ${settings.brandName}`
            )}`,
            external: false,
            Icon: Mail,
            bgClass:
              "bg-[var(--primary-color)] hover:bg-[var(--bg-dark-1)] text-white",
            track: "Floating Toolbar: Email",
          },
        ]
      : []),
  ];

  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Quick contact toolbar"
      className="fixed right-[20px] bottom-[20px] z-[1020] flex flex-col gap-2"
    >
      {items.map(({ id, label, sub, href, external, Icon, bgClass, track }) => (
        <a
          key={id}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          aria-label={label}
          data-track={track}
          className={`group relative flex h-[44px] w-[44px] items-center justify-center shadow-lg border border-white/15 transition-all duration-300 no-underline ${bgClass}`}
        >
          <Icon className="h-[19px] w-[19px]" strokeWidth={2} />

          <span className="pointer-events-none hidden sm:flex flex-col items-end justify-center absolute right-[52px] top-1/2 -translate-y-1/2 px-3 py-1.5 bg-[var(--bg-dark-1)] text-white border border-white/15 shadow-xl opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
            <span className="text-[11px] uppercase tracking-wider font-semibold leading-tight">
              {label}
            </span>
            <span className="text-[11px] text-white/70 leading-tight">
              {sub}
            </span>
          </span>
        </a>
      ))}
    </nav>
  );
}
