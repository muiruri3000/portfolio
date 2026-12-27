import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SmartImage } from "@/components/common/SmartImage";
import { articles as defaultArticles } from "@/data/articles";
import { getArticlesData, getProfileData } from "@/lib/content";
import { getRequestNonce } from "@/lib/nonce";
import {
  buildTechArticleJsonLd,
  getArticlePrimaryImage,
  safeJsonLdStringify,
} from "@/lib/seo-schema";
import { getSiteUrl, parsePublishedDate, withTrailingSlash } from "@/lib/utils";

export const revalidate = 3600;

export function generateStaticParams() {
  return defaultArticles
    .filter((item) => Boolean(item.sections && item.sections.length > 0))
    .map((item) => ({ slug: item.id }));
}

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const [allArticles, profile] = await Promise.all([
    getArticlesData(),
    getProfileData(),
  ]);
  const article = allArticles.find((item) => item.id === slug);

  if (!article) {
    return { title: "Article Not Found" };
  }

  const canonical = `${getSiteUrl()}/articles/${article.id}/`;
  const ogImage = getArticlePrimaryImage(article);
  const publishedTime = parsePublishedDate(
    article.publishedDate,
    "2026-12-24"
  ).toISOString();

  return {
    title: article.title,
    description: article.summary,
    keywords: article.tags,
    alternates: { canonical },
    openGraph: {
      title: article.title,
      description: article.summary,
      url: canonical,
      type: "article",
      publishedTime,
      authors: [profile.fullName],
      tags: article.tags,
      images: [{ url: ogImage, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.summary,
      images: [ogImage],
    },
  };
}

import type { ExternalArticle } from "@/types/portfolio";

function getRelatedArticles(
  current: ExternalArticle,
  allArticles: ExternalArticle[],
  limit = 4
): ExternalArticle[] {
  const currentTags = new Set(
    (current.tags ?? []).map((t) => t.toLowerCase())
  );
  const currentTokens = new Set(
    `${current.title} ${(current.tags ?? []).join(" ")}`
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((tok) => tok.length >= 3 && !["the", "and", "for", "with", "from", "how", "why", "one", "your", "not", "new"].includes(tok))
  );

  return allArticles
    .filter((item) => item.id !== current.id && item.url.startsWith("/"))
    .map((item) => {
      let score = 0;
      for (const tag of item.tags ?? []) {
        if (currentTags.has(tag.toLowerCase())) {
          score += 3;
        }
      }
      const itemTokens = `${item.title} ${(item.tags ?? []).join(" ")}`
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((tok) => tok.length >= 3);
      for (const tok of new Set(itemTokens)) {
        if (currentTokens.has(tok)) {
          score += 1;
        }
      }
      const publishedMs = parsePublishedDate(item.publishedDate, "2026-01-01").getTime();
      return { item, score, publishedMs };
    })
    .sort((a, b) => b.score - a.score || b.publishedMs - a.publishedMs)
    .slice(0, limit)
    .map(({ item }) => item);
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const [allArticles, profile, nonce] = await Promise.all([
    getArticlesData(),
    getProfileData(),
    getRequestNonce(),
  ]);
  const article = allArticles.find((item) => item.id === slug);

  if (!article || !article.sections) {
    notFound();
  }

  const articleJsonLd = buildTechArticleJsonLd(article, profile.fullName);
  const relatedArticles = getRelatedArticles(article, allArticles, 4);

  return (
    <div className="bg-background py-14">
      <script
        nonce={nonce}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdStringify(articleJsonLd),
        }}
      />
      <article className="container max-w-3xl space-y-8">
        <div>
          <Link
            href="/articles/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0062d1] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Engineering Articles</span>
          </Link>
        </div>

        <header className="space-y-4 rounded-[14px] bg-white p-8 shadow-devfolio">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center rounded-full border border-[#0062d1]/25 bg-[#0062d1]/10 px-2.5 py-0.5 font-semibold text-[#0062d1]">
              {article.platform}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{article.publishedDate}</span>
            </span>
            {article.readTime && (
              <span className="inline-flex items-center gap-1 font-mono text-muted-foreground">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{article.readTime}</span>
              </span>
            )}
          </div>

          <h1 className="font-display text-2xl font-bold leading-tight text-heading sm:text-3xl">
            {article.title}
          </h1>

          {article.summary && (
            <p className="text-base leading-relaxed text-foreground">
              {article.summary}
            </p>
          )}

          {article.tags && article.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {article.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="font-mono text-[11px]">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </header>

        <div className="space-y-8 rounded-[14px] bg-white p-8 shadow-devfolio">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-display text-xl font-bold text-heading">
                {section.heading}
              </h2>

              {section.paragraphs?.map((paragraph, idx) => (
                <p
                  key={idx}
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
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx}>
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

              {section.images && section.images.length > 0 && (
                <div className="space-y-5 pt-2">
                  {section.images.map((img) => (
                    <figure
                      key={img.src}
                      className="overflow-hidden rounded-xl border border-border bg-slate-50 shadow-sm"
                    >
                      <SmartImage
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-auto block"
                        loading="lazy"
                      />
                      {img.caption && (
                        <figcaption className="border-t border-border bg-white px-4 py-2.5 text-xs text-muted-foreground">
                          {img.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {relatedArticles.length > 0 && (
          <section
            aria-labelledby="related-articles-heading"
            className="space-y-4 rounded-[14px] bg-white p-6 shadow-devfolio"
          >
            <div className="flex items-center justify-between gap-2">
              <h2
                id="related-articles-heading"
                className="font-display text-base font-bold text-heading"
              >
                Related Engineering Articles
              </h2>
              <Link
                href="/articles/"
                className="text-xs font-medium text-[#0062d1] hover:underline"
              >
                View all
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  href={withTrailingSlash(rel.url)}
                  className="group rounded-lg border border-border p-3.5 transition-colors hover:border-[#0062d1]"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {rel.platform} · {rel.publishedDate}
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-heading group-hover:text-[#0062d1]">
                    {rel.title}
                  </p>
                  {rel.tags && rel.tags.length > 0 && (
                    <p className="mt-2 font-mono text-[10px] text-muted-foreground">
                      {rel.tags.slice(0, 3).join(" · ")}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          </section>
        )}

        <section
          aria-labelledby="related-work-heading"
          className="space-y-4 rounded-[14px] bg-white p-6 shadow-devfolio"
        >
          <h2
            id="related-work-heading"
            className="font-display text-base font-bold text-heading"
          >
            Related Production Case Studies
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <Link
              href="/projects/ruiru-titans/"
              className="group rounded-lg border border-border p-3.5 transition-colors hover:border-[#0062d1]"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#0062d1]">
                Production Case Study
              </p>
              <p className="mt-1 font-display text-sm font-bold text-heading group-hover:text-[#0062d1]">
                Ruiru Titans — Multi-App k3s GitOps &amp; Observability Platform
              </p>
            </Link>
            <Link
              href="/projects/aws-cloud-iac-observability/"
              className="group rounded-lg border border-border p-3.5 transition-colors hover:border-[#0062d1]"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#0062d1]">
                AWS Architecture Proof
              </p>
              <p className="mt-1 font-display text-sm font-bold text-heading group-hover:text-[#0062d1]">
                AWS Multi-AZ VPC, IaC &amp; CloudWatch/Prometheus Observability
              </p>
            </Link>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] bg-white p-6 shadow-devfolio">
          <div>
            <p className="font-display text-sm font-bold text-heading">
              Written by {profile.fullName}
            </p>
            <p className="text-xs text-muted-foreground">{profile.headline}</p>
          </div>
          <Link
            href="/contact/"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0062d1] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0062d1]/85"
          >
            <span>Discuss cloud or Kubernetes architecture</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </footer>
      </article>
    </div>
  );
}
