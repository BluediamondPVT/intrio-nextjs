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
    question: "What services do you offer?",
    answer:
      "We offer commercial and residential interior design, 3D visualizations, renovation planning, concept development, and furniture/decor curation.",
  },
  {
    id: "accordion-a2",
    question: "How do I get started to get service?",
    answer:
      "Simply contact us to schedule an initial consultation. We'll discuss your needs, style, budget, and timeline.",
  },
  {
    id: "accordion-a3",
    question: "Do you handle renovations?",
    answer:
      "Yes, we offer renovation and space planning services, including layout optimization, material selection, and contractor coordination.",
  },
  {
    id: "accordion-a4",
    question: "What is included in the design process?",
    answer:
      "Our process includes concept development, mood boards, space planning, 3D visualizations, and final styling with furniture and decor.",
  },
  {
    id: "accordion-a5",
    question: "How long does a project usually take?",
    answer:
      "Timelines vary by project size and scope. Small projects may take 2–4 weeks, while full renovations can take several months.",
  },
];

export const faqCategories: FaqCategory[] = [
  {
    title: "Design & Planning",
    items: [
      {
        id: "faq-a1",
        question: "What interior design services do you offer?",
        answer:
          "We provide residential and commercial interior design, space planning, concept development, material selection, and full project styling.",
      },
      {
        id: "faq-a2",
        question: "How do I start a design project with you?",
        answer:
          "Simply contact us or request a consultation. We’ll discuss your needs, style preferences, and project scope before starting.",
      },
      {
        id: "faq-a3",
        question: "Do you handle both residential and commercial spaces?",
        answer:
          "Yes, we design homes, offices, retail spaces, and hospitality interiors tailored to each client’s goals and brand identity.",
      },
      {
        id: "faq-a4",
        question: "What is included in your design process?",
        answer:
          "Our process includes concept design, mood boards, layout planning, 3D visualization, material selection, and final styling.",
      },
      {
        id: "faq-a5",
        question: "How long does an interior design project take?",
        answer:
          "Timelines vary by scope. Small projects may take weeks, while full renovations or large interiors can take several months.",
      },
      {
        id: "faq-a6",
        question: "Do you provide furniture and decor sourcing?",
        answer:
          "Yes, we assist with selecting and sourcing furniture, lighting, materials, and decor to match your design vision.",
      },
      {
        id: "faq-a7",
        question: "Can you work with existing furniture or layouts?",
        answer:
          "Absolutely. We can redesign spaces by incorporating existing elements while improving layout and overall aesthetics.",
      },
      {
        id: "faq-a8",
        question: "Do you offer renovation and space planning services?",
        answer:
          "Yes, we provide renovation guidance, layout optimization, and space planning to improve functionality and flow.",
      },
      {
        id: "faq-a9",
        question: "What design styles do you specialize in?",
        answer:
          "We specialize in modern, minimalist, contemporary, and luxury interiors tailored to your personal taste.",
      },
      {
        id: "faq-a10",
        question: "Do you provide 3D renderings or visual previews?",
        answer:
          "Yes, we create detailed 3D visualizations so you can preview the final result before execution begins.",
      },
    ],
  },
  {
    title: "Process & Support",
    items: [
      {
        id: "faq-b1",
        question: "How do I track the progress of my project?",
        answer:
          "We provide regular updates, design revisions, and progress reports throughout each stage of the project.",
      },
      {
        id: "faq-b2",
        question: "Do you provide ongoing communication during projects?",
        answer:
          "Yes, we maintain clear communication via meetings, messaging, or email to ensure alignment at every stage.",
      },
      {
        id: "faq-b3",
        question: "What if I want to revise the design concept?",
        answer:
          "Revisions are part of our process. We refine the design based on your feedback to achieve the best result.",
      },
      {
        id: "faq-b4",
        question: "Can I make changes during project execution?",
        answer:
          "Yes, adjustments are possible, though some changes may affect timelines or costs depending on the scope.",
      },
      {
        id: "faq-b5",
        question: "Do you offer support after project completion?",
        answer:
          "Yes, we provide post-project support, including styling advice and minor adjustments if needed.",
      },
      {
        id: "faq-b6",
        question: "Can I schedule consultations before committing?",
        answer:
          "Yes, we offer initial consultations to understand your needs before starting the project.",
      },
      {
        id: "faq-b7",
        question: "Do you collaborate with architects or contractors?",
        answer:
          "Yes, we work closely with architects, builders, and contractors to ensure smooth project execution.",
      },
      {
        id: "faq-b8",
        question: "What information do you need to begin?",
        answer:
          "We need your space details, preferences, budget range, and any inspiration references you have.",
      },
      {
        id: "faq-b9",
        question: "Can someone represent me during the project?",
        answer:
          "Yes, a representative can coordinate with us, provided they understand your design goals and approvals.",
      },
      {
        id: "faq-b10",
        question: "What if issues arise during the project?",
        answer:
          "We handle challenges proactively and coordinate solutions to keep your project on track.",
      },
    ],
  },
  {
    title: "Pricing & Project Details",
    items: [
      {
        id: "faq-c1",
        question: "What pricing options do you offer?",
        answer:
          "We offer flexible pricing based on project scope, including fixed packages or customized design fees.",
      },
      {
        id: "faq-c2",
        question: "Do you provide detailed cost estimates?",
        answer:
          "Yes, we provide clear cost breakdowns covering design, materials, and execution phases.",
      },
      {
        id: "faq-c3",
        question: "How are materials and furniture costs handled?",
        answer:
          "Costs depend on your selections. We help you choose options that align with your budget and style.",
      },
      {
        id: "faq-c4",
        question: "Can I request a customized design package?",
        answer:
          "Absolutely. We tailor our services based on your needs, whether partial styling or full interior design.",
      },
      {
        id: "faq-c5",
        question: "Do you work within specific budgets?",
        answer:
          "Yes, we design solutions that maximize value while staying within your defined budget.",
      },
      {
        id: "faq-c6",
        question: "Are there any additional or hidden fees?",
        answer:
          "No, we maintain transparency and outline all costs clearly before the project begins.",
      },
      {
        id: "faq-c7",
        question: "Do you offer payment plans?",
        answer:
          "Yes, payment can be structured in phases based on project milestones.",
      },
      {
        id: "faq-c8",
        question: "Can I access project documents and plans?",
        answer:
          "Yes, all design files, layouts, and documents are shared with you throughout the project.",
      },
      {
        id: "faq-c9",
        question: "Do you manage contractors and vendors?",
        answer:
          "Yes, we coordinate with vendors and contractors to ensure design accuracy and quality execution.",
      },
      {
        id: "faq-c10",
        question: "Do you offer turnkey interior solutions?",
        answer:
          "Yes, we provide end-to-end services from concept to final installation for a seamless experience.",
      },
    ],
  },
];
