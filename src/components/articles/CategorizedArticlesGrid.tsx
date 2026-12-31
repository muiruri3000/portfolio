"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { withTrailingSlash } from "@/lib/utils";
import type { ExternalArticle } from "@/types/portfolio";

type ArticleCategory =
  | "Business & Case Studies"
  | "Kubernetes & Cloud Ops"
  | "SEO, Cloudflare & AI Discovery"
  | "AI & MCP Engineering"
  | "Security & Multi-Tenant SaaS";

const CATEGORY_ORDER: ArticleCategory[] = [
  "Business & Case Studies",
  "Kubernetes & Cloud Ops",
  "SEO, Cloudflare & AI Discovery",
  "AI & MCP Engineering",
  "Security & Multi-Tenant SaaS",
];

function classifyArticle(article: ExternalArticle): ArticleCategory {
  const tags = (article.tags ?? []).map((t) => t.toLowerCase());
  const text = `${article.id} ${article.title}`.toLowerCase();

  if (
    tags.includes("business proof") ||
    tags.includes("case study") ||
    tags.includes("business") ||
    text.includes("business-proof") ||
    text.includes("business proof")
  ) {
    return "Business & Case Studies";
  }

  if (
    tags.includes("seo") ||
    tags.includes("cloudflare") ||
    tags.includes("google search console") ||
    tags.includes("ai crawlers") ||
    text.includes("rank-high") ||
    text.includes("agentic-ai-web-readiness") ||
    text.includes("beyond-meta-tags")
  ) {
    return "SEO, Cloudflare & AI Discovery";
  }

  if (tags.includes("mcp") || text.includes("mcp")) {
    return "AI & MCP Engineering";
  }

  if (
    tags.includes("multi-tenant saas") ||
    text.includes("multi-tenant") ||
    text.includes("oauth")
  ) {
    return "Security & Multi-Tenant SaaS";
  }

  return "Kubernetes & Cloud Ops";
}

function ArticleCard({ article }: { article: ExternalArticle }) {
  const isInternal = article.url.startsWith("/");
  const targetHref = isInternal
    ? withTrailingSlash(article.url)
    : article.url;

  return (
    <article className="group flex h-full flex-col justify-between rounded-[14px] border-b-[4px] border-white bg-white p-6 shadow-devfolio transition-all duration-300 hover:-translate-y-1 hover:border-[#0062d1] hover:shadow-devfolio-card">
      <div className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-[#0062d1]/25 bg-[#0062d1]/10 px-2.5 py-0.5 text-xs font-semibold text-[#0062d1]">
            {article.platform}
          </span>
          <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{article.publishedDate}</span>
            </span>
            {article.readTime && (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{article.readTime}</span>
              </span>
            )}
          </div>
        </div>

        <h3 className="font-display text-lg font-bold leading-snug text-heading transition-colors group-hover:text-[#0062d1]">
          {isInternal ? (
            <Link href={targetHref}>{article.title}</Link>
          ) : (
            <a href={targetHref} target="_blank" rel="noopener noreferrer">
              {article.title}
            </a>
          )}
        </h3>

        {article.summary && (
          <p className="text-sm leading-relaxed text-foreground">
            {article.summary}
          </p>
        )}
      </div>

      <div className="mt-5 space-y-3 border-t border-border/70 pt-4">
        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {article.tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="font-mono text-[11px]"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {isInternal ? (
          <Link
            href={targetHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0062d1] hover:underline"
          >
            <span>Read full article</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : (
          <a
            href={targetHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0062d1] hover:underline"
          >
            <span>Read on {article.platform}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

interface CategorizedArticlesGridProps {
  articles: ExternalArticle[];
}

export function CategorizedArticlesGrid({
  articles,
}: CategorizedArticlesGridProps) {
  const [selected, setSelected] = useState<ArticleCategory | "All">("All");

  const grouped = new Map<ArticleCategory, ExternalArticle[]>();
  for (const cat of CATEGORY_ORDER) {
    grouped.set(cat, []);
  }
  for (const article of articles) {
    const cat = classifyArticle(article);
    grouped.get(cat)?.push(article);
  }

  const activeCategories = CATEGORY_ORDER.filter(
    (cat) => (grouped.get(cat)?.length ?? 0) > 0
  );

  return (
    <div className="space-y-10">
      {/* Category filter pills */}
      <nav
        aria-label="Filter articles by category"
        className="flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          onClick={() => setSelected("All")}
          aria-pressed={selected === "All"}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            selected === "All"
              ? "bg-[#0062d1] text-white"
              : "border border-border bg-white text-foreground hover:border-[#0062d1] hover:text-[#0062d1]"
          }`}
        >
          All ({articles.length})
        </button>
        {activeCategories.map((cat) => {
          const count = grouped.get(cat)?.length ?? 0;
          const isActive = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              aria-pressed={isActive}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[#0062d1] text-white"
                  : "border border-border bg-white text-foreground hover:border-[#0062d1] hover:text-[#0062d1]"
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </nav>

      {/* Category sections (all kept in DOM for SEO) */}
      <div className="space-y-12">
        {activeCategories.map((cat) => {
          const items = grouped.get(cat) ?? [];
          const isHidden = selected !== "All" && selected !== cat;

          return (
            <section
              key={cat}
              className={isHidden ? "hidden" : "space-y-5"}
            >
              <div className="flex items-baseline justify-between border-b border-border pb-2.5">
                <h2 className="font-display text-xl font-bold text-heading">
                  {cat}
                </h2>
                <span className="font-mono text-xs text-muted-foreground">
                  {items.length} {items.length === 1 ? "article" : "articles"}
                </span>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {items.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
