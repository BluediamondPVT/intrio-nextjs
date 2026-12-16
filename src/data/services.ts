export interface ServiceSolution {
  num: string;
  title: string;
  desc: string;
}

export interface ServiceItem {
  id?: string;
  slug: string;
  title: string;
  image: string;
  landscapeImage: string;
  shortDesc: string;
  bannerDesc: string;
  whatWeDoHeading: string;
  whatWeDoBody: string;
  highlights: string[];
  solutions: ServiceSolution[];
  whyChooseUs: string[];
  showcaseImage: string;
  metaTitle: string;
  metaDescription: string;
  published?: boolean;
  order?: number;
}

export const homeServices: ServiceItem[] = [
  {
    slug: "furniture-decor-selection",
    title: "Furniture & Decor Selection",
    image: "/images/services/3.webp",
    landscapeImage: "/images/services-landscape/3.webp",
    shortDesc:
      "Curated pieces, bespoke furnishings, and thoughtful accents tailored to elevate your space.",
    bannerDesc:
      "Bespoke furniture curation, lighting, textiles, and decorative styling tailored to your architecture and everyday comfort.",
    whatWeDoHeading:
      "Create Beautiful Spaces with Carefully Curated Furniture & Decor",
    whatWeDoBody:
      "Selecting furniture and decorative elements can be overwhelming. Our Furniture & Decor Selection service simplifies the process by helping you choose pieces that perfectly complement your lifestyle, architectural style, and functional requirements. From statement furniture and lighting fixtures to artwork, rugs, and accessories, we curate every detail to ensure your space feels cohesive, elegant, and uniquely yours.",
    highlights: [
      "Personalized furniture sourcing",
      "Decor styling & curation",
      "Color and material selection",
      "Space planning consultation",
      "Budget-conscious recommendations",
      "Vendor coordination",
    ],
    solutions: [
      {
        num: "01",
        title: "Furniture Selection",
        desc: "Carefully curated furniture pieces that combine comfort, functionality, and timeless design.",
      },
      {
        num: "02",
        title: "Color & Material Curation",
        desc: "Harmonious combinations of colors, fabrics, textures, and finishes to elevate your interior.",
      },
      {
        num: "03",
        title: "Lighting & Accessories",
        desc: "Thoughtfully selected lighting, artwork, rugs, and decorative accents that complete the space.",
      },
      {
        num: "04",
        title: "Space Planning",
        desc: "Strategic furniture layouts that maximize flow, comfort, and functionality throughout the room.",
      },
      {
        num: "05",
        title: "Vendor Sourcing",
        desc: "Access to trusted suppliers and premium brands to ensure quality, value, and reliability.",
      },
      {
        num: "06",
        title: "Final Styling",
        desc: "Professional styling and finishing touches that create a polished, cohesive, and inviting atmosphere.",
      },
    ],
    whyChooseUs: [
      "Save time and avoid costly purchasing mistakes",
      "Access trusted furniture and decor suppliers",
      "Create a cohesive and professionally designed look",
      "Optimize comfort and functionality",
      "Achieve a timeless and personalized interior",
    ],
    showcaseImage: "/images/misc/l2.webp",
    metaTitle: "Furniture & Decor Selection Service | Intrio Interior Design",
    metaDescription:
      "Professional furniture sourcing, material curation, lighting selection, and final interior styling by Intrio Studio.",
  },
  {
    slug: "concept-development",
    title: "Concept Development",
    image: "/images/services/4.webp",
    landscapeImage: "/images/services-landscape/4.webp",
    shortDesc:
      "Cohesive mood boards, color palettes, and material direction shaped around your lifestyle.",
    bannerDesc:
      "Architectural mood boards, spatial storytelling, and tactile material direction before a single wall or piece is ordered.",
    whatWeDoHeading:
      "Shape a Clear Aesthetic Direction Before Execution Begins",
    whatWeDoBody:
      "Great interiors begin with an unmistakable visual concept. Our Concept Development service translates your aspirations, architectural constraints, and daily routines into cohesive mood boards, bespoke color palettes, and material samples so every downstream decision stays aligned and intentional.",
    highlights: [
      "Custom architectural mood boards",
      "Color psychology & palette mapping",
      "Physical stone, wood & fabric boards",
      "Architectural focal point direction",
      "Design brief & style alignment",
      "Fixture & finish specification",
    ],
    solutions: [
      {
        num: "01",
        title: "Discovery & Brief",
        desc: "Deep dive into lifestyle habits, architectural bones, and aesthetic inspiration.",
      },
      {
        num: "02",
        title: "Mood Boards",
        desc: "Visual storytelling boards uniting form, tone, silhouette, and atmosphere.",
      },
      {
        num: "03",
        title: "Material & Finish Palettes",
        desc: "Tactile pairing of natural timbers, stone slabs, metals, and woven textiles.",
      },
      {
        num: "04",
        title: "Spatial Zoning Concept",
        desc: "Early flow diagrams defining how rooms connect, transition, and perform.",
      },
      {
        num: "05",
        title: "Lighting Direction",
        desc: "Conceptual layering of ambient, architectural, and statement decorative lighting.",
      },
      {
        num: "06",
        title: "Presentation Deck",
        desc: "Clear visual roadmap ready for budgeting, contractor bidding, or 3D rendering.",
      },
    ],
    whyChooseUs: [
      "Eliminate guesswork before purchasing or construction",
      "Ensure every room shares one cohesive design language",
      "Review real material samples under your natural light",
      "Keep contractors and vendors aligned to one vision",
      "Balance timeless style with practical durability",
    ],
    showcaseImage: "/images/misc/l1.webp",
    metaTitle: "Interior Concept Development & Mood Boards | Intrio Studio",
    metaDescription:
      "Cohesive interior concept development, custom mood boards, color palettes, and material specification by Intrio.",
  },
  {
    slug: "renovation-space-planning",
    title: "Renovation & Space Planning",
    image: "/images/services/5.webp",
    landscapeImage: "/images/services-landscape/5.webp",
    shortDesc:
      "Functional layouts and architectural renovations that optimize flow, light, and usability.",
    bannerDesc:
      "Smart floor-plan reconfigurations, custom millwork, and full renovation management built around comfort and light.",
    whatWeDoHeading:
      "Reimagine Your Floor Plan for Better Flow, Light, and Everyday Utility",
    whatWeDoBody:
      "Renovating an existing home or commercial unit requires balancing structural possibilities with daily comfort. We rework awkward layouts, open sightlines, integrate concealed storage, and coordinate directly with contractors and architects from demolition through final inspection.",
    highlights: [
      "2D/3D architectural floor-plan optimization",
      "Kitchen & bath layout engineering",
      "Custom millwork & built-in cabinetry",
      "Lighting & electrical layout plans",
      "Finish schedule documentation",
      "Contractor & site coordination",
    ],
    solutions: [
      {
        num: "01",
        title: "Site Audit & Measurements",
        desc: "Accurate spatial analysis evaluating daylight, structural walls, and plumbing zones.",
      },
      {
        num: "02",
        title: "Layout Reconfiguration",
        desc: "Multiple floor-plan options maximizing usable square footage and circulation.",
      },
      {
        num: "03",
        title: "Custom Joinery Design",
        desc: "Detailed elevations for kitchens, wardrobes, media walls, and concealed storage.",
      },
      {
        num: "04",
        title: "Technical Drawings",
        desc: "Clear reflected ceiling, lighting, tile, and finish schedules for builders.",
      },
      {
        num: "05",
        title: "Contractor Coordination",
        desc: "Ongoing site walkthroughs and design clarifications to protect build quality.",
      },
      {
        num: "06",
        title: "Quality Sign-Off",
        desc: "Detailed punch-list review ensuring every reveal, trim, and fixture meets spec.",
      },
    ],
    whyChooseUs: [
      "Unlock hidden space without expanding your footprint",
      "Prevent expensive construction rework with clear drawings",
      "Increase long-term property value and livability",
      "Seamless coordination between designers and builders",
      "Timeless architectural detailing built to last",
    ],
    showcaseImage: "/images/misc/l3.webp",
    metaTitle: "Renovation & Space Planning Services | Intrio Interior Design",
    metaDescription:
      "Architectural space planning, floor-plan optimization, custom millwork, and renovation coordination by Intrio.",
  },
  {
    slug: "visual-design-rendering",
    title: "Visual Design Rendering",
    image: "/images/services/6.webp",
    landscapeImage: "/images/services-landscape/6.webp",
    shortDesc:
      "Photorealistic 3D visualizations so you can experience every detail before execution.",
    bannerDesc:
      "True-to-scale photorealistic 3D interior renderings that preview lighting, textures, and furniture proportions with precision.",
    whatWeDoHeading:
      "Experience Your Completed Space in Photorealistic 3D Before Building",
    whatWeDoBody:
      "Flat drawings rarely capture how sunlight hits brushed oak or how warm evening lamps transform stone walls. Our Visual Design Rendering service builds accurate 3D architectural models with real-world materials and lighting simulations so you can approve every detail with complete confidence.",
    highlights: [
      "Photorealistic 3D perspective views",
      "Daylight & evening lighting studies",
      "Accurate furniture scale & proportion",
      "Side-by-side finish comparisons",
      "High-resolution presentation stills",
      "Fast revision turnaround",
    ],
    solutions: [
      {
        num: "01",
        title: "3D Spatial Modeling",
        desc: "Millimeter-accurate architectural geometry built from your CAD or measured floor plan.",
      },
      {
        num: "02",
        title: "Material & Texture Mapping",
        desc: "Physically based wood grains, marble veining, fabrics, and metallic sheen.",
      },
      {
        num: "03",
        title: "Lighting Simulation",
        desc: "Natural sun angles and layered artificial fixtures tested across day and night.",
      },
      {
        num: "04",
        title: "Option Comparisons",
        desc: "Compare island finishes, paint tones, or sofa silhouettes before ordering.",
      },
      {
        num: "05",
        title: "Camera Walkthrough Views",
        desc: "Eye-level viewpoints showing true sightlines between connected rooms.",
      },
      {
        num: "06",
        title: "Build-Ready Visual Reference",
        desc: "Visual benchmarks that keep contractors and clients 100% aligned.",
      },
    ],
    whyChooseUs: [
      "Spot proportion or color issues before spending on materials",
      "Compare multiple design options risk-free",
      "Give stakeholders and contractors crystal-clear clarity",
      "Accurate lighting previews for cozy, balanced ambiance",
      "Streamlined sign-off and faster project execution",
    ],
    showcaseImage: "/images/misc/s1.webp",
    metaTitle: "3D Visual Design Rendering & Interior Visualization | Intrio",
    metaDescription:
      "Photorealistic 3D interior design rendering, lighting simulations, and material previews by Intrio Studio.",
  },
  {
    slug: "residential-interior-design",
    title: "Residential Interior Design",
    image: "/images/services/1.webp",
    landscapeImage: "/images/services-landscape/1.webp",
    shortDesc:
      "Warm, inviting private residences crafted for comfort, personality, and timeless style.",
    bannerDesc:
      "End-to-end residential interior design for apartments, villas, and private homes tailored around how you truly live.",
    whatWeDoHeading:
      "Turnkey Residential Interiors Designed for Comfort, Warmth, and Character",
    whatWeDoBody:
      "Your home should feel effortlessly welcoming from the moment you step inside. Our Residential Interior Design service handles every phase—from architectural layout and kitchen millwork to custom drapery, art placement, and final styling—creating homes that feel deeply personal and quietly timeless.",
    highlights: [
      "Full-home spatial & interior design",
      "Living, kitchen, bedroom & bath suites",
      "Bespoke cabinetry & built-ins",
      "Turnkey procurement & installation",
      "Acoustic & daylight optimization",
      "White-glove final styling",
    ],
    solutions: [
      {
        num: "01",
        title: "Living & Entertaining Zones",
        desc: "Inviting layouts designed for conversation, lounging, and natural light.",
      },
      {
        num: "02",
        title: "Bespoke Kitchens & Dining",
        desc: "Ergonomic prep zones paired with tactile stone, timber, and warm hardware.",
      },
      {
        num: "03",
        title: "Primary Bedroom Retreats",
        desc: "Restful sanctuaries with layered textiles, quiet acoustics, and soft lighting.",
      },
      {
        num: "04",
        title: "Spa-Inspired Bathrooms",
        desc: "Refined stone vanities, custom mirrors, and calming wet-zone layouts.",
      },
      {
        num: "05",
        title: "Procurement & Delivery",
        desc: "Complete order tracking, inspection, and coordinated white-glove placement.",
      },
      {
        num: "06",
        title: "Move-In Ready Styling",
        desc: "Artwork, bedding, ceramics, and greenery curated down to the last detail.",
      },
    ],
    whyChooseUs: [
      "Single dedicated team from initial sketch to move-in day",
      "Spaces tailored to family routines and entertaining style",
      "Transparent budgets and milestone schedules",
      "Durable, elevated materials that age gracefully",
      "Cohesive flow across every floor and room",
    ],
    showcaseImage: "/images/misc/s2.webp",
    metaTitle: "Residential Interior Design Studio | Intrio",
    metaDescription:
      "Bespoke residential interior design for luxury homes, penthouses, and apartments by Intrio Studio.",
  },
  {
    slug: "commercial-interior-design",
    title: "Commercial Interior Design",
    image: "/images/services/2.webp",
    landscapeImage: "/images/services-landscape/2.webp",
    shortDesc:
      "Inspiring offices, hospitality venues, and retail spaces built for brand impact.",
    bannerDesc:
      "Strategic commercial interiors for modern offices, boutique hospitality, and flagship retail built for brand experience and workflow.",
    whatWeDoHeading:
      "Elevate Brand Experience & Productivity Through Commercial Design",
    whatWeDoBody:
      "A commercial space communicates your brand before a single word is spoken. We design high-performing workplaces, boutique hospitality lounges, and flagship retail stores that balance memorable visual identity, acoustic comfort, durability, and smooth guest or team circulation.",
    highlights: [
      "Brand-aligned spatial storytelling",
      "Workplace & studio ergonomics",
      "Boutique hospitality & retail design",
      "Commercial-grade material specification",
      "Acoustic zoning & lighting control",
      "Turnkey vendor & contractor coordination",
    ],
    solutions: [
      {
        num: "01",
        title: "Brand Space Translation",
        desc: "Translating brand identity into architectural textures, signage, and arrival moments.",
      },
      {
        num: "02",
        title: "Workflow & Circulation Planning",
        desc: "Layouts that support collaboration, focus zones, and intuitive customer flow.",
      },
      {
        num: "03",
        title: "High-Traffic Durability",
        desc: "Commercial-rated flooring, upholstery, and finishes built for heavy daily use.",
      },
      {
        num: "04",
        title: "Acoustic & Lighting Design",
        desc: "Layered lighting and sound absorption that make busy spaces feel calm.",
      },
      {
        num: "05",
        title: "Custom Reception & Display",
        desc: "Bespoke millwork desks, shelving, and focal installations that stand out.",
      },
      {
        num: "06",
        title: "On-Schedule Handover",
        desc: "Tight coordination with contractors to hit launch dates without compromise.",
      },
    ],
    whyChooseUs: [
      "Memorable spaces that strengthen client & customer trust",
      "Higher team comfort, focus, and workplace satisfaction",
      "Code-conscious, commercial-grade specifications",
      "Clear milestone management for on-time openings",
      "Turnkey execution from concept through launch styling",
    ],
    showcaseImage: "/images/misc/l2.webp",
    metaTitle: "Commercial & Office Interior Design | Intrio Studio",
    metaDescription:
      "Strategic commercial interior design for offices, hospitality venues, and retail spaces by Intrio Studio.",
  },
];

// Matches exact 3x2 grid order from services page
export const servicesGrid: ServiceItem[] = [
  homeServices[0],
  homeServices[1],
  homeServices[2],
  homeServices[4],
  homeServices[3],
  homeServices[5],
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return homeServices.find((service) => service.slug === slug);
}
