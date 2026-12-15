import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import type { ProjectItem } from "@/data/projects";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <div className="hover relative overflow-hidden">
      <Link href={`/projects/${project.slug}`} className="block relative text-white overflow-hidden">
        <Image
          src="/images/misc/up-right-arrow.webp"
          alt=""
          width={80}
          height={80}
          className="absolute top-0 right-0 z-[2] w-[80px] p-5 hover-op-1"
        />
        <div className="absolute top-0 left-0 w-3/4 sm:w-1/2 z-[4] p-6">
          <h2 className="fs-36 text-white mb-0">{project.title}</h2>
        </div>
        <div className="relative overflow-hidden">
          <Reveal variant="scaleIn" duration={1.5}>
            <Image
              src={project.image}
              alt={project.title}
              width={900}
              height={600}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full h-auto hover-scale-1-2 block"
            />
          </Reveal>
        </div>
        <div className="gradient-edge-top opacity-50 h-[70%]" />
        <div className="absolute bottom-0 left-0 z-[4] m-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <div
              key={tag}
              className="bg-black/15 backdrop-blur-[10px] px-3 py-2 text-[14px] leading-none text-white"
            >
              {tag}
            </div>
          ))}
        </div>
      </Link>
    </div>
  );
}
