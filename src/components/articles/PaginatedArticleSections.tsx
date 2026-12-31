"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, List } from "lucide-react";
import { SmartImage } from "@/components/common/SmartImage";
import type { ArticleSection } from "@/types/portfolio";

const AUTO_PAGINATE_THRESHOLD = 5;
const SECTIONS_PER_PAGE = 2;

interface PaginatedArticleSectionsProps {
  sections: ArticleSection[];
  forcePaginated?: boolean;
}

export function PaginatedArticleSections({
  sections,
  forcePaginated,
}: PaginatedArticleSectionsProps) {
  const shouldPaginate =
    forcePaginated ?? sections.length >= AUTO_PAGINATE_THRESHOLD;
  const totalPages = Math.ceil(sections.length / SECTIONS_PER_PAGE);

  const [currentPage, setCurrentPage] = useState(1);
  const [showAll, setShowAll] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const goToPage = (page: number) => {
    const next = Math.max(1, Math.min(totalPages, page));
    setShowAll(false);
    setCurrentPage(next);
    containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const renderSection = (section: ArticleSection, idx: number) => {
    const pageIndex = Math.floor(idx / SECTIONS_PER_PAGE) + 1;
    const isHidden = shouldPaginate && !showAll && pageIndex !== currentPage;

    return (
      <section
        key={section.heading}
        className={isHidden ? "hidden" : "space-y-4"}
      >
        <h2 className="font-display text-xl font-bold text-heading">
          {section.heading}
        </h2>

        {section.paragraphs?.map((paragraph, pIdx) => (
          <p
            key={pIdx}
            className="text-[15px] leading-relaxed text-foreground"
          >
            {paragraph}
          </p>
        ))}

        {section.code && (
          <div className="overflow-hidden rounded-lg border border-border bg-slate-950 text-slate-100">
            {section.code.filename && (
              <div className="border-b border-slate-800 px-4 py-2 font-mono text-xs text-slate-400">
                {section.code.filename}
              </div>
            )}
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
              <code>{section.code.content}</code>
            </pre>
          </div>
        )}

        {section.bullets && section.bullets.length > 0 && (
          <ul className="space-y-2.5 pl-5 text-[15px] leading-relaxed text-foreground list-disc">
            {section.bullets.map((bullet, bIdx) => (
              <li key={bIdx}>
                {bullet.label && (
                  <strong className="font-semibold text-heading">
                    {bullet.label}{" "}
                  </strong>
                )}
                {bullet.text}
              </li>
            ))}
          </ul>
        )}

        {section.callout && (
          <div className="rounded-lg border-l-4 border-[#0062d1] bg-[#0062d1]/5 px-4 py-3 text-sm leading-relaxed text-heading">
            {section.callout}
          </div>
        )}

        {section.links && section.links.length > 0 && (
          <div className="flex flex-wrap gap-3 pt-1">
            {section.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#0062d1] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0062d1]/85"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        )}

        {section.images && section.images.length > 0 && (
          <div className="space-y-5 pt-2">
            {section.images.map((img) => (
              <figure
                key={img.src}
                className="overflow-hidden rounded-xl border border-border bg-white shadow-sm"
              >
                <a
                  href={img.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open full-size diagram"
                  className="block cursor-zoom-in"
                >
                  <SmartImage
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                </a>
                {img.caption && (
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-white px-4 py-2.5 text-xs text-muted-foreground">
                    <span>{img.caption}</span>
                    <a
                      href={img.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 font-medium text-[#0062d1] hover:underline"
                    >
                      Open full size ↗
                    </a>
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}
      </section>
    );
  };

  if (!shouldPaginate || totalPages <= 1) {
    return (
      <div className="space-y-8 rounded-[14px] bg-white p-8 shadow-devfolio">
        {sections.map(renderSection)}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="scroll-mt-20 space-y-8 rounded-[14px] bg-white p-8 shadow-devfolio"
    >
      {/* Top pagination summary bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold text-[#0062d1]">
            {showAll
              ? `All ${sections.length} sections`
              : `Page ${currentPage} of ${totalPages}`}
          </span>
          {!showAll && (
            <div
              className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-200"
              aria-hidden="true"
            >
              <div
                className="h-full rounded-full bg-[#0062d1] transition-all duration-300"
                style={{ width: `${(currentPage / totalPages) * 100}%` }}
              />
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-[#0062d1] hover:text-[#0062d1]"
        >
          <List className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{showAll ? "Paginated view" : "View all on one page"}</span>
        </button>
      </div>

      {/* Sections (all remain in DOM for SEO & AI crawlers) */}
      <div className="space-y-8">{sections.map(renderSection)}</div>

      {/* Bottom pagination controls */}
      {!showAll && (
        <nav
          aria-label="Article pages"
          className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6"
        >
          <button
            type="button"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-[#0062d1] hover:text-[#0062d1] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => goToPage(page)}
                aria-current={page === currentPage ? "page" : undefined}
                className={`h-8 w-8 rounded-full font-mono text-xs font-semibold transition-colors ${
                  page === currentPage
                    ? "bg-[#0062d1] text-white"
                    : "border border-border text-foreground hover:border-[#0062d1] hover:text-[#0062d1]"
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0062d1] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0062d1]/85 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );
}
