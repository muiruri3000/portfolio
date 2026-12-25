"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { SmartImage } from "@/components/common/SmartImage";
import { StatusBadge } from "@/components/common/StatusBadge";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

type FilterKey = "all" | "Production" | "Infrastructure proof";

const filterTabs: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "Production", label: "Production" },
  { key: "Infrastructure proof", label: "Infrastructure Proof" },
];

export function PortfolioSection() {
  const [filter, setFilter] = React.useState<FilterKey>("all");

  const visibleProjects = React.useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.status === filter);
  }, [filter]);

  return (
    <section id="portfolio" className="py-[60px]">
      <div className="container space-y-10">
        <SectionHeader
          title="Portfolio"
          description="Production platforms and controlled cloud infrastructure proofs — select any project to inspect its architecture diagram, security controls, and full case study."
        />

        {/* DevFolio centered uppercase filter tabs */}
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

        {/* DevFolio-style portfolio grid with hover info panel + accessible card footer */}
        <div className="grid gap-7 md:grid-cols-2">
          {visibleProjects.map((project) => {
            const isBadgeCover = project.coverImage.src.includes("/badges/");
            return (
              <article
                key={project.slug}
                className="group overflow-hidden rounded-lg border border-border/80 bg-white shadow-devfolio transition-shadow duration-300 hover:shadow-devfolio-card"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary/50">
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`Read ${project.name} case study`}
                    className="block h-full w-full"
                  >
                    <SmartImage
                      src={project.coverImage.src}
                      alt={project.coverImage.alt}
                      loading="lazy"
                      className={
                        isBadgeCover
                          ? "mx-auto h-full w-auto object-contain p-8 transition-transform duration-300 group-hover:scale-105"
                          : "h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      }
                    />
                  </Link>

                  {/* DevFolio hover/focus translucent info overlay */}
                  <div className="pointer-events-none absolute inset-x-4 bottom-0 flex items-center justify-between gap-3 rounded-md bg-white/95 px-4 py-3 opacity-0 shadow-md transition-all duration-300 group-hover:pointer-events-auto group-hover:bottom-4 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:bottom-4 group-focus-within:opacity-100">
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-[17px] font-bold text-heading">
                        {project.name}
                      </h3>
                      <p className="truncate text-xs text-foreground/80">
                        {project.shortTitle}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <Link
                        href={`/projects/${project.slug}`}
                        aria-label={`View ${project.name} case study`}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0062d1]/10 text-[#0062d1] transition-colors hover:bg-[#0062d1] hover:text-white"
                      >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${project.name} live site`}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0062d1]/10 text-[#0062d1] transition-colors hover:bg-[#0062d1] hover:text-white"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Always-visible metadata strip for mobile & clarity */}
                <div className="space-y-3 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <StatusBadge status={project.status} />
                    <span className="font-mono text-xs text-muted-foreground">
                      {project.timeframe}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-heading">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="hover:text-[#0062d1]"
                      >
                        {project.name} — {project.shortTitle}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-border/70 pt-3.5 text-sm">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 font-medium text-[#0062d1] hover:underline"
                    >
                      <span>Read case study &amp; architecture</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-[#0062d1]"
                      >
                        <span>{project.liveLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
