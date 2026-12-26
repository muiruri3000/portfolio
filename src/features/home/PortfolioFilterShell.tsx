"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type FilterKey = "all" | "Production" | "Infrastructure proof";

const filterTabs: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "Production", label: "Production" },
  { key: "Infrastructure proof", label: "Infrastructure Proof" },
];

export function PortfolioFilterShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [filter, setFilter] = React.useState<FilterKey>("all");

  return (
    <div data-portfolio-filter={filter} className="space-y-10">
      <div
        role="group"
        aria-label="Filter portfolio items"
        className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
      >
        {filterTabs.map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(tab.key)}
              className={cn(
                "cursor-pointer px-1 py-1 font-display text-[15px] font-semibold uppercase tracking-wide transition-colors",
                active
                  ? "border-b-2 border-[#0062d1] text-[#0062d1]"
                  : "text-heading hover:text-[#0062d1]"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {children}
    </div>
  );
}
