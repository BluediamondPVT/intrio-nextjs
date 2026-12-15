import Image from "next/image";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";

const stats = [
  { to: 65250, label: "Design Hours Completed", delay: 0 },
  { to: 23160, label: "Satisfied Clients", delay: 0.2 },
  { to: 150, label: "Awards Winning", delay: 0.4 },
  { to: 20, label: "Years of Design Experience", delay: 0.6 },
];

export function HomeAboutSection() {
  return (
    <section className="intrio-section">
      <div className="container-intrio">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-12 items-center">
          <div>
            <Reveal variant="zoomIn">
              <div className="relative overflow-hidden">
                <Reveal variant="scaleIn">
                  <Image
                    src="/images/misc/s1.webp"
                    alt="Intrio interior design"
                    width={800}
                    height={1000}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="w-full h-auto block"
                  />
                </Reveal>
              </div>
            </Reveal>
          </div>

          <div>
            <div className="subtitle">About Us</div>
            <Reveal variant="fadeInRight" delay={0.2}>
              <h2>We’re committed to turning your vision into reality</h2>
            </Reveal>
          </div>

          <div>
            <Reveal variant="fadeInRight" delay={0.4}>
              <p className="mb-4">
                We create spaces that are not only visually stunning but also functional and
                uniquely yours. Whether it’s a private residence or a commercial space, our interior
                design services are tailored to bring your vision to life with style and
                precision.
              </p>
            </Reveal>
            <Reveal variant="fadeInRight" delay={0.6}>
              <div className="text-right">
                <Image
                  src="/images/misc/signature.webp"
                  alt="John Smith Signature"
                  width={150}
                  height={60}
                  className="w-[150px] h-auto ml-auto mb-2"
                />
                <h3 className="hs-5 mb-0">John Smith</h3>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="h-[60px]" />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <Reveal key={stat.label} variant="fadeInRight" delay={stat.delay}>
              <div>
                <h3 className="fs-40 mb-0">
                  <CountUp to={stat.to} duration={3000} />+
                </h3>
                <div>{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
