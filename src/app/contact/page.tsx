import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/common/PageBanner";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact & Free Interior Consultation",
  description:
    "Book a free interior design consultation with Intrio across New York, Los Angeles, Chicago, Houston, Miami, or Seattle.",
  alternates: { canonical: "/contact" },
};

const offices = [
  {
    city: "New York",
    address: "350 5th Ave, New York, NY 10118",
    phone: "(212) 555-0134",
    email: "nyc@intrio.com",
    delay: 0,
  },
  {
    city: "Los Angeles",
    address: "742 S Hill St, Los Angeles, CA 90014",
    phone: "(310) 555-0199",
    email: "la@intrio.com",
    delay: 0.2,
  },
  {
    city: "Chicago",
    address: "233 S Wacker Dr, Chicago, IL 60606",
    phone: "(312) 555-0147",
    email: "chicago@intrio.com",
    delay: 0.4,
  },
  {
    city: "Houston",
    address: "1200 Louisiana St, Houston, TX 77002",
    phone: "(713) 555-0182",
    email: "houston@intrio.com",
    delay: 0.6,
  },
  {
    city: "Miami",
    address: "100 Biscayne Blvd, Miami, FL 33132",
    phone: "(305) 555-0174",
    email: "miami@intrio.com",
    delay: 0.8,
  },
  {
    city: "Seattle",
    address: "701 5th Ave, Seattle, WA 98104",
    phone: "(206) 555-0128",
    email: "seattle@intrio.com",
    delay: 1.0,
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
                  <div>
                    <h4 className="mb-0">{office.city}</h4>
                    <div>{office.address}</div>
                    <div>{office.phone}</div>
                    <div>{office.email}</div>
                  </div>
                </Reveal>
              ))}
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
