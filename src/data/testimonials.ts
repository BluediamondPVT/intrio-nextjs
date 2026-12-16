export interface TestimonialItem {
  id?: string;
  quote: string;
  author: string;
  rating?: number;
  source?: "studio" | "google";
  city?: string;
  googleReviewUrl?: string;
  published?: boolean;
  order?: number;
}

export const testimonials: TestimonialItem[] = [
  {
    quote:
      "They transformed our home into a warm, elegant space. Every detail felt intentional and refined.",
    author: "Anna L., Paris",
  },
  {
    quote:
      "The layout and design exceeded expectations. Our space now feels larger, brighter, and more inviting.",
    author: "Michael H., Toronto",
  },
  {
    quote:
      "They truly understood our vision. The result reflects our lifestyle with style and comfort.",
    author: "Nadia R., Dubai",
  },
  {
    quote:
      "The entire process was smooth and inspiring. A truly professional and creative design team.",
    author: "Tom S., Los Angeles",
  },
  {
    quote:
      "From concept to finish, everything was flawless. Our home now feels both functional and beautiful.",
    author: "Elise K., Amsterdam",
  },
  {
    quote:
      "Creative ideas and excellent execution. They turned our space into something truly special.",
    author: "David M., Singapore",
  },
];
