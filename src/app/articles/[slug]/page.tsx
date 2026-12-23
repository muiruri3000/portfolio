import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { articles } from "@/data/articles";
import { profile } from "@/data/profile";
import { getSiteUrl } from "@/lib/utils";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

const internalArticles = articles.filter(
  (article) => article.url.startsWith("/") && article.sections && article.sections.length > 0
);

export function generateStaticParams() {
  return internalArticles.map((article) => ({ slug: article.id }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = internalArticles.find((item) => item.id === slug);

  if (!article) {
    return { title: "Article Not Found" };
  }

  const canonical = `${getSiteUrl()}/articles/${article.id}/`;

  return {
    title: `${article.title} | ${profile.name}`,
    description: article.summary,
    alternates: { canonical },
    openGraph: {
      title: article.title,
      description: article.summary,
      url: canonical,
      type: "article",
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = internalArticles.find((item) => item.id === slug);

  if (!article || !article.sections) {
    notFound();
  }

  return (
    <div className="bg-background py-14">
      <article className="container max-w-3xl space-y-8">
        <div>
          <Link
            href="/#articles"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0078ff] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Articles</span>
          </Link>
        </div>

        <header className="space-y-4 rounded-[14px] bg-white p-8 shadow-devfolio">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center rounded-full border border-[#0078ff]/25 bg-[#0078ff]/10 px-2.5 py-0.5 font-semibold text-[#0078ff]">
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
                <div className="rounded-lg border-l-4 border-[#0078ff] bg-[#0078ff]/5 px-4 py-3 text-sm leading-relaxed text-heading">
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
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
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

        <footer className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] bg-white p-6 shadow-devfolio">
          <div>
            <p className="font-display text-sm font-bold text-heading">
              Written by {profile.fullName}
            </p>
            <p className="text-xs text-muted-foreground">{profile.headline}</p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full bg-[#0078ff] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0078ff]/85"
          >
            Discuss cloud or Kubernetes architecture
          </Link>
        </footer>
      </article>
    </div>
  );
}
