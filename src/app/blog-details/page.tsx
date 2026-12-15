import { permanentRedirect } from "next/navigation";
import { blogPosts } from "@/data/blog";

export default function LegacyBlogDetailsRedirect() {
  permanentRedirect(`/blog/${blogPosts[0].slug}`);
}
