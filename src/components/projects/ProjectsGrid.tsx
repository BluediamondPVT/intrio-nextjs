"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/common/ProjectCard";
import type { ProjectItem } from "@/data/projects";

export function ProjectsGrid({ projects }: { projects: ProjectItem[] }) {
  const [activeTag, setActiveTag] = useState<string>("All");

  const tags = useMemo(() => {
    const tagSet = new Set<string>();
    projects.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
    return ["All", ...Array.from(tagSet)];
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeTag === "All") return projects;
    return projects.filter((p) => p.tags.includes(activeTag));
  }, [projects, activeTag]);

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-10">
        {tags.map((tag) => {
          const isActive = activeTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className={`px-4 py-2 text-[14px] uppercase tracking-[0.04em] transition-colors cursor-pointer ${
                isActive
                  ? "bg-[var(--primary-color)] text-white font-medium"
                  : "bg-black/5 text-[var(--heading-font-color)] hover:bg-black/10"
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center border border-black/10 bg-[var(--bg-light)]">
          <p className="mb-0">No published projects match this category yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
