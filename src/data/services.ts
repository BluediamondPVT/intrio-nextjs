export interface ServiceItem {
  slug: string;
  title: string;
  image: string;
  shortDesc: string;
}

export const homeServices: ServiceItem[] = [
  {
    slug: "furniture-decor-selection",
    title: "Furniture & Decor Selection",
    image: "/images/services/3.webp",
    shortDesc:
      "Curated pieces, bespoke furnishings, and thoughtful accents tailored to elevate your space.",
  },
  {
    slug: "concept-development",
    title: "Concept Development",
    image: "/images/services/4.webp",
    shortDesc:
      "Cohesive mood boards, color palettes, and material direction shaped around your lifestyle.",
  },
  {
    slug: "renovation-space-planning",
    title: "Renovation & Space Planning",
    image: "/images/services/5.webp",
    shortDesc:
      "Functional layouts and architectural renovations that optimize flow, light, and usability.",
  },
  {
    slug: "visual-design-rendering",
    title: "Visual Design Rendering",
    image: "/images/services/6.webp",
    shortDesc:
      "Photorealistic 3D visualizations so you can experience every detail before execution.",
  },
  {
    slug: "residential-interior-design",
    title: "Residential Interior Design",
    image: "/images/services/1.webp",
    shortDesc:
      "Warm, inviting private residences crafted for comfort, personality, and timeless style.",
  },
  {
    slug: "commercial-interior-design",
    title: "Commercial Interior Design",
    image: "/images/services/2.webp",
    shortDesc:
      "Inspiring offices, hospitality venues, and retail spaces built for brand impact.",
  },
];

// Matches exact 3x2 grid order from services.html
export const servicesGrid: ServiceItem[] = [
  homeServices[0],
  homeServices[1],
  homeServices[2],
  homeServices[4],
  homeServices[3],
  homeServices[5],
];
