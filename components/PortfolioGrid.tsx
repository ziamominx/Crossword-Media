"use client";

import { useMemo, useState } from "react";
import { projectCategories, projects, type ProjectCategory } from "@/content/work";
import { ProjectCard } from "@/components/ProjectCard";
import { cn } from "@/lib/utils";

export function PortfolioGrid({
  limit,
  showFilters = true,
}: {
  limit?: number;
  showFilters?: boolean;
}) {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");

  const filtered = useMemo(() => {
    const list =
      active === "All" ? projects : projects.filter((p) => p.category === active);
    return typeof limit === "number" ? list.slice(0, limit) : list;
  }, [active, limit]);

  return (
    <div className="mt-12">
      {showFilters ? (
        <div
          className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {projectCategories.map((category) => {
            const isActive = active === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(category)}
                className={cn(
                  "shrink-0 border px-4 py-2.5 font-display text-[0.66rem] uppercase tracking-[0.16em] transition-all duration-300",
                  isActive
                    ? "border-navy bg-navy text-white"
                    : "border-ink/15 text-ink/55 hover:border-navy/40 hover:text-navy",
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 text-[0.9rem] text-ink/50">
          No projects in this category yet.
        </p>
      ) : null}
    </div>
  );
}
