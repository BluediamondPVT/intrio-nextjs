import { HeroSlider } from "@/components/home/HeroSlider";
import { HomeAboutSection } from "@/components/home/HomeAboutSection";
import { HomeBlogSection } from "@/components/home/HomeBlogSection";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";
import { HomeProjectsSection } from "@/components/home/HomeProjectsSection";
import { HomeServicesSection } from "@/components/home/HomeServicesSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { VideoBannerSection } from "@/components/home/VideoBannerSection";
import { WorkProcessSection } from "@/components/home/WorkProcessSection";

export default function Home() {
  return (
    <main>
      <HeroSlider />
      <HomeAboutSection />
      <HomeServicesSection />
      <TestimonialsSection />
      <HomeProjectsSection />
      <WorkProcessSection />
      <VideoBannerSection />
      <HomeFaqSection />
      <HomeBlogSection />
    </main>
  );
}
