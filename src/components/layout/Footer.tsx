import Image from "next/image";
import Link from "next/link";
import { CookieSettingsTrigger } from "@/components/layout/CookieConsent";
import { SocialIcons } from "@/components/ui/SocialIcons";
import {
  defaultStudioSettings,
  type StudioSettingsData,
} from "@/data/settings";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const exploreLinks = [
  { label: "Service Details", href: "/services/furniture-decor-selection" },
  { label: "Cost Calculator", href: "/cost-calculator" },
  { label: "2026 Studio Lookbook", href: "/brochure" },
  { label: "Featured Project", href: "/projects/modern-minimalist-living-room" },
  { label: "Featured Article", href: "/blog/smart-layout-planning" },
  { label: "Free Consultation", href: "/contact" },
  { label: "Studio Admin", href: "/login" },
];

export function Footer({
  settings = defaultStudioSettings,
}: {
  settings?: StudioSettingsData;
}) {
  return (
    <footer className="relative bg-[var(--bg-dark-1)] text-light pt-[100px]">
      <div className="container-intrio">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 justify-between">
          {/* Left Column */}
          <div>
            <Image
              src="/images/logo-white.webp"
              alt="Intrio"
              width={170}
              height={46}
              className="w-[170px] h-auto mb-2"
            />
            <div className="h-[30px]" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h2 className="hs-5 mb-3">Quick Links</h2>
                <ul className="m-0 p-0 list-none space-y-[4px]">
                  {quickLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-white/80 hover:text-[var(--primary-color)] no-underline transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="hs-5 mb-3">Explore</h2>
                <ul className="m-0 p-0 list-none space-y-[4px]">
                  {exploreLinks.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-white/80 hover:text-[var(--primary-color)] no-underline transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <SocialIcons
              social={settings.social}
              className="justify-center md:justify-start mt-8 mb-6 md:mb-0"
            />
          </div>

          {/* Right Column */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="mb-0">Get in Touch</h2>
              <Image
                src="/images/ui/up-right-arrow.webp"
                alt=""
                width={60}
                height={60}
                className="w-[60px] opacity-50 h-auto"
              />
            </div>

            <div>
              <div className="opacity-50 fs-15">Email</div>
              <h3>{settings.email}</h3>

              <div className="h-[20px]" />

              <div className="opacity-50 fs-15">Phone</div>
              <h3>{settings.phoneDisplay}</h3>

              <div className="h-[20px]" />

              <div className="opacity-50 fs-15">Office Location</div>
              <h3>{settings.address}</h3>

              <div className="h-[20px]" />
            </div>
          </div>
        </div>
      </div>

      {/* Subfooter */}
      <div className="mt-[50px] border-t border-white/10 py-[20px]">
        <div className="container-intrio flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-white/55">
            <span className="uppercase tracking-wider text-white/40">
              Studios &amp; Regions:
            </span>
            {[
              { city: "Thane", slug: "thane" },
              { city: "Bhiwandi", slug: "bhiwandi" },
              { city: "Mumbai", slug: "mumbai" },
              { city: "Delhi NCR", slug: "delhi-ncr" },
              { city: "Bengaluru", slug: "bengaluru" },
              { city: "Dubai", slug: "dubai" },
              { city: "New York", slug: "new-york" },
              { city: "London", slug: "london" },
            ].map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="text-white/65 hover:text-[var(--primary-color)] no-underline transition-colors"
              >
                {loc.city}
              </Link>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-white/80">
            <span>Copyright 2026 Intrio</span>
            <CookieSettingsTrigger />
          </div>
        </div>
      </div>
    </footer>
  );
}
