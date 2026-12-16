"use client";

import { useMemo, useState } from "react";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { FxButton } from "@/components/ui/FxButton";
import { Reveal } from "@/components/ui/Reveal";
import type { ProjectItem } from "@/data/projects";

interface TransformationShowcaseItem {
  id: string;
  title: string;
  location: string;
  slug: string;
  beforeImage: string;
  afterImage: string;
  summary: string;
}

const fallbackTransformations: TransformationShowcaseItem[] = [
  {
    id: "trans-1",
    title: "Modern Minimalist Living Room",
    location: "Manhattan, New York",
    slug: "modern-minimalist-living-room",
    beforeImage: "/images/misc/l1.webp",
    afterImage: "/images/projects-wide/1.webp",
    summary:
      "Opened sightlines, replaced heavy partitions with custom recessed oak millwork, and layered warm cove lighting.",
  },
  {
    id: "trans-2",
    title: "Luxury Contemporary Bedroom Suite",
    location: "Beverly Hills, Los Angeles",
    slug: "luxury-contemporary-bedroom-suite",
    beforeImage: "/images/misc/l2.webp",
    afterImage: "/images/projects-wide/2.webp",
    summary:
      "Transformed a stark shell into an acoustic suite with upholstered wall panelling, concealed drapery, and warm brass pendants.",
  },
  {
    id: "trans-3",
    title: "Boutique Culinary & Lounge Redesign",
    location: "Tribeca, New York",
    slug: "modern-minimalist-living-room",
    beforeImage: "/images/misc/l3.webp",
    afterImage: "/images/projects-wide/3.webp",
    summary:
      "Re-engineered circulation with custom fluted stone counters, acoustic ceiling baffles, and architectural track illumination.",
  },
];

export function BeforeAfterSection({
  projects = [],
}: {
  projects?: ProjectItem[];
}) {
  const items = useMemo<TransformationShowcaseItem[]>(() => {
    const dynamicWithBefore = projects
      .filter((p) => Boolean(p.beforeImage && p.beforeImage.trim()))
      .slice(0, 4)
      .map((p) => ({
        id: p.id,
        title: p.title,
        location: p.location,
        slug: p.slug,
        beforeImage: p.beforeImage!,
        afterImage: p.heroImage || p.image,
        summary: p.headline || p.introText,
      }));

    return dynamicWithBefore.length > 0
      ? dynamicWithBefore
      : fallbackTransformations;
  }, [projects]);

  const [selectedId, setSelectedId] = useState<string>(items[0]?.id || "");
  const active =
    items.find((item) => item.id === selectedId) ?? items[0];

  if (!active) return null;

  return (
    <section className="intrio-section bg-color-op-1">
      <div className="container-intrio">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <Reveal variant="fadeInUp">
              <div className="subtitle">Space Transformations</div>
              <h2 className="mb-3">
                Drag to See the Architectural Before &amp; After
              </h2>
              <p className="mb-0 opacity-85">
                {active.summary}
              </p>
            </Reveal>

            <div className="space-y-2 pt-2">
              {items.map((item) => {
                const isSelected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-track={`Select Transformation ${item.title}`}
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full text-left px-4 py-3.5 border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? "bg-[var(--bg-dark-1)] text-white border-[var(--bg-dark-1)]"
                        : "bg-white text-[var(--heading-font-color)] border-black/10 hover:border-[var(--primary-color)]"
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-[14px] uppercase tracking-wider">
                        {item.title}
                      </div>
                      <div
                        className={`text-[12px] mt-0.5 ${
                          isSelected ? "text-white/70" : "opacity-65"
                        }`}
                      >
                        {item.location}
                      </div>
                    </div>
                    <span
                      className={`text-[11px] uppercase tracking-widest font-semibold ${
                        isSelected
                          ? "text-[#C98F65]"
                          : "text-[var(--primary-color)]"
                      }`}
                    >
                      {isSelected ? "Viewing" : "Compare →"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <FxButton
                label="View Full Case Study"
                href={`/projects/${active.slug}`}
                arrow
                variant="dark"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal variant="zoomIn">
              <BeforeAfterSlider
                key={active.id}
                beforeImage={active.beforeImage}
                afterImage={active.afterImage}
                alt={active.title}
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
