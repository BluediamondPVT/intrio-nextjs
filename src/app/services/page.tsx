import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageBanner } from "@/components/common/PageBanner";
import { Reveal } from "@/components/ui/Reveal";
import { getPublishedServicesCached } from "@/lib/servicesRepo";

export const metadata: Metadata = {
  title: "Interior, 3D Flooring & Stretch Ceiling Services",
  description:
    "Explore Wooden & SPC Flooring, Epoxy 3D & Metallic Flooring, Stretch Ceilings, 3D Wallpapers, Modular Kitchens, and Turnkey Interiors by Eagle Interior Wala.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const services = await getPublishedServicesCached();
  return (
    <main>
      <PageBanner
        title="Services"
        crumb="Services"
        description="Specialist Wooden & SPC Flooring, Epoxy 3D resin floors, Stretch Ceilings, 3D Wallpapers, Modular Woodwork, and complete Turnkey execution under one roof."
      />

      <section className="intrio-section">
        <div className="container-intrio">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service.slug} className="hover relative overflow-hidden">
                <Link
                  href={`/services/${service.slug}`}
                  className="block relative text-white overflow-hidden"
                >
                  <Image
                    src="/images/misc/up-right-arrow.webp"
                    alt=""
                    width={80}
                    height={80}
                    className="absolute top-0 right-0 z-[2] w-[80px] p-5 hover-op-1"
                  />
                  <div className="absolute bottom-0 left-0 z-[4] p-6 pb-2">
                    <Reveal variant="scaleInMask" delay={0.6}>
                      <h2 className="fs-40 text-white mb-2">{service.title}</h2>
                    </Reveal>
                  </div>
                  <div className="relative overflow-hidden">
                    <Reveal variant="scaleIn" duration={1.5}>
                      <Image
                        src={service.image}
                        alt={service.title}
                        width={700}
                        height={900}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="w-full h-auto hover-scale-1-2 block"
                      />
                    </Reveal>
                  </div>
                  <div className="gradient-edge-bottom h-[70%]" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
