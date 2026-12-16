export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqCategory {
  title: string;
  items: FaqItem[];
}

export const homeFaqs: FaqItem[] = [
  {
    id: "accordion-a1",
    question: "What services does Eagle Interior Wala (Eagle 3D Flooring) offer?",
    answer:
      "We provide end-to-end turnkey home & office interiors alongside in-house specialty execution in Wooden & waterproof SPC Flooring, Epoxy 3D & Metallic Flooring, Backlit & Mirror Stretch Ceilings, 3D Custom Wallpapers, and BWP Modular Kitchens & Wardrobes.",
  },
  {
    id: "accordion-a2",
    question: "Which areas do you serve from your Narpoli, Bhiwandi showroom?",
    answer:
      "We visit and execute sites daily across Bhiwandi (Narpoli, Anjurphata, Dhamankar Naka), Thane West (Ghodbunder Road, Hiranandani Estate, Majiwada, Kolshet), Kalyan–Dombivli, Mulund, Powai, Mumbai, and Navi Mumbai.",
  },
  {
    id: "accordion-a3",
    question: "Can wooden or SPC flooring be installed without breaking existing tiles?",
    answer:
      "Yes! Both AC4/AC5 wooden laminates and 100% waterproof SPC click-lock planks install smoothly right over level builder vitrified tiles in 1 to 2 days with acoustic underlayment and zero demolition dust.",
  },
  {
    id: "accordion-a4",
    question: "How long do stretch ceilings and 3D wallpapers take to install?",
    answer:
      "Most stretch ceilings and custom-printed 3D wall murals are neatly installed within 1 to 2 days—much faster and cleaner than messy gypsum POP plastering.",
  },
  {
    id: "accordion-a5",
    question: "How do I get an accurate interior budget quote?",
    answer:
      "Use our free Interactive Cost Calculator on EagleInteriorWala.com for an instant ₹ INR ballpark, or call/WhatsApp +91 81800 11030 to book a free site measurement.",
  },
];

export const faqCategories: FaqCategory[] = [
  {
    title: "Turnkey Interiors & Design",
    items: [
      {
        id: "faq-a1",
        question: "Do you handle full 2 BHK and 3 BHK flat interiors?",
        answer:
          "Yes, from 2D layout planning and photoreal 3D views to civil work, false/stretch ceilings, lighting, modular kitchens, wardrobes, and painting.",
      },
      {
        id: "faq-a2",
        question: "What plywood grade do you use in modular kitchens?",
        answer:
          "We use IS-710 waterproof BWP marine ply for wet sink carcasses and dense HDHMR for crisp shutters, paired with Hettich or Blum soft-close channels.",
      },
      {
        id: "faq-a3",
        question: "Do you handle commercial showrooms and offices?",
        answer:
          "Yes—we design and execute corporate offices, showrooms, salons, and cafes across Bhiwandi, Thane, and Mumbai.",
      },
    ],
  },
  {
    title: "Flooring, Epoxy 3D & Ceilings",
    items: [
      {
        id: "faq-b1",
        question: "Is SPC flooring really waterproof for Indian wet mopping?",
        answer:
          "Yes. Stone Polymer Composite (SPC) cores contain zero wood dust, making them 100% waterproof, termite-proof, and safe for everyday mopping.",
      },
      {
        id: "faq-b2",
        question: "Does Epoxy 3D flooring yellow or scratch easily?",
        answer:
          "No, when diamond-ground primed and sealed with an aliphatic UV-resistant polyurethane topcoat, epoxy resin stays glossy and durable for years.",
      },
      {
        id: "faq-b3",
        question: "Can ceiling fans and chandeliers be mounted with stretch ceilings?",
        answer:
          "Yes, concealed reinforced brackets safely support fans, lights, and AC vents right through the tensioned membrane.",
      },
    ],
  },
  {
    title: "Pricing, Visits & Warranty",
    items: [
      {
        id: "faq-c1",
        question: "Where can I see live material samples before booking?",
        answer:
          "Visit our Experience Studio at Chamunda Complex, Narpoli Gaon, Bhiwandi 421305, or book a doorstep catalog visit in Thane West via +91 81800 11030.",
      },
      {
        id: "faq-c2",
        question: "Are there hidden costs once a quote is approved?",
        answer:
          "Never. We share a clear itemized BOQ listing laminate brands, hardware make, floor thickness, and finishing specs before work starts.",
      },
    ],
  },
];
