import Link from "next/link";
import { SocialIcons } from "@/components/ui/SocialIcons";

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
  { label: "Service Details", href: "/service-details" },
  { label: "Featured Project", href: "/projects/modern-minimalist-living-room" },
  { label: "Blog Details", href: "/blog-details" },
  { label: "Free Consultation", href: "/contact" },
  { label: "Studio Admin", href: "/login" },
];

export function Footer() {
  return (
    <footer className="relative bg-[var(--bg-dark-1)] text-light pt-[100px]">
      <div className="container-intrio">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 justify-between">
          {/* Left Column */}
          <div>
            <img
              src="/images/logo-white.webp"
              alt="Intrio"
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

            <SocialIcons className="justify-center md:justify-start mt-8 mb-6 md:mb-0" />
          </div>

          {/* Right Column */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="mb-0">Get in Touch</h2>
              <img
                src="/images/ui/up-right-arrow.webp"
                alt=""
                className="w-[60px] opacity-50 h-auto"
              />
            </div>

            <div>
              <div className="opacity-50 fs-15">Email</div>
              <h3>contact@intrio.com</h3>

              <div className="h-[20px]" />

              <div className="opacity-50 fs-15">Phone</div>
              <h3>+929 333 9296</h3>

              <div className="h-[20px]" />

              <div className="opacity-50 fs-15">Office Location</div>
              <h3>100 S Main St, New York, NY</h3>

              <div className="h-[20px]" />
            </div>
          </div>
        </div>
      </div>

      {/* Subfooter */}
      <div className="mt-[50px] border-t border-white/10 py-[20px]">
        <div className="container-intrio text-center text-white/80">
          Copyright 2026 Intrio
        </div>
      </div>
    </footer>
  );
}
