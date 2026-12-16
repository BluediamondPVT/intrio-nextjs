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
    country: "Maharashtra, India",
    heroTitle: "Luxury Turnkey Interior Designers in Thane",
    metaTitle:
      "Interior Designers in Thane West & Ghodbunder Road | Eagle Interior Wala",
    metaDescription:
      "4.9★ Rated (129+ Google Reviews) interior studio serving Thane West, Hiranandani Estate, Ghodbunder Road, Majiwada & Kolshet — turnkey homes, wooden/SPC flooring, 3D wallpapers & stretch ceilings.",
    intro:
      "Serving premium towers across Hiranandani Estate, Ghodbunder Road, Pokhran Road, Majiwada, and Kolshet with moisture-safe HDHMR modular kitchens, waterproof SPC wooden flooring, stretch ceilings, and full turnkey interior handover.",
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
        title: "2 BHK, 3 BHK & Jodi Flat Turnkey Interiors",
        detail:
          "Floor-to-ceiling wardrobes, BWP waterproof modular kitchens, concealed TV & bar units, and warm cove ceilings tailored for Thane high-rises.",
      },
      {
        title: "Monsoon-Proof SPC Flooring & Stretch Ceilings",
        detail:
          "Zero-demolition wooden & SPC floors installed over existing tiles plus backlit translucent ceilings finished in 1–2 days.",
      },
      {
        title: "15 Mins From Our Chamunda Complex Display",
        detail:
          "Complimentary site measurements across Thane West and physical material sample walkthroughs right at your flat.",
      },
    ],
    faqs: [
      {
        id: "thane-faq-1",
        question: "What is the interior design cost for a 2 BHK or 3 BHK in Thane?",
        answer:
          "In Thane West and Ghodbunder Road, Essential Warmth modular + ceiling interiors typically start from ₹7.5L–₹10.5L for 2 BHK and ₹12.5L–₹16.5L for 3 BHK residences. Use our Cost Calculator for an instant itemized budget.",
      },
      {
        id: "thane-faq-2",
        question: "Do you visit sites across Ghodbunder Road, Majiwada, and Kolshet?",
        answer:
          "Yes! Our nearby studio team conducts complimentary site measurements and catalog walkthroughs across all Thane East & Thane West societies.",
      },
    ],
  },
  {
    slug: "bhiwandi",
    city: "Bhiwandi",
    country: "Maharashtra, India",
    heroTitle: "No.1 Interior, 3D Flooring & Ceiling Studio in Bhiwandi",
    metaTitle:
      "Best Interior Designers & 3D Flooring in Bhiwandi | Eagle Interior Wala",
    metaDescription:
      "4.9★ Rated (129+ Google Reviews) at Chamunda Complex, Narpoli, Bhiwandi — modular interiors, epoxy 3D flooring, stretch ceilings, 3D wallpapers & wooden flooring.",
    intro:
      "Headquartered at Chamunda Complex, Narpoli Gaon, Bhiwandi (formerly famous as Eagle 3D Flooring with 129+ Google reviews), we execute turnkey residential apartments, bungalows, retail showrooms, and corporate offices across Bhiwandi.",
    neighborhoods: [
      "Narpoli Gaon",
      "Kalyan–Bhiwandi Corridor",
      "Anjurphata",
      "Dhamankar Naka",
      "Kamatghar",
      "Padgha",
    ],
    specialties: [
      {
        title: "Epoxy 3D Flooring, Stretch Ceilings & 3D Murals",
        detail:
          "Our Chamunda Complex display showroom showcases live seamless 3D floors, backlit stretch ceilings, and washable custom wall murals.",
      },
      {
        title: "Independent Bungalow & Apartment Turnkey Fit-Outs",
        detail:
          "Complete layout planning, BWP modular kitchens, pooja units, bedroom suites, and custom TV walls with daily site supervision.",
      },
      {
        title: "Commercial Offices & Showroom Fit-Outs",
        detail:
          "Metallic epoxy lobbies, acoustic panels, branded wallpapers, and crisp LED ceilings for Bhiwandi business owners.",
      },
    ],
    faqs: [
      {
        id: "bhw-faq-1",
        question: "Where is your Bhiwandi experience showroom located?",
        answer:
          "Visit us at Chamunda Complex, Narpoli Gaon, Narpoli, Bhiwandi, Maharashtra 421305, or call +91 81800 11030 for a home site visit.",
      },
    ],
  },
  {
    slug: "kalyan-dombivli",
    city: "Kalyan & Dombivli",
    country: "Maharashtra, India",
    heroTitle: "Interior Designers & Modular Experts in Kalyan–Dombivli",
    metaTitle:
      "Interior Designers in Kalyan & Dombivli | Modular Kitchen & Flooring — Eagle Interior Wala",
    metaDescription:
      "Turnkey flat interiors, BWP modular kitchens, waterproof SPC wooden flooring, and custom 3D wallpapers across Kalyan West, Khadakpada & Palava Dombivli.",
    intro:
      "Just off the Kalyan–Bhiwandi corridor, we bring fast, reliable turnkey flat interiors, waterproof kitchens, and zero-dust SPC wooden flooring to Khadakpada, Kalyan West, and Palava Dombivli townships.",
    neighborhoods: [
      "Khadakpada, Kalyan West",
      "Kalyan–Shil Road",
      "Palava City, Dombivli",
      "Thakurli",
      "Adharwadi",
    ],
    specialties: [
      {
        title: "Township 1 BHK, 2 BHK & 3 BHK Packages",
        detail:
          "Quick 6–10 week execution designed around compact modern layouts, loft storage, and study nooks.",
      },
      {
        title: "Waterproof Flooring & Custom Wall Murals",
        detail:
          "1-day flooring and seamless 3D wallpaper installations with full catalog visits at your doorstep.",
      },
    ],
    faqs: [
      {
        id: "kd-faq-1",
        question: "Do you handle complete interiors in Palava City and Kalyan West?",
        answer:
          "Yes—from Khadakpada to Palava Dombivli, our crew visits regularly for measurements, modular installations, and full turnkey work.",
      },
    ],
  },
  {
    slug: "mumbai",
    city: "Mumbai",
    country: "Maharashtra, India",
    heroTitle: "Wooden Flooring, Stretch Ceilings & Interiors in Mumbai",
    metaTitle:
      "Interior Design, Wooden Flooring & Stretch Ceilings in Mumbai | Eagle Interior Wala",
    metaDescription:
      "Turnkey apartment interiors, translucent backlit stretch ceilings, epoxy 3D floors, and SPC wooden flooring across Mulund, Powai, Bandra & Central Suburbs.",
    intro:
      "Extending our specialist flooring, backlit stretch ceilings, custom murals, and turnkey interior teams into Mulund, Powai, Ghatkopar, Bandra, and South Mumbai residences and boutique studios.",
    neighborhoods: [
      "Mulund West",
      "Powai & Chandivali",
      "Bandra & Santacruz",
      "Ghatkopar",
      "Lower Parel",
    ],
    specialties: [
      {
        title: "Backlit Stretch Ceilings & Compact Space Solutions",
        detail:
          "Mirror-gloss and daylight stretch ceilings paired with floor-to-ceiling sliding storage built for Mumbai apartments.",
      },
      {
        title: "Coastal-Grade Materials & Express Delivery",
        detail:
          "Marine BWP ply, waterproof SPC wood planks, and washable non-woven murals tested for Mumbai humidity.",
      },
    ],
    faqs: [
      {
        id: "mum-faq-1",
        question: "Do you execute stretch ceiling & flooring projects in Mulund & Powai?",
        answer:
          "Yes—most stretch ceiling and wooden/SPC flooring projects in Mulund, Bhandup, and Powai are completed cleanly within 1 to 2 days.",
      },
    ],
  },
  {
    slug: "navi-mumbai",
    city: "Navi Mumbai",
    country: "Maharashtra, India",
    heroTitle: "Modern Turnkey Interiors & 3D Surfaces in Navi Mumbai",
    metaTitle:
      "Interior Designers & Epoxy 3D Flooring in Navi Mumbai | Eagle Interior Wala",
    metaDescription:
      "Modular kitchens, SPC wooden flooring, stretch ceilings, and epoxy 3D floors across Vashi, Kharghar, Nerul & Panvel by Eagle Interior Wala.",
    intro:
      "Helping Navi Mumbai homeowners in Vashi, Kharghar, Seawoods, Nerul, and Panvel upgrade builder flats into warm, functional sanctuaries with factory-finished woodwork and designer surfaces.",
    neighborhoods: ["Vashi", "Kharghar", "Seawoods", "Nerul", "Airoli", "Panvel"],
    specialties: [
      {
        title: "Modular Kitchens, Wardrobes & Full Ceiling Work",
        detail:
          "End-to-end civil, false/stretch ceiling, lighting, and custom joinery managed by one accountable site supervisor.",
      },
      {
        title: "3D Murals & Epoxy Resin Feature Spaces",
        detail:
          "High-gloss metallic lobby floors and custom-sized living room wallpapers installed cleanly before move-in.",
      },
    ],
    faqs: [
      {
        id: "nm-faq-1",
        question: "Can I get a quick estimate before booking a Navi Mumbai visit?",
        answer:
          "Yes! Try our Interactive Cost Calculator to estimate budget by square footage and scope, then message us on WhatsApp to book your slot.",
      },
    ],
  },
];

export function getCityLocationBySlug(
  citySlug: string
): CityLocationPageData | undefined {
  return cityLocations.find((c) => c.slug === citySlug);
}
