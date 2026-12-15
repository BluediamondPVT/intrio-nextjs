export interface ProjectItem {
  slug: string;
  title: string;
  image: string;
  tags: string[];
}

export const projects: ProjectItem[] = [
  {
    slug: "modern-minimalist-living-room",
    title: "Modern Minimalist Living Room",
    image: "/images/projects-wide/1.webp",
    tags: ["Private Residence", "Open Space", "Contemporary"],
  },
  {
    slug: "luxury-contemporary-bedroom-suite",
    title: "Luxury Contemporary Bedroom Suite",
    image: "/images/projects-wide/2.webp",
    tags: ["Master Suite", "Luxury", "Soft Lighting"],
  },
  {
    slug: "scandinavian-inspired-kitchen-design",
    title: "Scandinavian Inspired Kitchen Design",
    image: "/images/projects-wide/3.webp",
    tags: ["Kitchen", "Nordic Style", "Minimalist"],
  },
  {
    slug: "elegant-home-office-workspace",
    title: "Elegant Home Office Workspace",
    image: "/images/projects-wide/4.webp",
    tags: ["Home Office", "Productivity", "Modern"],
  },
  {
    slug: "warm-rustic-dining-room-concept",
    title: "Warm Rustic Dining Room Concept",
    image: "/images/projects-wide/5.webp",
    tags: ["Dining Area", "Rustic", "Natural Wood"],
  },
  {
    slug: "luxury-bathroom-with-marble-finish",
    title: "Luxury Bathroom With Marble Finish",
    image: "/images/projects-wide/6.webp",
    tags: ["Bathroom", "Marble", "Premium Finish"],
  },
];
