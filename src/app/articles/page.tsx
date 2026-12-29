import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { CategorizedArticlesGrid } from "@/components/articles/CategorizedArticlesGrid";
import { getArticlesData } from "@/lib/content";
import { getRequestNonce } from "@/lib/nonce";
import { safeJsonLdStringify } from "@/lib/seo-schema";
import { getSiteUrl } from "@/lib/utils";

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

        <CategorizedArticlesGrid articles={articles} />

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
