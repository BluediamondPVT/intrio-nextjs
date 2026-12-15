export interface BlogPrinciple {
  title: string;
  body: string;
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  ogImage: string;
  author: string;
  avatar: string;
  date: string;
  isoDate: string;
  readTime: string;
  tags: string[];
  intro: string;
  principles: BlogPrinciple[];
  faqs: BlogFaq[];
  conclusion: string;
  published: boolean;
  focusKeyword: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  noIndex: boolean;
  updatedAt: string;
}

export interface BlogComment {
  id: string;
  blogSlug?: string;
  name: string;
  date: string;
  avatar: string;
  text: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "blog-1",
    slug: "smart-layout-planning",
    title: "Smart layout planning for better space and comfort",
    excerpt:
      "Discover how thoughtful interior layouts can transform small or large spaces into functional, stylish, and comfortable living environments...",
    image: "/images/blog/1.webp",
    imageAlt: "Open-plan minimalist living room demonstrating smart layout planning",
    ogImage: "/images/blog/1.webp",
    author: "Amelia Bright",
    avatar: "/images/testimonial/1.webp",
    date: "10 Jan 2025",
    isoDate: "2025-01-10",
    readTime: "5 min read",
    tags: ["Space Planning", "Home Layout", "Functional Design"],
    intro:
      "Smart layout planning is the foundation for creating spaces that are both comfortable and highly functional. Whether designing a home or an office, effective planning maximizes flow, minimizes clutter, and enhances overall quality of life. Here are key principles for smart layout design that will transform your space into a haven of comfort and efficiency:",
    principles: [
      {
        title: "Prioritize Flow & Movement",
        body: "A well-designed layout ensures that movement through the space is natural and unobstructed. Focus on clear pathways, positioning furniture to avoid bottlenecks, and ensuring that frequently used areas are easily accessible.",
      },
      {
        title: "Zone Your Space",
        body: "Divide areas into functional zones, such as cooking, working, relaxing, or socializing. This makes the space intuitive to use and ensures each zone serves its intended purpose without overlap or confusion.",
      },
      {
        title: "Scale & Proportion",
        body: "Choose furniture that complements the size of the room. Oversized pieces in small spaces can feel cramped, while small items in large rooms may feel lost. Maintaining balance between the furniture and the room’s dimensions is key.",
      },
      {
        title: "Flexible & Multi-Use Elements",
        body: "Incorporate furniture or features that can serve multiple purposes. Foldable tables, modular seating, or convertible storage help you adapt the space to different needs, maximizing functionality.",
      },
      {
        title: "Natural Light & Visibility",
        body: "Smart layouts emphasize natural light by keeping windows unobstructed and using mirrors to reflect light deeper into the room. Proper lighting enhances comfort and makes the space feel larger and more inviting.",
      },
      {
        title: "Storage & Decluttering",
        body: "Integrate storage solutions that keep the space organized and clutter-free. Built-in shelves, hidden compartments, and thoughtful storage placement prevent the room from feeling crowded and help maintain a clean, serene environment.",
      },
    ],
    faqs: [
      {
        question: "How much walkway space should I leave in a living room layout?",
        answer:
          "Aim for 30 to 36 inches (75–90 cm) along main circulation paths so movement feels effortless without bumping into furniture.",
      },
      {
        question: "What is the best way to zone an open-concept apartment?",
        answer:
          "Use area rugs, pendant lighting, and back-facing sofas or console tables to clearly define dining, lounging, and work zones without building walls.",
      },
    ],
    conclusion:
      "Ultimately, smart layout planning combines aesthetics with practicality. By thoughtfully arranging elements and considering how the space will be used daily, you can achieve a harmonious environment that enhances both comfort and functionality.",
    published: true,
    focusKeyword: "smart layout planning",
    metaTitle: "Smart Layout Planning for Better Space & Comfort | Intrio Blog",
    metaDescription:
      "Learn 6 essential smart layout planning principles—flow, zoning, scale, natural light, and smart storage—from Intrio Interior Design Studio.",
    canonicalUrl: "",
    noIndex: false,
    updatedAt: "2025-01-10T10:00:00.000Z",
  },
  {
    id: "blog-2",
    slug: "choosing-materials-modern-interiors",
    title: "Choosing materials that elevate modern interiors",
    excerpt:
      "Learn how selecting the right materials can enhance aesthetics, durability, and overall value in contemporary interior design projects...",
    image: "/images/blog/2.webp",
    imageAlt: "Modern interior combining oak wood, natural stone, and linen upholstery",
    ogImage: "/images/blog/2.webp",
    author: "Daniel Yuen",
    avatar: "/images/testimonial/2.webp",
    date: "22 Feb 2025",
    isoDate: "2025-02-22",
    readTime: "4 min read",
    tags: ["Interior Design", "Smart Spaces"],
    intro:
      "Choosing materials that elevate modern interiors defines how a space feels to the touch, ages over decades, and reflects light throughout the day. Balancing honed marble, white oak, limewash plaster, and brushed bronze goes far beyond surface trends:",
    principles: [
      {
        title: "Anchor Rooms With Natural Textures",
        body: "Authentic wood grain, natural limestone, and woven wool rugs ground contemporary rooms so minimalist spaces feel warm rather than sterile.",
      },
      {
        title: "Match Durability to Traffic",
        body: "Reserve delicate porous finishes for feature walls and choose performance fabrics, sealed quartz, or engineered timber for kitchens and busy family zones.",
      },
      {
        title: "Limit the Core Material Palette",
        body: "Sticking to three primary materials—such as one timber tone, one stone, and one accent metal—keeps open-plan interiors calm and cohesive.",
      },
      {
        title: "Test Samples Under Real Lighting",
        body: "Always evaluate paint, fabric, and tile samples both in morning daylight and under warm evening LEDs before placing final orders.",
      },
    ],
    faqs: [],
    conclusion:
      "Thoughtful material pairing gives modern interiors depth, longevity, and tactile character that stays refined for years.",
    published: true,
    focusKeyword: "modern interiors materials",
    metaTitle: "Choosing Materials That Elevate Modern Interiors | Intrio Blog",
    metaDescription:
      "Expert guide on choosing modern interiors materials—natural wood, stone, textiles, and finishes for durable contemporary homes.",
    canonicalUrl: "",
    noIndex: false,
    updatedAt: "2025-02-22T10:00:00.000Z",
  },
  {
    id: "blog-3",
    slug: "common-mistakes-home-interior-design",
    title: "Common mistakes to avoid in home interior design",
    excerpt:
      "Uncover frequent interior design mistakes and how to avoid them, from poor lighting choices to mismatched furniture and color schemes...",
    image: "/images/blog/3.webp",
    imageAlt: "Balanced living room showing proper rug sizing and layered lighting",
    ogImage: "/images/blog/3.webp",
    author: "Leona Hart",
    avatar: "/images/testimonial/3.webp",
    date: "05 Mar 2025",
    isoDate: "2025-03-05",
    readTime: "4 min read",
    tags: ["Interior Design", "Comfort", "Home Layout"],
    intro:
      "Even high-budget renovations can fall flat when small home interior design mistakes compound across a room. Avoiding these common pitfalls early saves both money and frustration:",
    principles: [
      {
        title: "Pushing All Furniture Against Walls",
        body: "Floating sofas and accent chairs slightly away from walls creates intimate conversation zones and actually makes rooms feel larger.",
      },
      {
        title: "Relying Only on Overhead Spotlights",
        body: "A single ceiling grid flattens a room. Combine ambient pendants, floor lamps, and wall sconces for inviting depth.",
      },
      {
        title: "Buying Rugs That Are Too Small",
        body: "An undersized rug breaks a room apart visually. Ideally, at least the front legs of all main seating pieces should rest comfortably on the rug.",
      },
      {
        title: "Skipping Storage Planning",
        body: "Without dedicated drop zones and concealed cabinetry, everyday items quickly overwhelm even the cleanest architectural aesthetic.",
      },
    ],
    faqs: [],
    conclusion:
      "Designing from a complete spatial plan—rather than buying isolated pieces—eliminates costly trial and error.",
    published: true,
    focusKeyword: "home interior design mistakes",
    metaTitle: "Common Home Interior Design Mistakes to Avoid | Intrio Blog",
    metaDescription:
      "Avoid the top home interior design mistakes including wrong rug sizing, flat lighting, and poor furniture layout.",
    canonicalUrl: "",
    noIndex: false,
    updatedAt: "2025-03-05T10:00:00.000Z",
  },
  {
    id: "blog-4",
    slug: "lighting-techniques-mood-ambiance",
    title: "Lighting techniques that shape mood and ambiance",
    excerpt:
      "Explore how layered lighting strategies can dramatically influence atmosphere, enhance depth, and elevate the overall interior experience...",
    image: "/images/blog/4.webp",
    imageAlt: "Warm ambient and task lighting in a contemporary residential interior",
    ogImage: "/images/blog/4.webp",
    author: "Sophia Turner",
    avatar: "/images/testimonial/4.webp",
    date: "18 Mar 2025",
    isoDate: "2025-03-18",
    readTime: "4 min read",
    tags: ["Lighting", "Comfort", "Interior Design"],
    intro:
      "Thoughtful lighting techniques are the quiet architecture of every great room. The right combination of color temperature, fixture placement, and dimming turns one space seamlessly from energized workspace to calm evening retreat:",
    principles: [
      {
        title: "Layer Ambient, Task, and Accent Light",
        body: "Use general illumination for movement, focused beams for reading or prep counters, and soft grazers to highlight artwork or textured walls.",
      },
      {
        title: "Stick to Warm Color Temperatures",
        body: "In living spaces and bedrooms, 2700K–3000K warm-white LEDs preserve skin tones, warm wood finishes, and evening relaxation.",
      },
      {
        title: "Install Dimmers on Key Circuits",
        body: "Dimmable circuits let you dial down glare after sunset and shift mood effortlessly when hosting guests.",
      },
      {
        title: "Use Concealed Architectural Coves",
        body: "Indirect LED strips tucked behind millwork or ceiling coves add hotel-grade softness without visible bulb glare.",
      },
    ],
    faqs: [],
    conclusion:
      "When planned early alongside your furniture layout, layered lighting elevates every material and surface in the room.",
    published: true,
    focusKeyword: "interior lighting techniques",
    metaTitle: "Interior Lighting Techniques for Mood & Ambiance | Intrio Blog",
    metaDescription:
      "Learn interior lighting techniques to layer ambient, task, and accent light with warm color temperatures for inviting rooms.",
    canonicalUrl: "",
    noIndex: false,
    updatedAt: "2025-03-18T10:00:00.000Z",
  },
  {
    id: "blog-5",
    slug: "color-palettes-harmony",
    title: "Color palettes that create harmony in every room",
    excerpt:
      "Understand how to combine tones, textures, and accents to achieve balanced interiors that feel cohesive, inviting, and visually refined...",
    image: "/images/blog/5.webp",
    imageAlt: "Harmonious neutral interior color palette with warm wood and bronze tones",
    ogImage: "/images/blog/5.webp",
    author: "Marcus Lee",
    avatar: "/images/testimonial/5.webp",
    date: "02 Apr 2025",
    isoDate: "2025-04-02",
    readTime: "3 min read",
    tags: ["Interior Design", "Comfort", "Functional Design"],
    intro:
      "Balanced interior color palettes tie adjoining rooms together without making every space look identical. Here is how our studio builds harmonious palettes that endure beyond passing fads:",
    principles: [
      {
        title: "Follow the 60-30-10 Proportion",
        body: "Assign 60% of the room to a calm dominant base (walls/floors), 30% to secondary upholstery and wood, and 10% to bold accent pieces.",
      },
      {
        title: "Respect Undertones Across Whites & Neutrals",
        body: "Warm beige, taupe, and ivory pair naturally with oak and bronze, while cool grays harmonize better with slate and chrome.",
      },
      {
        title: "Carry One Thread Room to Room",
        body: "Repeating a subtle accent wood or bronze finish from the entryway into the kitchen builds effortless architectural continuity.",
      },
    ],
    faqs: [],
    conclusion:
      "Color harmony relies less on bright contrast and more on consistent undertones and thoughtful material balance.",
    published: true,
    focusKeyword: "interior color palettes",
    metaTitle: "Interior Color Palettes for Harmony in Every Room | Intrio",
    metaDescription:
      "Master interior color palettes with the 60-30-10 rule, neutral undertones, and whole-home color flow.",
    canonicalUrl: "",
    noIndex: false,
    updatedAt: "2025-04-02T10:00:00.000Z",
  },
  {
    id: "blog-6",
    slug: "maximizing-storage-design-style",
    title: "Maximizing storage without sacrificing design style",
    excerpt:
      "See how smart storage solutions can keep interiors clean and organized while maintaining elegance, functionality, and seamless design flow...",
    image: "/images/blog/6.webp",
    imageAlt: "Built-in floor-to-ceiling cabinetry maximizing interior storage",
    ogImage: "/images/blog/6.webp",
    author: "Isabella Cruz",
    avatar: "/images/testimonial/6.webp",
    date: "15 Apr 2025",
    isoDate: "2025-04-15",
    readTime: "3 min read",
    tags: ["Storage Solutions", "Smart Spaces", "Space Planning"],
    intro:
      "Minimalist interiors only stay serene when every daily item has a thoughtful home. Smart storage solutions integrate utility straight into the architecture and furniture:",
    principles: [
      {
        title: "Build Floor-to-Ceiling Millwork",
        body: "Taking cabinetry all the way to the ceiling eliminates dust-collecting gaps and gains up to 30% more vertical storage.",
      },
      {
        title: "Choose Dual-Purpose Furniture",
        body: "Storage ottomans, lift-top benches, and under-bed drawers hide seasonal linens cleanly without adding visual bulk.",
      },
      {
        title: "Mix Closed Doors with Curated Open Niches",
        body: "Keep 80% of storage behind calm flush doors for daily clutter and reserve 20% for open sculptural shelving.",
      },
    ],
    faqs: [],
    conclusion:
      "When storage blends seamlessly into your millwork and layout, rooms stay effortlessly calm every single day.",
    published: true,
    focusKeyword: "smart storage solutions",
    metaTitle: "Maximizing Storage Without Sacrificing Style | Intrio Blog",
    metaDescription:
      "Smart storage solutions, floor-to-ceiling millwork, and dual-purpose furniture ideas from Intrio Interior Design.",
    canonicalUrl: "",
    noIndex: false,
    updatedAt: "2025-04-15T10:00:00.000Z",
  },
];

export const popularTags: string[] = [
  "Interior Design",
  "Space Planning",
  "Comfort",
  "Functional Design",
  "Home Layout",
  "Lighting",
  "Storage Solutions",
  "Smart Spaces",
];

export const initialComments: BlogComment[] = [
  {
    id: "c1",
    blogSlug: "smart-layout-planning",
    name: "Ryan Clarke",
    date: "2 days ago",
    avatar: "/images/testimonial/1.webp",
    text: "The zoning tip really helped me rethink my living room. Now each area has a clear purpose!",
  },
  {
    id: "c2",
    blogSlug: "smart-layout-planning",
    name: "Sophia Lee",
    date: "1 day ago",
    avatar: "/images/testimonial/2.webp",
    text: "I never realized how much natural light could impact a room’s comfort. Great advice!",
  },
  {
    id: "c3",
    blogSlug: "smart-layout-planning",
    name: "Daniel Hart",
    date: "1 day ago",
    avatar: "/images/testimonial/3.webp",
    text: "Flexible furniture ideas are a game changer for small apartments like mine!",
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
