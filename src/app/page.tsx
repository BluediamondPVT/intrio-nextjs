import type { Metadata } from "next";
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

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default async function Home() {
  const [projects, blogs] = await Promise.all([
    getPublishedProjectsCached(),
    getPublishedBlogsCached(),
  ]);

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
      <HomeBlogSection posts={blogs.slice(0, 3)} />
    </main>
  );
}
