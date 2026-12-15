import { HeroSlider } from "@/components/home/HeroSlider";
import { HomeAboutSection } from "@/components/home/HomeAboutSection";
import { HomeBlogSection } from "@/components/home/HomeBlogSection";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";
import { HomeProjectsSection } from "@/components/home/HomeProjectsSection";
import { HomeServicesSection } from "@/components/home/HomeServicesSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { VideoBannerSection } from "@/components/home/VideoBannerSection";
import { WorkProcessSection } from "@/components/home/WorkProcessSection";
import { getPublishedProjectsCached } from "@/lib/projectsRepo";

export default async function Home() {
  const projects = await getPublishedProjectsCached();

  return (
    <main>
      <HeroSlider />
      <HomeAboutSection />
      <HomeServicesSection />
      <TestimonialsSection />
      <HomeProjectsSection projects={projects} />
      <WorkProcessSection />
      <VideoBannerSection />
      <HomeFaqSection />
      <HomeBlogSection />
    </main>
  );
}
