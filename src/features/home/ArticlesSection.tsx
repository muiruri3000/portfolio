import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar, Clock } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { articles } from "@/data/articles";
import type { ArticlePlatform } from "@/types/portfolio";
import { cn, withTrailingSlash } from "@/lib/utils";

const platformBadgeStyles: Record<ArticlePlatform, string> = {
  "Engineering Note": "border-[#0062d1]/25 bg-[#0062d1]/10 text-[#0062d1]",
  LinkedIn: "border-[#0A66C2]/25 bg-[#0A66C2]/10 text-[#0A66C2]",
  Medium: "border-neutral-800/20 bg-neutral-900/10 text-neutral-900",
  "Dev.to": "border-neutral-800/20 bg-neutral-900/10 text-neutral-900",
  Substack: "border-orange-600/25 bg-orange-500/10 text-orange-700",
  Hashnode: "border-blue-600/25 bg-blue-600/10 text-blue-700",
  External: "border-border bg-secondary text-heading",
};

export function ArticlesSection() {
  return (
    <section id="articles" className="py-[60px]">
      <div className="container space-y-10">
        <SectionHeader
          title="Articles & Writing"
          description="Technical articles, architecture breakdowns, and engineering notes published from real production operations."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => {
            const isInternal = article.url.startsWith("/");
            const targetHref = isInternal
              ? withTrailingSlash(article.url)
              : article.url;
            return (
              <article
                key={article.id}
                className="group flex h-full flex-col justify-between rounded-[14px] border-b-[4px] border-white bg-white p-6 shadow-devfolio transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0062d1] hover:shadow-devfolio-card"
              >
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
                        platformBadgeStyles[article.platform]
                      )}
                    >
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
                      <a
                        href={targetHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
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
                      <span>Read article</span>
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
          })}
        </div>

        <div className="flex justify-center pt-2">
          <Link
            href="/articles/"
            className="inline-flex items-center gap-2 rounded-full border border-[#0062d1]/30 bg-white px-6 py-2.5 text-sm font-medium text-[#0062d1] shadow-sm transition-colors hover:bg-[#0062d1] hover:text-white"
          >
            <span>View all engineering articles</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
