import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/common/PageBanner";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import {
  GOOGLE_MAPS_PROFILE_URL,
  GOOGLE_PROFILE_RATING,
  GOOGLE_PROFILE_REVIEW_COUNT,
} from "@/data/settings";

export const metadata: Metadata = {
  title: "Contact Eagle Interior Wala | Bhiwandi & Thane Interior Studio",
  description:
    "Visit Eagle Interior Wala (Eagle 3D Flooring) at Chamunda Complex, Narpoli, Bhiwandi or book an on-site interior, 3D flooring & stretch ceiling visit in Thane West & Mumbai.",
  alternates: { canonical: "/contact" },
};

const offices = [
  {
    city: "Bhiwandi Studio (HQ)",
    address: "Chamunda Complex, Narpoli Gaon, Narpoli, Bhiwandi, Maharashtra 421305",
    phone: "+91 81800 11030",
    email: "contact@eagleinteriorwala.com",
    delay: 0,
  },
  {
    city: "Thane West Consultation",
    address: "Serving Hiranandani Estate, Ghodbunder Rd, Majiwada & Kolshet",
    phone: "+91 81800 11030",
    email: "contact@eagleinteriorwala.com",
    delay: 0.2,
  },
  {
    city: "Kalyan & Dombivli",
    address: "On-Site 3D Measurement & Modular Interior Execution",
    phone: "+91 81800 11030",
    email: "contact@eagleinteriorwala.com",
    delay: 0.4,
  },
  {
    city: "Mumbai & Navi Mumbai",
    address: "Powai, Mulund, Bandra & Vashi Epoxy 3D, Flooring & Stretch Ceilings",
    phone: "+91 81800 11030",
    email: "contact@eagleinteriorwala.com",
    delay: 0.6,
  },
];

export default function ContactPage() {
  return (
    <main>
      <PageBanner
        title="Contact"
        crumb="Contact"
        description="We create inspiring interiors that combine comfort, functionality, and timeless design. Every space is thoughtfully tailored to reflect your lifestyle and needs."
      />

      <section className="intrio-section">
        <div className="container-intrio">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Office Locations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {offices.map((office) => (
                <Reveal key={office.city} variant="fadeInUp" delay={office.delay}>
                  <div className="bg-[var(--bg-light)] border border-black/10 p-5 h-full">
                    <h4 className="mb-1.5 text-[18px]">{office.city}</h4>
                    <div className="text-[14px] opacity-85 mb-2">
                      {office.address}
                    </div>
                    <div className="text-[14px] font-semibold text-[var(--heading-font-color)]">
                      {office.phone}
                    </div>
                    <div className="text-[13px] opacity-75">{office.email}</div>
                  </div>
                </Reveal>
              ))}
              <div className="md:col-span-2 bg-[var(--bg-dark-1)] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-[1.6px] text-[#C98F65] font-semibold">
                    Verified Local Business · Eagle 3D Flooring
                  </div>
                  <div className="text-[16px] font-medium mt-0.5">
                    {GOOGLE_PROFILE_RATING} ★ Rated ({GOOGLE_PROFILE_REVIEW_COUNT}+ Google Reviews)
                  </div>
                </div>
                <a
                  href={GOOGLE_MAPS_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-[var(--primary-color)] hover:bg-white hover:text-[var(--heading-font-color)] text-white text-[12px] uppercase tracking-wider font-semibold no-underline transition-colors shrink-0 self-start sm:self-center"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Reveal variant="fadeInUp">
                <p className="lg:w-5/6 mb-2">
                  Have a question, suggestion, or just want to say hi? We’re here and happy to
                  hear from you!
                </p>
                <p className="text-[14px] mb-0">
                  Need an instant project ballpark first?{" "}
                  <Link
                    href="/cost-calculator"
                    className="text-[var(--primary-color)] font-semibold underline hover:opacity-80"
                  >
                    Try our Interactive Cost Calculator →
                  </Link>
                </p>
              </Reveal>

              <div className="h-[30px]" />

              <Reveal variant="fadeInUp" delay={0.6}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
