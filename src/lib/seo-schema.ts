import { certifications, education, profile } from "@/data/profile";
import type { ExternalArticle, ProjectCaseStudy } from "@/types/portfolio";
import { getSiteUrl, parsePublishedDate } from "@/lib/utils";

/**
 * Escapes `<` (to prevent `</script>` breakouts) and encodes email `@` / `mailto:`
 * using standard RFC 8259 JSON `\uXXXX` escapes so JSON.parse / Google Schema.org
 * decode the exact string while Cloudflare's edge HTML scanner never injects
 * un-nonced `email-decode.min.js`.
 */
export function safeJsonLdStringify(payload: unknown): string {
  return JSON.stringify(payload)
    .replace(/</g, "\\u003c")
    .replace(/mailto:/gi, "mailto\\u003a")
    .replace(
      /([A-Za-z0-9._%+-])@([A-Za-z0-9.-]+\.[A-Za-z]{2,})/g,
      "$1\\u0040$2"
    );
}

export function buildSiteGraphJsonLd() {
  const siteUrl = getSiteUrl();
  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.fullName,
        alternateName: profile.name,
        jobTitle: profile.headline,
        description: profile.subheadline,
        url: `${siteUrl}/`,
        email: `mailto:${profile.email}`,
        sameAs: [profile.githubUrl, profile.linkedinUrl],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Nairobi",
          addressCountry: "KE",
        },
        knowsAbout: [
          "Python",
          "Django",
          "PostgreSQL",
          "AWS Solutions Architecture",
          "Kubernetes (k3s)",
          "Docker",
          "Terraform",
          "Argo CD GitOps",
          "Model Context Protocol (MCP)",
          "Multi-Tenant SaaS Architecture",
          "Double-Entry Financial Ledgers",
          "M-Pesa C2B & Bank Payment Reconciliation",
          "Next.js",
          "TypeScript",
          "Prometheus & Grafana Observability",
        ],
        alumniOf: education.map((edu) => ({
          "@type": "EducationalOrganization",
          name: edu.institution,
        })),
        hasCredential: certifications.map((cert) => ({
          "@type": "EducationalOccupationalCredential",
          name: cert.name,
          credentialCategory: "Professional Certification",
          dateCreated: cert.year,
          recognizedBy: {
            "@type": "Organization",
            name: cert.issuer,
          },
        })),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${siteUrl}/`,
        name: `${profile.name} — ${profile.headline}`,
        description: profile.subheadline,
        inLanguage: "en",
        author: { "@id": personId },
        publisher: { "@id": personId },
      },
    ],
  };
}

export function buildFaqJsonLd(
  items: ReadonlyArray<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildProjectCaseStudyJsonLd(project: ProjectCaseStudy) {
  const siteUrl = getSiteUrl();
  const personId = `${siteUrl}/#person`;
  const pageUrl = `${siteUrl}/projects/${project.slug}/`;
  const isLiveSoftware =
    project.status === "Production" && Boolean(project.liveUrl);

  const workEntity = isLiveSoftware
    ? {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#software`,
        name: `${project.name} — ${project.shortTitle}`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: project.liveUrl,
        mainEntityOfPage: pageUrl,
        description: project.summaryPlain || project.tagline,
        image: `${siteUrl}${project.coverImage.src}`,
        keywords: project.stack.join(", "),
        author: { "@id": personId },
        creator: { "@id": personId },
      }
    : {
        "@type": "TechArticle",
        "@id": `${pageUrl}#case-study`,
        headline: `${project.name} — ${project.shortTitle}`,
        mainEntityOfPage: pageUrl,
        url: pageUrl,
        description: project.summaryPlain || project.tagline,
        image: `${siteUrl}${project.coverImage.src}`,
        keywords: project.stack.join(", "),
        author: { "@id": personId },
        publisher: { "@id": personId },
      };

  return {
    "@context": "https://schema.org",
    "@graph": [
      workEntity,
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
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
            name: "Projects",
            item: `${siteUrl}/projects/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export function getArticlePrimaryImage(article: ExternalArticle): string {
  for (const section of article.sections ?? []) {
    if (section.images && section.images.length > 0) {
      return section.images[0].src;
    }
  }
  const tagText = (article.tags ?? []).join(" ").toLowerCase();
  if (tagText.includes("k3s") || tagText.includes("kubernetes")) {
    return "/images/projects/ruirutitans-architecture.jpg";
  }
  return "/images/projects/rentflow-architecture.jpg";
}

export function buildTechArticleJsonLd(
  article: ExternalArticle,
  authorFullName = profile.fullName
) {
  const siteUrl = getSiteUrl();
  const personId = `${siteUrl}/#person`;
  const pageUrl = `${siteUrl}/articles/${article.id}/`;
  const isoDate = parsePublishedDate(
    article.publishedDate,
    "2026-12-24"
  ).toISOString();
  const imageSrc = getArticlePrimaryImage(article);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${pageUrl}#article`,
        mainEntityOfPage: pageUrl,
        url: pageUrl,
        headline: article.title,
        description: article.summary ?? article.title,
        datePublished: isoDate,
        dateModified: isoDate,
        inLanguage: "en",
        image: `${siteUrl}${imageSrc}`,
        keywords: (article.tags ?? []).join(", "),
        author: {
          "@type": "Person",
          "@id": personId,
          name: authorFullName,
        },
        publisher: { "@id": personId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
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
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
