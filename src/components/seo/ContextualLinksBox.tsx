import { ArrowRight, Calculator, Compass, MapPin } from "lucide-react";
import Link from "next/link";
import type { CityLocationPageData } from "@/data/locations";
import type { ServiceItem } from "@/data/services";

interface ContextualLinksBoxProps {
  heading: string;
  description: string;
  services: ServiceItem[];
  locations: CityLocationPageData[];
}

export function ContextualLinksBox({
  heading,
  description,
  services,
  locations,
}: ContextualLinksBoxProps) {
  return (
    <div className="my-10 p-6 md:p-8 bg-[var(--bg-light)] border border-black/10 border-l-4 border-l-[var(--primary-color)] space-y-6">
      <div>
        <div className="text-[11px] uppercase tracking-[1.6px] font-semibold text-[var(--primary-color)] mb-1.5">
          Explore Related Solutions
        </div>
        <h3 className="text-[22px] md:text-[26px] mb-2">{heading}</h3>
        <p className="text-[14px] opacity-85 mb-0">{description}</p>
      </div>

      {/* Auto-matched Relevant Services */}
      {services.length > 0 && (
        <div>
          <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[1.4px] font-semibold text-[var(--heading-font-color)] opacity-75 mb-3">
            <Compass className="h-3.5 w-3.5 text-[var(--primary-color)]" />
            <span>Recommended Interior Services</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {services.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group bg-white border border-black/10 p-4 no-underline hover:border-[var(--primary-color)] transition-colors flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="font-semibold text-[14px] text-[var(--heading-font-color)] group-hover:text-[var(--primary-color)] transition-colors mb-1">
                    {svc.title}
                  </div>
                  <p className="text-[12.5px] text-[var(--body-font-color)] opacity-80 mb-0 line-clamp-2">
                    {svc.shortDesc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider font-semibold text-[var(--primary-color)] pt-1">
                  Explore Service <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Local SEO Regions + Cost Calculator CTA */}
      <div className="pt-4 border-t border-black/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 text-[13px]">
          <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider font-semibold opacity-70 mr-1">
            <MapPin className="h-3.5 w-3.5 text-[var(--primary-color)]" />
            Studios:
          </span>
          {locations.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="px-2.5 py-1 bg-white border border-black/10 text-[12px] text-[var(--heading-font-color)] no-underline hover:border-[var(--primary-color)] hover:text-[var(--primary-color)] transition-colors"
            >
              {loc.city}
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Link
            href="/cost-calculator"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[var(--bg-dark-1)] text-white text-[12px] uppercase tracking-wider font-semibold no-underline hover:bg-[var(--primary-color)] transition-colors"
          >
            <Calculator className="h-3.5 w-3.5" />
            <span>Calculate Cost →</span>
          </Link>
          <Link
            href="/brochure"
            className="px-4 py-2 bg-white border border-black/15 text-[var(--heading-font-color)] text-[12px] uppercase tracking-wider font-semibold no-underline hover:border-[var(--primary-color)] transition-colors"
          >
            2026 Lookbook
          </Link>
        </div>
      </div>
    </div>
  );
}
