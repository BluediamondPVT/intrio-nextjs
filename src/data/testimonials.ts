import { GOOGLE_MAPS_PROFILE_URL } from "@/data/settings";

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
      "Got waterproof SPC wooden flooring and custom fluted wall panels for our 3 BHK in Hiranandani Estate. Zero mess during installation and neat edge finishing.",
    author: "Rajesh Sharma",
    city: "Thane West",
    rating: 5,
    source: "google",
    googleReviewUrl: GOOGLE_MAPS_PROFILE_URL,
  },
  {
    quote:
      "The backlit stretch ceiling they installed in our Narpoli living room completely changed the mood of the house. Honest rates and finished right on schedule.",
    author: "Imran Shaikh",
    city: "Narpoli, Bhiwandi",
    rating: 5,
    source: "google",
    googleReviewUrl: GOOGLE_MAPS_PROFILE_URL,
  },
  {
    quote:
      "Best team for Epoxy 3D flooring and seamless wallpapers. We visited Chamunda Complex showroom and their digital mockup made selection super easy.",
    author: "Sneha Kulkarni",
    city: "Ghodbunder Road, Thane",
    rating: 5,
    source: "google",
    googleReviewUrl: GOOGLE_MAPS_PROFILE_URL,
  },
  {
    quote:
      "They handled our modular kitchen in BWP marine ply and full master wardrobes in Majiwada. Soft-close channels and profile lights work smoothly every day.",
    author: "Vikram Patil",
    city: "Majiwada, Thane",
    rating: 5,
    source: "google",
    googleReviewUrl: GOOGLE_MAPS_PROFILE_URL,
  },
  {
    quote:
      "We hired Eagle 3D Flooring for our commercial office metallic epoxy floor near Anjurphata. Even with daily client footfall, the gloss still looks mirror-new.",
    author: "Nitin Agarwal",
    city: "Bhiwandi",
    rating: 5,
    source: "google",
    googleReviewUrl: GOOGLE_MAPS_PROFILE_URL,
  },
  {
    quote:
      "End-to-end 2 BHK turnkey interior completed cleanly on Kolshet Road. Very polite installers, genuine materials, and transparent billing.",
    author: "Pooja Sawant",
    city: "Kolshet Road, Thane",
    rating: 5,
    source: "google",
    googleReviewUrl: GOOGLE_MAPS_PROFILE_URL,
  },
];
