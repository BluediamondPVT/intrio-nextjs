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
    slug: "hiranandani-thane-wooden-flooring-living",
    title: "Hiranandani Estate 3 BHK Living & Wooden Flooring",
    image: "/images/projects-wide/1.webp",
    heroImage: "/images/slider/1.webp",
    showcaseImage: "/images/misc/s1.webp",
    beforeImage: "/images/misc/l1.webp",
    introText:
      "A sunlit 3 BHK residence in Hiranandani Estate, Thane West transformed with 100% waterproof herringbone SPC wood flooring, concealed cove ceilings, and custom walnut joinery.",
    headline:
      "Seamless waterproof wooden flooring and warm fluted panelling crafted for an active Thane West family.",
    description:
      "The homeowners loved warm timber floors but worried about monsoon wet-mopping near the balcony. We laid high-density 6mm waterproof SPC planks right over the existing tiles, framed the TV wall in fluted teak louvers with diffused cove light, and balanced acoustic warmth without breaking a single floor tile.",
    location: "Hiranandani Estate, Thane West",
    year: "2026",
    client: "Private Residence — Rodas Enclave",
    budget: "₹12.5L – ₹15L",
    serviceType: "Wooden & SPC Flooring",
    tags: ["Thane West", "Wooden Flooring", "Turnkey 3 BHK"],
    gallery: [
      "/images/misc/l1.webp",
      "/images/misc/l2.webp",
      "/images/misc/l3.webp",
    ],
    published: true,
    metaTitle:
      "Hiranandani Estate Thane Wooden Flooring & 3 BHK Living | Eagle Interior Wala",
    metaDescription:
      "See how Eagle Interior Wala transformed a 3 BHK in Hiranandani Estate, Thane West using waterproof SPC wooden flooring, fluted panels, and warm lighting.",
    updatedAt: "2026-03-10T10:00:00.000Z",
  },
  {
    id: "proj-2",
    slug: "narpoli-bhiwandi-stretch-ceiling-master-suite",
    title: "Narpoli Residence Backlit Stretch Ceiling & Suite",
    image: "/images/projects-wide/2.webp",
    heroImage: "/images/projects-wide/2.webp",
    showcaseImage: "/images/misc/s2.webp",
    beforeImage: "/images/misc/l2.webp",
    introText:
      "An executive master suite in Narpoli, Bhiwandi featuring a glare-free backlit translucent stretch ceiling, upholstered headboard wall, and floor-to-ceiling wardrobes.",
    headline:
      "Architectural skylight stretch ceiling and tailored suite storage finished in record turnaround time.",
    description:
      "Instead of heavy gypsum bulkheads that lower ceiling height, our installation crew mounted sleek recessed aluminum tracks and a German translucent stretch membrane lit by dimmable 3000K–4500K LED strips—giving an even daylight glow by morning and hotel ambience at night.",
    location: "Narpoli, Bhiwandi",
    year: "2026",
    client: "Private Bungalow — Narpoli",
    budget: "₹6.5L – ₹8.5L",
    serviceType: "Stretch Ceilings",
    tags: ["Bhiwandi", "Stretch Ceiling", "Master Suite"],
    gallery: [
      "/images/misc/l2.webp",
      "/images/misc/l1.webp",
      "/images/misc/l3.webp",
    ],
    published: true,
    metaTitle:
      "Narpoli Bhiwandi Stretch Ceiling & Bedroom Interior | Eagle Interior Wala",
    metaDescription:
      "Explore Eagle Interior Wala's Narpoli, Bhiwandi master bedroom project combining translucent backlit stretch ceilings and sleek wardrobes.",
    updatedAt: "2026-03-18T10:00:00.000Z",
  },
  {
    id: "proj-3",
    slug: "ghodbunder-road-modular-kitchen-dining",
    title: "Ghodbunder Road Waterproof Modular Kitchen",
    image: "/images/projects-wide/3.webp",
    heroImage: "/images/projects-wide/3.webp",
    showcaseImage: "/images/misc/c1.webp",
    beforeImage: "/images/misc/l3.webp",
    introText:
      "A high-utility parallel modular kitchen on Ghodbunder Road, Thane built with IS-710 BWP marine ply, HDHMR matte shutters, quartz counters, and concealed chimney ducting.",
    headline:
      "Ergonomic Indian kitchen engineered for heavy daily cooking with zero dead corners.",
    description:
      "To handle Mumbai monsoon humidity and continuous cooking steam, we engineered sink carcasses out of waterproof BWP marine ply and upper cabinets from satin matte HDHMR. Blum corner pull-outs, tall pantry units, and warm under-cabinet profile lighting keep prep counters spotless.",
    location: "Ghodbunder Road, Thane",
    year: "2026",
    client: "Private 2 BHK Residence",
    budget: "₹3.8L – ₹5.2L",
    serviceType: "Modular Kitchens & Wardrobes",
    tags: ["Thane West", "Modular Kitchen", "Waterproof BWP"],
    gallery: [
      "/images/misc/l3.webp",
      "/images/misc/l1.webp",
      "/images/misc/l2.webp",
    ],
    published: true,
    metaTitle:
      "Ghodbunder Road Thane Modular Kitchen Design | Eagle Interior Wala",
    metaDescription:
      "BWP waterproof modular kitchen with quartz counters and tall pantry units designed on Ghodbunder Road, Thane by Eagle Interior Wala.",
    updatedAt: "2026-03-22T10:00:00.000Z",
  },
  {
    id: "proj-4",
    slug: "bhiwandi-corporate-showroom-epoxy-3d",
    title: "Bhiwandi Flagship Office & Epoxy 3D Lounge",
    image: "/images/projects-wide/4.webp",
    heroImage: "/images/projects-wide/4.webp",
    showcaseImage: "/images/misc/c2.webp",
    introText:
      "A crisp reception lobby and director cabin in the Kalyan–Bhiwandi corridor featuring seamless pearl-metallic epoxy flooring, custom acoustic panels, and 3D branding murals.",
    headline:
      "Seamless metallic epoxy floor and statement executive workspace near Anjurphata.",
    description:
      "Heavy showroom footfall dulls standard tiles fast. We ground and primed the concrete slab and poured a jointless bronze-and-pearl metallic epoxy resin coat sealed under anti-scratch aliphatic PU—paired with acoustic wall louvers and glossy ceiling panels.",
    location: "Anjurphata, Bhiwandi",
    year: "2025",
    client: "Commercial Textile Studio",
    budget: "₹9L – ₹12L",
    serviceType: "Epoxy 3D & Metallic Flooring",
    tags: ["Bhiwandi", "Epoxy 3D Flooring", "Commercial"],
    gallery: [
      "/images/misc/l1.webp",
      "/images/misc/l2.webp",
      "/images/misc/l3.webp",
    ],
    published: true,
    metaTitle:
      "Bhiwandi Commercial Office & Metallic Epoxy Flooring | Eagle Interior Wala",
    metaDescription:
      "Jointless metallic epoxy flooring and turnkey executive office design in Bhiwandi by Eagle Interior Wala (Eagle 3D Flooring).",
    updatedAt: "2026-01-12T10:00:00.000Z",
  },
  {
    id: "proj-5",
    slug: "majiwada-thane-3d-wallpaper-dining-suite",
    title: "Majiwada Thane Seamless 3D Wallpaper & Dining",
    image: "/images/projects-wide/5.webp",
    heroImage: "/images/projects-wide/5.webp",
    showcaseImage: "/images/misc/c3.webp",
    introText:
      "A contemporary dining and foyer revamp in Majiwada, Thane combining a custom-scaled tropical 3D wallpaper mural, warm oak dining table, and WPC louver framing.",
    headline:
      "Warm custom mural backdrop turning an empty Majiwada wall into the heart of the home.",
    description:
      "Before putting furniture in place, we rendered photoreal wall-mural mockups directly over photos of the client's flat. Printed in one seamless washable canvas panel and bordered by champagne brass strips, the dining corner came alive in under 48 hours.",
    location: "Majiwada, Thane West",
    year: "2025",
    client: "Lodha Majiwada Residence",
    budget: "₹2.4L – ₹3.5L",
    serviceType: "3D Custom Wallpapers & Murals",
    tags: ["Thane West", "3D Wallpaper", "Dining Makeover"],
    gallery: [
      "/images/misc/l2.webp",
      "/images/misc/l3.webp",
      "/images/misc/l1.webp",
    ],
    published: true,
    metaTitle:
      "Majiwada Thane 3D Custom Wallpaper & Dining Redesign | Eagle Interior Wala",
    metaDescription:
      "Seamless custom 3D wallpaper mural and WPC louver wall transformation in Majiwada, Thane West by Eagle Interior Wala.",
    updatedAt: "2025-11-28T10:00:00.000Z",
  },
  {
    id: "proj-6",
    slug: "kolshet-thane-turnkey-spa-bath-3d-epoxy",
    title: "Kolshet Thane Turnkey Residence & Gloss 3D Floor",
    image: "/images/projects-wide/6.webp",
    heroImage: "/images/projects-wide/6.webp",
    showcaseImage: "/images/misc/w1.webp",
    introText:
      "A complete turnkey 2 BHK interior and waterproof resin-coated spa bathroom finish on Kolshet Road, Thane delivered with full false ceilings, wardrobes, and ambient lighting.",
    headline:
      "Moisture-proof surfaces, translucent ceilings, and serene turnkey comfort on Kolshet Road.",
    description:
      "Delivered from bare builder possession to move-in keys within 10 weeks, this Kolshet residence unites soft-close matte wardrobes, subtle wooden SPC bedrooms, and a joint-free marble-effect resin bath zone that cleans in minutes.",
    location: "Kolshet Road, Thane West",
    year: "2026",
    client: "Private Family — Kolshet",
    budget: "₹10.5L – ₹13L",
    serviceType: "Turnkey Home & Office Interiors",
    tags: ["Thane West", "Turnkey 2 BHK", "Epoxy 3D Flooring"],
    gallery: [
      "/images/misc/l3.webp",
      "/images/misc/l2.webp",
      "/images/misc/l1.webp",
    ],
    published: true,
    metaTitle:
      "Kolshet Road Thane Turnkey 2 BHK Interior | Eagle Interior Wala",
    metaDescription:
      "Full 2 BHK turnkey interior transformation on Kolshet Road, Thane by Eagle Interior Wala with SPC flooring, wardrobes, and resin surfaces.",
    updatedAt: "2026-02-19T10:00:00.000Z",
  },
];

export function getProjectSpecs(project: ProjectItem): ProjectSpec[] {
  return [
    { label: "Location", value: project.location },
    { label: "Year", value: project.year },
    { label: "Client", value: project.client },
    { label: "Budget", value: project.budget },
    { label: "Service", value: project.serviceType },
  ];
}
