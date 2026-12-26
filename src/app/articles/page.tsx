import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar, Clock } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { getArticlesData } from "@/lib/content";
import { getRequestNonce } from "@/lib/nonce";
import { safeJsonLdStringify } from "@/lib/seo-schema";
import { getSiteUrl, withTrailingSlash } from "@/lib/utils";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Engineering Articles & Architecture Notes",
  description:
    "Production incident postmortems, Kubernetes (k3s) and Traefik reliability notes, AWS Amplify Gen 3 vs VPS cost analyses, and backend architecture write-ups by Joseph Muiruri.",
  alternates: { canonical: "/articles/" },
  openGraph: {
    title: "Engineering Articles & Architecture Notes | Joseph Muiruri",
    description:
      "Production incident postmortems, Kubernetes (k3s) debugging notes, AWS Amplify Gen 3 deployments, and backend engineering articles.",
    url: "/articles/",
    images: [
      {
        url: "/images/projects/ruirutitans-architecture.jpg",
        width: 1344,
        height: 756,
        alt: "Kubernetes (k3s) GitOps & Cloud Engineering Articles — Joseph Muiruri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Articles & Architecture Notes | Joseph Muiruri",
    description:
      "Production incident postmortems, Kubernetes (k3s) debugging notes, and AWS architecture articles.",
    images: ["/images/projects/ruirutitans-architecture.jpg"],
  },
};

export default async function ArticlesIndexPage() {
  const [articles, nonce] = await Promise.all([
    getArticlesData(),
    getRequestNonce(),
  ]);
  const siteUrl = getSiteUrl();

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteUrl}/articles/#collection`,
        url: `${siteUrl}/articles/`,
        name: "Engineering Articles & Architecture Notes — Joseph Muiruri",
        description:
          "Technical write-ups and production debugging notes across Kubernetes (k3s), AWS, Next.js, Django, and governed AI systems.",
        isPartOf: { "@id": `${siteUrl}/#website` },
        author: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/articles/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Articles",
            item: `${siteUrl}/articles/`,
          },
        ],
      },
    ],
  };

  return (
    <section className="py-14 sm:py-20">
      <script
        nonce={nonce}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdStringify(collectionJsonLd),
        }}
      />
      <div className="container space-y-12">
        <SectionHeader
          as="h1"
          eyebrow="Engineering Writing"
          title="Articles & Production Postmortems"
          description="Hands-on architecture breakdowns, Kubernetes (k3s) debugging reports, and AWS deployment trade-offs documented from operating real production workloads."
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
                className="group flex h-full flex-col justify-between rounded-[14px] border-b-[4px] border-white bg-white p-6 shadow-devfolio transition-all duration-300 hover:-translate-y-1 hover:border-[#0062d1] hover:shadow-devfolio-card"
              >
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

                  <h2 className="font-display text-lg font-bold leading-snug text-heading transition-colors group-hover:text-[#0062d1]">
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
                  </h2>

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
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] bg-white p-6 shadow-devfolio">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-heading">
              Explore the Production Systems Behind These Notes
            </h2>
            <p className="text-sm text-muted-foreground">
              Inspect full system architecture diagrams, zero-trust AI governance,
              and verified production metrics across RentFlow, CleaHub, Ruiru
              Titans, and AWS IaC proofs.
            </p>
          </div>
          <Link
            href="/projects/"
            className="inline-flex items-center gap-2 rounded-full bg-[#0062d1] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0062d1]/85"
          >
            <span>View Case Studies</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
