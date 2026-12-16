export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  image: string;
  heroImage: string;
  showcaseImage: string;
  beforeImage?: string;
  introText: string;
  headline: string;
  description: string;
  location: string;
  year: string;
  client: string;
  budget: string;
  serviceType: string;
  tags: string[];
  gallery: string[];
  published: boolean;
  metaTitle: string;
  metaDescription: string;
  updatedAt: string;
}

export const defaultProjects: ProjectItem[] = [
  {
    id: "proj-1",
    slug: "modern-minimalist-living-room",
    title: "Modern Minimalist Living Room",
    image: "/images/projects-wide/1.webp",
    heroImage: "/images/slider/1.webp",
    showcaseImage: "/images/misc/s1.webp",
    introText:
      "We designed a serene, light-filled living environment that balances warm natural textures with crisp architectural lines for effortless everyday living.",
    headline:
      "A calm, open-plan living room crafted with warm oak accents, tailored upholstery, and diffused natural light.",
    description:
      "Every proportion in this residence was planned around visual openness and acoustic comfort. Low-profile seating, bespoke recessed millwork, and tactile linen textiles soften the clean minimalist geometry while keeping clutter completely out of sight.",
    location: "Manhattan, New York",
    year: "2024",
    client: "Private Residence — Tribeca",
    budget: "$75K - $100K",
    serviceType: "Residential Interior Design",
    tags: ["Private Residence", "Open Space", "Contemporary"],
    gallery: ["/images/misc/l1.webp", "/images/misc/l2.webp", "/images/misc/l3.webp"],
    published: true,
    metaTitle: "Modern Minimalist Living Room | Intrio Interior Design",
    metaDescription:
      "Explore Intrio's Modern Minimalist Living Room project featuring custom millwork, natural oak finishes, and contemporary open-plan spatial planning.",
    updatedAt: "2025-01-15T10:00:00.000Z",
  },
  {
    id: "proj-2",
    slug: "luxury-contemporary-bedroom-suite",
    title: "Luxury Contemporary Bedroom Suite",
    image: "/images/projects-wide/2.webp",
    heroImage: "/images/projects-wide/2.webp",
    showcaseImage: "/images/misc/l2.webp",
    introText:
      "A tranquil primary suite designed as a private sanctuary with layered ambient lighting, upholstered wall paneling, and custom walnut cabinetry.",
    headline:
      "Soft indirect lighting and rich neutral textures come together for restful luxury.",
    description:
      "We transformed an oversized primary bedroom into an intimate retreat by zoning a lounge corner, integrating concealed cove lighting, and pairing brushed bronze hardware with bespoke boucle seating.",
    location: "Upper East Side, New York",
    year: "2024",
    client: "Harrison Family Residence",
    budget: "$60K - $85K",
    serviceType: "Furniture & Decor Selection",
    tags: ["Master Suite", "Luxury", "Soft Lighting"],
    gallery: ["/images/misc/l2.webp", "/images/projects-wide/2.webp", "/images/misc/l1.webp"],
    published: true,
    metaTitle: "Luxury Contemporary Bedroom Suite | Intrio Interior Design",
    metaDescription:
      "Discover how Intrio crafted a luxury contemporary bedroom suite with layered soft lighting, bespoke cabinetry, and refined finishes.",
    updatedAt: "2025-01-20T10:00:00.000Z",
  },
  {
    id: "proj-3",
    slug: "scandinavian-inspired-kitchen-design",
    title: "Scandinavian Inspired Kitchen Design",
    image: "/images/projects-wide/3.webp",
    heroImage: "/images/projects-wide/3.webp",
    showcaseImage: "/images/misc/l3.webp",
    introText:
      "Nordic simplicity meets practical culinary flow with matte cabinetry, honed stone countertops, and warm white-oak island seating.",
    headline:
      "Bright, functional Scandinavian kitchen built for daily cooking and effortless entertaining.",
    description:
      "By opening the partition wall and introducing full-height pantry storage, the kitchen gained generous prep space and uninterrupted daylight. Integrated appliances preserve clean sightlines across the dining zone.",
    location: "Seattle, Washington",
    year: "2024",
    client: "Nordic Loft Renovation",
    budget: "$90K - $120K",
    serviceType: "Renovation & Space Planning",
    tags: ["Kitchen", "Nordic Style", "Minimalist"],
    gallery: ["/images/misc/l3.webp", "/images/projects-wide/3.webp", "/images/misc/s1.webp"],
    published: true,
    metaTitle: "Scandinavian Inspired Kitchen Design | Intrio Interior Design",
    metaDescription:
      "See Intrio's Scandinavian inspired kitchen design combining pale oak joinery, stone surfaces, and ergonomic space planning.",
    updatedAt: "2025-02-02T10:00:00.000Z",
  },
  {
    id: "proj-4",
    slug: "elegant-home-office-workspace",
    title: "Elegant Home Office Workspace",
    image: "/images/projects-wide/4.webp",
    heroImage: "/images/projects-wide/4.webp",
    showcaseImage: "/images/misc/l1.webp",
    introText:
      "An executive home study engineered for deep focus, video calls, and organized storage without sacrificing residential warmth.",
    headline:
      "Tailored workspace blending acoustic elegance, built-in shelving, and ergonomic comfort.",
    description:
      "Custom floor-to-ceiling bookshelves frame a solid walnut desk positioned for glare-free natural light. Concealed cable management and warm task lighting keep the studio polished throughout the workday.",
    location: "Chicago, Illinois",
    year: "2025",
    client: "Private Executive Study",
    budget: "$35K - $50K",
    serviceType: "Concept Development",
    tags: ["Home Office", "Productivity", "Modern"],
    gallery: ["/images/misc/l1.webp", "/images/projects-wide/4.webp", "/images/misc/l2.webp"],
    published: true,
    metaTitle: "Elegant Home Office Workspace | Intrio Interior Design",
    metaDescription:
      "Explore Intrio's modern home office design featuring built-in walnut shelving, task lighting, and calm productivity-focused layout.",
    updatedAt: "2025-02-14T10:00:00.000Z",
  },
  {
    id: "proj-5",
    slug: "warm-rustic-dining-room-concept",
    title: "Warm Rustic Dining Room Concept",
    image: "/images/projects-wide/5.webp",
    heroImage: "/images/projects-wide/5.webp",
    showcaseImage: "/images/misc/s2.webp",
    introText:
      "A welcoming dining space anchored by reclaimed timber, sculptural pendant lighting, and earthy limewash walls.",
    headline:
      "Organic timber textures and warm architectural tones designed for memorable gatherings.",
    description:
      "Balancing rustic character with refined restraint, we paired a handcrafted solid oak dining table with contemporary woven chairs and dimmable linear lighting that transitions smoothly from daytime brunch to dinner hosting.",
    location: "Los Angeles, California",
    year: "2025",
    client: "Oakwood Villa",
    budget: "$45K - $65K",
    serviceType: "Residential Interior Design",
    tags: ["Dining Area", "Rustic", "Natural Wood"],
    gallery: ["/images/misc/s2.webp", "/images/projects-wide/5.webp", "/images/misc/l3.webp"],
    published: true,
    metaTitle: "Warm Rustic Dining Room Concept | Intrio Interior Design",
    metaDescription:
      "View Intrio's warm rustic dining room concept pairing natural wood craftsmanship, earthy finishes, and bespoke lighting.",
    updatedAt: "2025-03-01T10:00:00.000Z",
  },
  {
    id: "proj-6",
    slug: "luxury-bathroom-with-marble-finish",
    title: "Luxury Bathroom With Marble Finish",
    image: "/images/projects-wide/6.webp",
    heroImage: "/images/projects-wide/6.webp",
    showcaseImage: "/images/misc/l2.webp",
    introText:
      "A spa-caliber bath suite clad in bookmatched veining marble, brushed brass fixtures, and heated limestone flooring.",
    headline:
      "Spa-inspired architectural bathroom featuring bookmatched marble and warm metallic accents.",
    description:
      "Designed to evoke a boutique wellness retreat, this bathroom integrates a freestanding soaking tub, frameless glass wet zone, floating stone vanity, and soft backlit mirrors for tranquil daily rituals.",
    location: "Miami, Florida",
    year: "2025",
    client: "Bayshore Penthouse",
    budget: "$80K - $115K",
    serviceType: "Renovation & Space Planning",
    tags: ["Bathroom", "Marble", "Premium Finish"],
    gallery: ["/images/projects-wide/6.webp", "/images/misc/l2.webp", "/images/misc/l1.webp"],
    published: true,
    metaTitle: "Luxury Bathroom With Marble Finish | Intrio Interior Design",
    metaDescription:
      "Explore Intrio's luxury marble bathroom project featuring spa-like finishes, freestanding tub, and warm brass detailing.",
    updatedAt: "2025-03-10T10:00:00.000Z",
  },
];

// Keep `projects` export for backward compatibility across existing components
export const projects: ProjectItem[] = defaultProjects;

export function getProjectSpecs(project: ProjectItem): ProjectSpec[] {
  return [
    { label: "Client", value: project.client },
    { label: "Location", value: project.location },
    { label: "Budget", value: project.budget },
    { label: "Services", value: project.serviceType },
    { label: "Year", value: project.year },
  ];
}

export function getStaticProjectBySlug(slug: string): ProjectItem | undefined {
  return defaultProjects.find((p) => p.slug === slug);
}

export function getStaticRelatedProjects(currentSlug: string): ProjectItem[] {
  return defaultProjects.filter((p) => p.slug !== currentSlug && p.published);
}
