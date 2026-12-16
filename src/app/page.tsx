import type { Metadata } from "next";
import { BeforeAfterSection } from "@/components/home/BeforeAfterSection";
import { CostCalculatorCtaSection } from "@/components/home/CostCalculatorCtaSection";
import { HeroSlider } from "@/components/home/HeroSlider";
import { HomeAboutSection } from "@/components/home/HomeAboutSection";
import { HomeBlogSection } from "@/components/home/HomeBlogSection";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";
import { HomeProjectsSection } from "@/components/home/HomeProjectsSection";
import { HomeServicesSection } from "@/components/home/HomeServicesSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { VideoBannerSection } from "@/components/home/VideoBannerSection";
import { WorkProcessSection } from "@/components/home/WorkProcessSection";
import { getPublishedBlogsCached } from "@/lib/blogsRepo";
import { getPublishedProjectsCached } from "@/lib/projectsRepo";
import { getPublishedServicesCached } from "@/lib/servicesRepo";
import { getStudioSettingsCached } from "@/lib/settingsRepo";
import { getPublishedTestimonialsCached } from "@/lib/testimonialsRepo";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default async function Home() {
  const [projects, blogs, settings, services, testimonials] = await Promise.all([
    getPublishedProjectsCached(),
    getPublishedBlogsCached(),
    getStudioSettingsCached(),
    getPublishedServicesCached(),
    getPublishedTestimonialsCached(),
  ]);

  return (
    <main>
      <HeroSlider />
      <HomeAboutSection />
      <HomeServicesSection services={services} />
      <TestimonialsSection items={testimonials} />
      <HomeProjectsSection projects={projects} />
      <BeforeAfterSection projects={projects} />
      <WorkProcessSection />
      <CostCalculatorCtaSection />
      <VideoBannerSection youtubeVideoUrl={settings.youtubeVideoUrl} />
      <HomeFaqSection />
      <HomeBlogSection posts={blogs.slice(0, 3)} />
    </main>
  );
}
