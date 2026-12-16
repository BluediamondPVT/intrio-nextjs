import type { FaqItem } from "@/data/faq";

export interface CityLocationPageData {
  slug: string;
  city: string;
  country: string;
  heroTitle: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  neighborhoods: string[];
  specialties: Array<{ title: string; detail: string }>;
  faqs: FaqItem[];
}

export const cityLocations: CityLocationPageData[] = [
  {
    slug: "thane",
    city: "Thane",
    country: "India",
    heroTitle: "Luxury Turnkey Interior Designers in Thane",
    metaTitle:
      "Interior Designers in Thane West & Ghodbunder Road | Turnkey Homes — Intrio",
    metaDescription:
      "Top-rated residential and commercial interior design in Thane West, Hiranandani Estate, Ghodbunder Road, Majiwada, and Kolshet. Get instant 2026 cost estimates with Intrio.",
    intro:
      "Serving premium residences across Hiranandani Estate, Ghodbunder Road, Pokhran Road, Majiwada, and Kolshet with moisture-safe HDHMR modular kitchens, custom wardrobes, false ceiling lighting, and complete turnkey site handover.",
    neighborhoods: [
      "Thane West",
      "Ghodbunder Road",
      "Hiranandani Estate",
      "Majiwada",
      "Kolshet Road",
      "Pokhran Road 1 & 2",
      "Vasant Vihar",
    ],
    specialties: [
      {
        title: "High-Rise 2 BHK, 3 BHK & Jodi Flat Interiors",
        detail:
          "Space-maximizing floor-to-ceiling wardrobes, concealed mandir & bar units, and seamless open-kitchen layouts designed for Thane towers.",
      },
      {
        title: "Factory-Finish Modular Joinery & BWP Protection",
        detail:
          "Moisture-resistant HDHMR & BWP marine ply built for Konkan humidity, paired with Hettich/Blum soft-close hardware and German edge-banding.",
      },
      {
        title: "End-to-End 3D Renders, Civil & Handover",
        detail:
          "From society NOC approvals and false ceiling electrical work to custom upholstery, wallpaper, and final styling with transparent milestone pricing.",
      },
    ],
    faqs: [
      {
        id: "thane-faq-1",
        question: "What is the interior design cost for a 2 BHK or 3 BHK in Thane?",
        answer:
          "In Thane West and Ghodbunder Road, Essential Warmth modular + ceiling interiors typically start from ₹7.5L–₹10.5L for 2 BHK and ₹11.5L–₹16.5L for 3 BHK residences. Use our Cost Calculator for an instant itemized estimate.",
      },
      {
        id: "thane-faq-2",
        question: "Do you visit sites across Ghodbunder Road, Majiwada, and Kolshet?",
        answer:
          "Yes! Our nearby studio team conducts complimentary site measurements and material sample walkthroughs across all Thane East & Thane West pin codes.",
      },
    ],
  },
  {
    slug: "bhiwandi",
    city: "Bhiwandi",
    country: "India",
    heroTitle: "Trusted Interior Design & Turnkey Studio in Bhiwandi",
    metaTitle:
      "Best Interior Designers in Bhiwandi | Homes, Villas & Commercial Spaces — Intrio",
    metaDescription:
      "No.1 local interior architecture & turnkey execution studio in Bhiwandi serving Narpoli, Anjurphata, Kalyan-Bhiwandi Corridor, and Dhamankar Naka.",
    intro:
      "Trusted across Bhiwandi for residential apartments, independent bungalows, retail showrooms, and corporate offices with durable finishes, dedicated site supervision, and punctual turnkey delivery.",
    neighborhoods: [
      "Kalyan–Bhiwandi Corridor",
      "Narpoli",
      "Anjurphata",
      "Dhamankar Naka",
      "Kamatghar",
      "Padgha",
    ],
    specialties: [
      {
        title: "Independent Bungalow & Apartment Turnkey Fit-Outs",
        detail:
          "Complete layout planning, modular kitchens, pooja rooms, bedroom suites, and custom TV walls crafted to reflect family comfort.",
      },
      {
        title: "Commercial Offices & Textile Showrooms",
        detail:
          "High-impact reception desks, display lighting, acoustic director cabins, and durable commercial flooring.",
      },
      {
        title: "Local Studio Team & Transparent Pricing",
        detail:
          "Direct daily site supervision, itemized BOQ quotes with zero hidden costs, and direct post-handover support.",
      },
    ],
    faqs: [
      {
        id: "bhw-faq-1",
        question: "Can I book a free home visit in Bhiwandi before finalizing?",
        answer:
          "Yes. Book via our Contact page or floating WhatsApp button to schedule an on-site measurement and design consultation anywhere in Bhiwandi.",
      },
    ],
  },
  {
    slug: "mumbai",
    city: "Mumbai",
    country: "India",
    heroTitle: "Luxury Interior Design Studio in Mumbai",
    metaTitle: "Luxury Interior Designers in Mumbai | Residences & Offices — Intrio",
    metaDescription:
      "Turnkey apartment, sea-facing penthouse, and commercial office interior design in Mumbai. Explore transparent pricing and curated projects by Intrio.",
    intro:
      "From South Mumbai heritage residences and Bandra sea-facing apartments to BKC executive workspaces, Intrio delivers moisture-resilient, space-smart turnkey interiors built for coastal living.",
    neighborhoods: ["Bandra & Khar", "Worli & Lower Parel", "South Mumbai", "Juhu", "Powai", "BKC"],
    specialties: [
      {
        title: "Compact Luxury Space Optimization",
        detail: "Concealed storage walls, pocket partitions, and multi-functional joinery engineered for high-value Mumbai carpet areas.",
      },
      {
        title: "Coastal-Grade Materials & HDHMR",
        detail: "Monsoon-resistant marine ply, PU lacquers, anti-tarnish PVD metals, and breathable limewash wall finishes.",
      },
      {
        title: "End-to-End Society & Turnkey Mgmt",
        detail: "Complete 3D visualizations, society NOC scheduling, civil supervision, and curated soft furnishings.",
      },
    ],
    faqs: [
      {
        id: "mum-faq-1",
        question: "What is the typical turnkey interior cost per sq.ft in Mumbai?",
        answer:
          "Essential Warmth interiors typically start around ₹1,450–₹1,850/sq.ft depending on modular scope, while Signature Luxury ranges between ₹2,200–₹3,200/sq.ft. Use our Cost Calculator for an exact room-by-room breakdown.",
      },
      {
        id: "mum-faq-2",
        question: "How long does a 3 BHK interior handover take in Mumbai?",
        answer:
          "Standard turnkey completion takes 10–14 weeks from design sign-off, accounting for building society work-hour guidelines and off-site factory modular fabrication.",
      },
    ],
  },
  {
    slug: "delhi-ncr",
    city: "Delhi NCR",
    country: "India",
    heroTitle: "Bespoke Interior Architecture in Delhi NCR",
    metaTitle: "Interior Designers in Delhi NCR, Gurugram & Noida | Intrio Studio",
    metaDescription:
      "Bespoke kothi, luxury villa, DLF penthouse, and commercial interior architecture across New Delhi, Gurugram, and Noida by Intrio.",
    intro:
      "Serving South Delhi bungalows, Gurugram Golf Course Road residences, and Noida flagship workspaces with timeless stone, warm oak millwork, and dramatic architectural lighting.",
    neighborhoods: ["South Delhi", "DLF Phase 1–5", "Golf Course Road", "Vasant Vihar", "Noida Sector 44", "Greater Kailash"],
    specialties: [
      {
        title: "Large-Scale Villa & Penthouse Architecture",
        detail: "Double-height foyers, Italian marble book-matching, bespoke staircases, and formal entertainment lounges.",
      },
      {
        title: "Thermal & Acoustic Comfort Systems",
        detail: "Double-glazed acoustic zoning, VRV-integrated linear diffusers, and blackout motorized drapery.",
      },
      {
        title: "Custom Furniture Atelier",
        detail: "Artisan metal-and-timber statement tables, walk-in dressing suites, and curated gallery walls.",
      },
    ],
    faqs: [
      {
        id: "del-faq-1",
        question: "Do you handle full villa civil renovations in Gurugram & South Delhi?",
        answer:
          "Yes — from structural layout reconfigurations and electrical/HVAC rough-ins to bespoke furniture styling and landscape patio coordination.",
      },
      {
        id: "del-faq-2",
        question: "Can we inspect material samples before finalizing our Delhi NCR project?",
        answer:
          "Yes. Every project includes curated physical sample boards featuring veneers, natural marbles, fluted glass, hardware, and upholstery fabrics.",
      },
    ],
  },
  {
    slug: "bengaluru",
    city: "Bengaluru",
    country: "India",
    heroTitle: "Modern & Biophilic Interior Design in Bengaluru",
    metaTitle: "Interior Designers in Bengaluru | Smart Homes & Studios — Intrio",
    metaDescription:
      "Contemporary biophilic homes, villas, and tech-forward office interiors across Indiranagar, Koramangala, Sadashivanagar, and Whitefield.",
    intro:
      "Blending Bengaluru's indoor-outdoor greenery with warm Scandinavian minimalism, smart home automation, and precision factory-finished modular woodworking.",
    neighborhoods: ["Indiranagar", "Koramangala", "Sadashivanagar", "Whitefield", "Jayanagar", "Hebbal"],
    specialties: [
      {
        title: "Biophilic Indoor-Outdoor Living",
        detail: "Balcony deck lounges, skylight courtyards, natural cane, terracotta textures, and effortless air-flow layouts.",
      },
      {
        title: "Smart Home & Study Integration",
        detail: "Ergonomic home offices, concealed cable channels, app-controlled warm dimming, and automated climate scenes.",
      },
      {
        title: "Precision German-Machined Joinery",
        detail: "Laser edge-banded modular kitchens and floor-to-ceiling wardrobes delivered with rapid on-site assembly.",
      },
    ],
    faqs: [
      {
        id: "blr-faq-1",
        question: "Do you take up remote NRI homeowner projects in Bengaluru?",
        answer:
          "Yes. We provide weekly high-resolution site progress walkthroughs, digital approvals, milestone tracking, and complete turnkey key-handover for overseas owners.",
      },
      {
        id: "blr-faq-2",
        question: "Are smart lighting and home automation included in your design scope?",
        answer:
          "Yes, we design and integrate scene-based LED coves, magnetic tracks, smart switches, and motorized blinds seamlessly into the ceiling and electrical drawings.",
      },
    ],
  },
  {
    slug: "dubai",
    city: "Dubai",
    country: "UAE",
    heroTitle: "Contemporary Luxury Interiors in Dubai",
    metaTitle: "Luxury Interior Design Studio in Dubai | Villas & Penthouses — Intrio",
    metaDescription:
      "Architectural villa fit-outs, Downtown penthouse interiors, and boutique hospitality design in Dubai by Intrio Studio.",
    intro:
      "Crafting serene, hospitality-inspired residences and flagship commercial spaces across Downtown Dubai, Palm Jumeirah, and Dubai Hills with refined stone and sculptural lighting.",
    neighborhoods: ["Downtown Dubai", "Palm Jumeirah", "Dubai Hills Estate", "Dubai Marina", "Business Bay", "DIFC"],
    specialties: [
      {
        title: "Hotel-Grade Suites & Formal Lounges",
        detail: "Travertine walls, recessed architectural coves, custom headboards, and bespoke walk-in closets.",
      },
      {
        title: "Boutique F&B and Executive Offices",
        detail: "Hospitality ergonomics, acoustic ceiling treatments, and signature brand arrival receptions.",
      },
      {
        title: "Full 3D Visualization Before Fit-Out",
        detail: "Photorealistic day-and-night lighting renders for fast authority and developer approvals.",
      },
    ],
    faqs: [
      {
        id: "dxb-faq-1",
        question: "Do you provide remote 3D interior design packages alongside turnkey fit-outs?",
        answer:
          "Yes — we offer both full turnkey delivery and complete 3D concept + technical tender drawing packages ready for local contractors.",
      },
    ],
  },
  {
    slug: "new-york",
    city: "New York",
    country: "United States",
    heroTitle: "Architectural Interior Design in New York",
    metaTitle: "Interior Design Studio in New York | Manhattan & Brooklyn — Intrio",
    metaDescription:
      "Minimalist loft transformations, Tribeca penthouses, and tailored commercial workspaces in New York City by Intrio.",
    intro:
      "Designing calm, light-filled Manhattan apartments, Brooklyn brownstones, and boutique studios with tactile linen upholstery, warm oak millwork, and museum-grade lighting.",
    neighborhoods: ["Tribeca", "SoHo", "Upper East Side", "Brooklyn Heights", "Chelsea", "Midtown"],
    specialties: [
      {
        title: "Pre-War & Loft Spatial Reconfiguration",
        detail: "Opening sightlines while preserving architectural molding, acoustic insulation, and bespoke built-ins.",
      },
      {
        title: "Bespoke Furniture & Gallery Curation",
        detail: "Sourcing heirloom-quality seating, custom cabinetry, natural stone islands, and fine art placement.",
      },
      {
        title: "White-Glove Styling & Installation",
        detail: "Coordinated receiving, white-glove delivery, window treatments, and final photographic styling.",
      },
    ],
    faqs: [
      {
        id: "nyc-faq-1",
        question: "Can Intrio work alongside our NYC general contractor or architect?",
        answer:
          "Yes. We collaborate seamlessly with GC teams, delivering full millwork elevations, finish schedules, and site coordination.",
      },
    ],
  },
  {
    slug: "london",
    city: "London",
    country: "United Kingdom",
    heroTitle: "Timeless Residential & Commercial Design in London",
    metaTitle: "Interior Designers in London | Kensington, Chelsea & Mayfair — Intrio",
    metaDescription:
      "Refined townhouse renovations, Kensington residences, and boutique workplaces in London crafted by Intrio Interior Design.",
    intro:
      "Uniting classic architectural proportion with warm contemporary minimalism across London townhouses, riverside apartments, and boutique design-led offices.",
    neighborhoods: ["Kensington", "Chelsea", "Mayfair", "Notting Hill", "Marylebone", "Shoreditch"],
    specialties: [
      {
        title: "Heritage Period Townhouse Interiors",
        detail: "Pairing bespoke joinery and warm brass accents alongside preserved cornicing and herringbone timber.",
      },
      {
        title: "Lighting & Tactile Material Layering",
        detail: "Warm 2700K architectural lighting layered with bouclé textiles, smoked oak, and honed limestone.",
      },
      {
        title: "End-to-End FF&E Procurement",
        detail: "Curated European furniture sourcing, custom drapery tailoring, and seamless installation.",
      },
    ],
    faqs: [
      {
        id: "lon-faq-1",
        question: "How do I start a consultation for a London property?",
        answer:
          "Share your floor plan via our Cost Calculator or Contact form, and our studio director will arrange a private discovery call within 24 hours.",
      },
    ],
  },
];

export function getCityLocationBySlug(
  citySlug: string
): CityLocationPageData | undefined {
  return cityLocations.find((c) => c.slug === citySlug);
}
