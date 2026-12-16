import {
  Armchair,
  Check,
  Home,
  Lightbulb,
  MessageSquare,
  Palette,
  Ruler,
  Star,
  Store,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageBanner } from "@/components/common/PageBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { FxButton } from "@/components/ui/FxButton";
import { Reveal } from "@/components/ui/Reveal";
import {
  getAllServiceSlugsCached,
  getServiceBySlugCached,
} from "@/lib/servicesRepo";

const solutionIcons = [Armchair, Palette, Lightbulb, Ruler, Store, Star];

const processSteps = [
  {
    title: "Consultation",
    desc: "We discuss your style preferences, functional needs, lifestyle, and budget requirements.",
    Icon: MessageSquare,
    delay: 0.4,
    hasArrow: true,
  },
  {
    title: "Design Curation",
    desc: "Our designers develop a cohesive furniture, color, material, and decor concept for your space.",
    Icon: Palette,
    delay: 0.6,
    hasArrow: true,
  },
  {
    title: "Selection & Sourcing",
    desc: "We carefully source furniture, lighting, artwork, textiles, and accessories from trusted suppliers.",
    Icon: Armchair,
    delay: 0.8,
    hasArrow: true,
  },
  {
    title: "Styling & Completion",
    desc: "Final placement and styling bring every element together to create a polished interior.",
    Icon: Home,
    delay: 1.0,
    hasArrow: false,
  },
];

export async function generateStaticParams() {
  const slugs = await getAllServiceSlugsCached();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlugCached(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.landscapeImage || service.image],
    },
  };
}

async function ServiceSlugContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlugCached(slug);
  if (!service) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.metaDescription,
          provider: {
            "@type": "InteriorDesigner",
            name: "Intrio",
            url: siteUrl,
          },
          url: `${siteUrl}/services/${service.slug}`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
            {
              "@type": "ListItem",
              position: 2,
              name: "Services",
              item: `${siteUrl}/services`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: service.title,
              item: `${siteUrl}/services/${service.slug}`,
            },
          ],
        }}
      />

      <PageBanner
        title={service.title}
        crumb={service.title}
        description={service.bannerDesc}
      />

      {/* What We Do */}
      <section className="intrio-section">
        <div className="container-intrio">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 justify-between items-start">
            <div className="lg:col-span-6">
              <Reveal variant="fadeInUp" delay={0.2}>
                <div className="subtitle">What We Do</div>
              </Reveal>
              <Reveal variant="fadeInUp" delay={0.4}>
                <h2>{service.whatWeDoHeading}</h2>
              </Reveal>
              <Reveal variant="fadeInUp" delay={0.6}>
                <p className="mb-6">{service.whatWeDoBody}</p>
              </Reveal>
              <FxButton label="Book Free Consultation" href="/contact" arrow />
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <Reveal variant="fadeInUp" delay={0.8}>
                <div className="bg-dark-1 text-light p-[40px]">
                  <h3 className="mb-4">Service Highlights</h3>
                  <ul className="m-0 p-0 list-none space-y-2">
                    {service.highlights.map((item) => (
                      <li key={item} className="relative pl-7">
                        <Check
                          className="absolute left-0 top-[6px] h-[16px] w-[16px] text-white"
                          strokeWidth={2.5}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="bg-light intrio-section">
        <div className="container-intrio">
          <div className="max-w-xl mx-auto text-center mb-12">
            <Reveal variant="fadeInUp" delay={0}>
              <div className="subtitle">What&apos;s Included</div>
            </Reveal>
            <Reveal variant="fadeInUp" delay={0.2}>
              <h2>Comprehensive {service.title} Solutions</h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.solutions.map(({ num, title, desc }, idx) => {
              const Icon = solutionIcons[idx % solutionIcons.length];
              return (
                <Reveal key={num} variant="fadeInUp" delay={idx * 0.15} className="h-full">
                  <div className="bg-color-op-1 p-[40px] h-full relative overflow-hidden">
                    <div className="flex justify-between items-center mb-6">
                      <div className="w-[70px] h-[70px] bg-[var(--bg-dark-1)] text-white flex items-center justify-center">
                        <Icon className="h-[30px] w-[30px]" strokeWidth={1.7} />
                      </div>
                      <span className="text-[14px] text-[var(--heading-font-color)] font-semibold">
                        {num}
                      </span>
                    </div>
                    <h3 className="text-[24px] leading-[1.3] mb-3">{title}</h3>
                    <p className="mb-0">{desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="bg-dark-1 text-light intrio-section">
        <div className="container-intrio">
          <div className="max-w-xl mx-auto text-center mb-10">
            <Reveal variant="fadeInUp" delay={0}>
              <div className="subtitle">Our Process</div>
            </Reveal>
            <Reveal variant="fadeInUp" delay={0.2}>
              <h2>From Vision to Beautifully Styled Spaces</h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-center">
            {processSteps.map(({ title, desc, Icon, delay, hasArrow }) => (
              <Reveal key={title} variant="fadeInRight" delay={delay}>
                <div className="relative p-5 text-center">
                  <div className="mb-4 flex justify-center">
                    <Icon className="h-[40px] w-[40px] text-[var(--primary-color)]" strokeWidth={1.8} />
                  </div>
                  <h3 className="hs-4 text-white">{title}</h3>
                  <p className="mb-0 text-white/80">{desc}</p>
                  {hasArrow && (
                    <span
                      aria-hidden="true"
                      className="hidden md:block absolute -right-[14px] top-1/2 -translate-y-1/2 text-[24px] text-white"
                    >
                      →
                    </span>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="intrio-section">
        <div className="container-intrio">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <Reveal variant="fadeInUp" delay={0}>
                <Image
                  src={service.showcaseImage}
                  alt={service.title}
                  width={900}
                  height={700}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-auto block"
                />
              </Reveal>
            </div>

            <div>
              <Reveal variant="fadeInUp" delay={0.2}>
                <div className="subtitle">Why Choose Us</div>
              </Reveal>
              <Reveal variant="fadeInUp" delay={0.4}>
                <h2>Design Expertise Meets Practical Living</h2>
              </Reveal>
              <Reveal variant="fadeInUp" delay={0.6}>
                <ul className="m-0 p-0 list-none space-y-2">
                  {service.whyChooseUs.map((item) => (
                    <li key={item} className="relative pl-7">
                      <Check
                        className="absolute left-0 top-[6px] h-[16px] w-[16px] text-[var(--heading-font-color)]"
                        strokeWidth={2.5}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ServiceDetailsSlugPage(props: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--bg-dark-1)]" />}>
      <ServiceSlugContent params={props.params} />
    </Suspense>
  );
}
