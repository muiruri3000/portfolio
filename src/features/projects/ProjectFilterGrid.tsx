"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";

type FilterValue = "all" | "Production" | "Infrastructure proof";

const filters: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Work" },
  { value: "Production", label: "Production Systems" },
  { value: "Infrastructure proof", label: "Infrastructure Proofs" },
];

export function ProjectFilterGrid({
  counts,
  children,
}: {
  counts: Record<FilterValue, number>;
  children: React.ReactNode;
}) {
  const [activeFilter, setActiveFilter] = React.useState<FilterValue>("all");

  return (
    <div data-portfolio-filter={activeFilter} className="space-y-8">
      <div
        role="group"
        aria-label="Filter projects by status"
        className="flex flex-wrap items-center gap-2"
      >
        {filters.map((filter) => {
          const isSelected = activeFilter === filter.value;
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
                ({counts[filter.value]})
              </span>
            </Button>
          );
        })}
      </div>

      {children}
    </div>
  );
}
