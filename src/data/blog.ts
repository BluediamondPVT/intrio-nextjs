export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  avatar: string;
  date: string;
}

export interface RelatedPost {
  title: string;
  date: string;
  thumbnail: string;
}

export interface BlogComment {
  id: string;
  name: string;
  date: string;
  avatar: string;
  text: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "smart-layout-planning",
    title: "Smart layout planning for better space and comfort",
    excerpt:
      "Discover how thoughtful interior layouts can transform small or large spaces into functional, stylish, and comfortable living environments...",
    image: "/images/blog/1.webp",
    author: "Amelia Bright",
    avatar: "/images/testimonial/1.webp",
    date: "10 Jan 2025",
  },
  {
    slug: "choosing-materials-modern-interiors",
    title: "Choosing materials that elevate modern interiors",
    excerpt:
      "Learn how selecting the right materials can enhance aesthetics, durability, and overall value in contemporary interior design projects...",
    image: "/images/blog/2.webp",
    author: "Daniel Yuen",
    avatar: "/images/testimonial/2.webp",
    date: "22 Feb 2025",
  },
  {
    slug: "common-mistakes-home-interior-design",
    title: "Common mistakes to avoid in home interior design",
    excerpt:
      "Uncover frequent interior design mistakes and how to avoid them, from poor lighting choices to mismatched furniture and color schemes...",
    image: "/images/blog/3.webp",
    author: "Leona Hart",
    avatar: "/images/testimonial/3.webp",
    date: "05 Mar 2025",
  },
  {
    slug: "lighting-techniques-mood-ambiance",
    title: "Lighting techniques that shape mood and ambiance",
    excerpt:
      "Explore how layered lighting strategies can dramatically influence atmosphere, enhance depth, and elevate the overall interior experience...",
    image: "/images/blog/4.webp",
    author: "Sophia Turner",
    avatar: "/images/testimonial/4.webp",
    date: "18 Mar 2025",
  },
  {
    slug: "color-palettes-harmony",
    title: "Color palettes that create harmony in every room",
    excerpt:
      "Understand how to combine tones, textures, and accents to achieve balanced interiors that feel cohesive, inviting, and visually refined...",
    image: "/images/blog/5.webp",
    author: "Marcus Lee",
    avatar: "/images/testimonial/5.webp",
    date: "02 Apr 2025",
  },
  {
    slug: "maximizing-storage-design-style",
    title: "Maximizing storage without sacrificing design style",
    excerpt:
      "See how smart storage solutions can keep interiors clean and organized while maintaining elegance, functionality, and seamless design flow...",
    image: "/images/blog/6.webp",
    author: "Isabella Cruz",
    avatar: "/images/testimonial/6.webp",
    date: "15 Apr 2025",
  },
];

export const relatedPosts: RelatedPost[] = [
  {
    title: "Small Space, Big Impact: Clever Design Tips",
    date: "05 Feb 2026",
    thumbnail: "/images/blog-thumbnail/2.webp",
  },
  {
    title: "The Power of Minimalist Interiors",
    date: "18 Mar 2026",
    thumbnail: "/images/blog-thumbnail/3.webp",
  },
  {
    title: "Choosing the Right Furniture for Comfort",
    date: "09 Apr 2026",
    thumbnail: "/images/blog-thumbnail/4.webp",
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
    name: "Ryan Clarke",
    date: "2 days ago",
    avatar: "/images/testimonial/1.webp",
    text: "The zoning tip really helped me rethink my living room. Now each area has a clear purpose!",
  },
  {
    id: "c2",
    name: "Sophia Lee",
    date: "1 day ago",
    avatar: "/images/testimonial/2.webp",
    text: "I never realized how much natural light could impact a room’s comfort. Great advice!",
  },
  {
    id: "c3",
    name: "Daniel Hart",
    date: "1 day ago",
    avatar: "/images/testimonial/3.webp",
    text: "Flexible furniture ideas are a game changer for small apartments like mine!",
  },
];
