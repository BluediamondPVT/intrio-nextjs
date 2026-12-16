"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/common/ProjectCard";
import type { ProjectItem } from "@/data/projects";

export function ProjectsGrid({ projects }: { projects: ProjectItem[] }) {
  const [activeTag, setActiveTag] = useState<string>("All");
  const [activeService, setActiveService] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const tags = useMemo(() => {
    const tagSet = new Set<string>();
    projects.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
    return ["All", ...Array.from(tagSet)];
  }, [projects]);

  const serviceTypes = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => {
      if (p.serviceType?.trim()) set.add(p.serviceType.trim());
    });
    return ["All", ...Array.from(set)];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const tagMatch = activeTag === "All" || p.tags.includes(activeTag);
      const serviceMatch =
        activeService === "All" || p.serviceType === activeService;
      if (!tagMatch || !serviceMatch) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.serviceType.toLowerCase().includes(q) ||
        p.headline.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, activeTag, activeService, query]);

  const hasActiveFilter =
    activeTag !== "All" || activeService !== "All" || query.trim() !== "";

  const resetFilters = () => {
    setActiveTag("All");
    setActiveService("All");
    setQuery("");
  };

  return (
    <div>
      {/* Search + Service Dropdown + Count */}
      <div className="bg-[var(--bg-light)] border border-black/10 p-4 md:p-5 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-black/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search projects"
            placeholder="Search by project name, city, style, or material..."
            className="w-full pl-10 pr-9 py-2.5 bg-white border border-black/10 text-[14px] text-[var(--heading-font-color)] outline-none focus:border-[var(--primary-color)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-black/50 hover:text-black bg-transparent border-0 cursor-pointer p-1"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {serviceTypes.length > 2 && (
            <select
              aria-label="Filter by service category"
              value={activeService}
              onChange={(e) => setActiveService(e.target.value)}
              className="px-3.5 py-2.5 bg-white border border-black/10 text-[13px] text-[var(--heading-font-color)] outline-none focus:border-[var(--primary-color)]"
            >
              {serviceTypes.map((svc) => (
                <option key={svc} value={svc}>
                  {svc === "All" ? "All Categories" : svc}
                </option>
              ))}
            </select>
          )}

          <span className="text-[12px] uppercase tracking-wider opacity-70 px-1">
            {filtered.length} {filtered.length === 1 ? "Project" : "Projects"}
          </span>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="px-3 py-2 text-[11px] uppercase tracking-wider bg-black/5 hover:bg-black/10 text-[var(--heading-font-color)] border-0 cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-10">
        {tags.map((tag) => {
          const isActive = activeTag === tag;
          return (
            <button
              key={tag}
              type="button"
              data-track={`Project Filter: ${tag}`}
              onClick={() => setActiveTag(tag)}
              className={`px-4 py-2 text-[13px] uppercase tracking-[0.04em] border transition-colors cursor-pointer ${
                isActive
                  ? "bg-[var(--primary-color)] text-white border-[var(--primary-color)] font-medium"
                  : "bg-black/5 text-[var(--heading-font-color)] border-transparent hover:bg-black/10"
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center border border-black/10 bg-[var(--bg-light)] space-y-4">
          <p className="mb-0">
            No published projects match your selected filters or search.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-5 py-2.5 bg-[var(--bg-dark-1)] text-white text-[12px] uppercase tracking-wider border-0 cursor-pointer hover:bg-[var(--primary-color)]"
          >
            Show All Projects
          </button>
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
