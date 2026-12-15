import { Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import type { BlogPost } from "@/data/blog";

interface BlogCardProps {
  post: BlogPost;
  imageReveal?: "zoomIn" | "scaleIn";
}

export function BlogCard({ post, imageReveal = "scaleIn" }: BlogCardProps) {
  return (
    <div className="hover">
      <div className="relative overflow-hidden">
        <Reveal variant={imageReveal} duration={1.5}>
          <Image
            src={post.image}
            alt={post.imageAlt || post.title}
            width={800}
            height={540}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="w-full h-auto hover-scale-1-1 block"
          />
        </Reveal>
        <Link
          href={`/blog/${post.slug}`}
          className="block absolute inset-0"
          aria-label={post.title}
        />
      </div>

      <div className="pt-6">
        <h3>
          <Link
            href={`/blog/${post.slug}`}
            className="text-[var(--heading-font-color)] hover:text-[var(--primary-color)] no-underline transition-colors"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mb-4">{post.excerpt}</p>
        <div className="flex items-center flex-wrap gap-y-2 text-[14px]">
          <div className="flex items-center mr-8">
            <Image
              src={post.avatar}
              alt={post.author}
              width={20}
              height={20}
              className="w-[20px] h-[20px] rounded-full mr-2 object-cover"
            />
            <span>{post.author}</span>
          </div>
          <div className="flex items-center">
            <Calendar className="h-[14px] w-[14px] text-[var(--primary-color)] mr-2" />
            <span>{post.date}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
