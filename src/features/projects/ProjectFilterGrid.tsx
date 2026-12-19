"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/features/projects/ProjectCard";
import type { ProjectCaseStudy } from "@/types/portfolio";

type FilterValue = "all" | "Production" | "Infrastructure proof";

const filters: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Work" },
  { value: "Production", label: "Production Systems" },
  { value: "Infrastructure proof", label: "Infrastructure Proofs" },
];

export function ProjectFilterGrid({
  items,
}: {
  items: ProjectCaseStudy[];
}) {
  const [activeFilter, setActiveFilter] = React.useState<FilterValue>("all");

  const filtered = React.useMemo(() => {
    if (activeFilter === "all") return items;
    return items.filter((item) => item.status === activeFilter);
  }, [activeFilter, items]);

  return (
    <div className="space-y-8">
      <div
        role="group"
        aria-label="Filter projects by status"
        className="flex flex-wrap items-center gap-2"
      >
        {filters.map((filter) => {
          const isSelected = activeFilter === filter.value;
          const count =
            filter.value === "all"
              ? items.length
              : items.filter((item) => item.status === filter.value).length;

          return (
            <Button
              key={filter.value}
              type="button"
              size="sm"
              variant={isSelected ? "default" : "outline"}
              aria-pressed={isSelected}
              onClick={() => setActiveFilter(filter.value)}
            >
              <span>{filter.label}</span>
              <span className="ml-1 font-mono text-[11px] opacity-80">
                ({count})
              </span>
            </Button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
