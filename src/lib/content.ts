import { unstable_cache } from "next/cache";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { withTrailingSlash } from "@/lib/utils";
import {
  profile as defaultProfile,
  experience as defaultExperience,
  certifications as defaultCertifications,
} from "@/data/profile";
import { projects as defaultProjects } from "@/data/projects";
import { articles as defaultArticles } from "@/data/articles";
import { capabilities as defaultCapabilities } from "@/data/capabilities";
import type {
  ArticlePlatform,
  ArticleSection,
  CapabilityItem,
  CertificationItem,
  ExperienceItem,
  ExternalArticle,
  ProjectCaseStudy,
  ProjectCategory,
  ProjectStatus,
} from "@/types/portfolio";

async function withContentCache<T>(
  key: string,
  loader: () => Promise<T>
): Promise<T> {
  if (process.env.VITEST) {
    return loader();
  }
  try {
    const cached = unstable_cache(loader, [`portfolio-${key}`], {
      revalidate: 3600,
      tags: ["portfolio-content"],
    });
    return await cached();
  } catch {
    return loader();
  }
}

export async function getProfileData() {
  return withContentCache("profile", async () => {
    if (!isDatabaseConfigured()) return defaultProfile;
    try {
      const row = await prisma.profileSettings.findUnique({
        where: { id: "default" },
      });
      if (!row) return defaultProfile;
      return {
        ...defaultProfile,
        name: row.name,
        fullName: row.fullName,
        headline: row.headline,
        subheadline: row.subheadline,
        location: row.location,
        availability: row.availability,
        email: row.email,
        githubUrl: row.githubUrl,
        linkedinUrl: row.linkedinUrl,
        cvPath: row.cvPath,
        targetRoles: row.targetRoles as string[],
        bioParagraphs: row.bioParagraphs as string[],
        workingPrinciples: row.workingPrinciples as {
          title: string;
          detail: string;
        }[],
      };
    } catch {
      return defaultProfile;
    }
  });
}

export async function getProjectsData(): Promise<ProjectCaseStudy[]> {
  return withContentCache("projects", async () => {
    if (!isDatabaseConfigured()) return defaultProjects;
    try {
      const rows = await prisma.project.findMany({
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      });
      if (rows.length === 0) return defaultProjects;
      return rows.map((row) => ({
        slug: row.slug,
        name: row.name,
        shortTitle: row.shortTitle,
        tagline: row.tagline,
        status: row.status as ProjectStatus,
        category: row.category as ProjectCategory,
        timeframe: row.timeframe,
        audience: row.audience,
        featured: row.featured,
        liveUrl: row.liveUrl ?? undefined,
        liveLabel: row.liveLabel ?? undefined,
        repoUrl: row.repoUrl ?? undefined,
        summaryPlain: row.summaryPlain,
        problem: row.problem,
        constraints: row.constraints as string[],
        myContribution: row.myContribution as string[],
        solution: row.solution as string[],
        architectureSummary: row.architectureSummary,
        technicalDecisions: row.technicalDecisions as {
          decision: string;
          rationale: string;
        }[],
        aiAndIntegrations:
          (row.aiAndIntegrations as ProjectCaseStudy["aiAndIntegrations"]) ??
          undefined,
        reliabilityAndSecurity: row.reliabilityAndSecurity as string[],
        outcomes: row.outcomes as unknown as ProjectCaseStudy["outcomes"],
        outcomeCaveat: row.outcomeCaveat ?? "",
        reflection: row.reflection as unknown as ProjectCaseStudy["reflection"],
        stack: row.stack as string[],
        coverImage: row.coverImage as unknown as ProjectCaseStudy["coverImage"],
        architectureDiagrams:
          row.architectureDiagrams as unknown as ProjectCaseStudy["architectureDiagrams"],
        screenshots:
          row.screenshots as unknown as ProjectCaseStudy["screenshots"],
        useCustomArchitectureDiagram:
          (row.useCustomArchitectureDiagram as "cleahub" | null) ?? undefined,
        relatedSlugs: row.relatedSlugs as string[],
      }));
    } catch {
      return defaultProjects;
    }
  });
}

export async function getProjectBySlugData(
  slug: string
): Promise<ProjectCaseStudy | undefined> {
  const all = await getProjectsData();
  return all.find((p) => p.slug === slug);
}

export async function getArticlesData(
  includeUnpublished = false
): Promise<ExternalArticle[]> {
  return withContentCache(
    includeUnpublished ? "articles-all" : "articles-pub",
    async () => {
      if (!isDatabaseConfigured()) return defaultArticles;
      try {
        const rows = await prisma.article.findMany({
          orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        });
        if (rows.length === 0) return defaultArticles;

        // Merge DB rows with code-defined defaults so newly shipped articles in
        // src/data/articles.ts work immediately, while DB edits/unpublishes win.
        const bySlug = new Map<string, ExternalArticle>();
        for (const def of defaultArticles) {
          bySlug.set(def.id, def);
        }
        for (const row of rows) {
          if (!row.published && !includeUnpublished) {
            bySlug.delete(row.slug);
            continue;
          }
          const existing = bySlug.get(row.slug);
          bySlug.set(row.slug, {
            id: row.slug,
            title: row.title,
            platform: row.platform as ArticlePlatform,
            url: row.url.startsWith("/") ? withTrailingSlash(row.url) : row.url,
            publishedDate: row.publishedDate,
            readTime: row.readTime ?? existing?.readTime,
            summary: row.summary ?? existing?.summary,
            tags: row.tags as string[],
            sections:
              (row.sections as unknown as ArticleSection[] | null) ??
              existing?.sections,
          });
        }
        return Array.from(bySlug.values());
      } catch {
        return defaultArticles;
      }
    }
  );
}

export async function getCapabilitiesData(): Promise<CapabilityItem[]> {
  if (!isDatabaseConfigured()) return defaultCapabilities;
  try {
    const rows = await prisma.capability.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    if (rows.length === 0) return defaultCapabilities;
    return rows.map((row) => ({
      id: row.slug,
      title: row.title,
      summary: row.summary,
      businessValue: row.businessValue,
      evidenceProjects: row.evidenceProjects as CapabilityItem["evidenceProjects"],
      technologies: row.technologies as string[],
    }));
  } catch {
    return defaultCapabilities;
  }
}

export async function getExperienceData(): Promise<ExperienceItem[]> {
  if (!isDatabaseConfigured()) return defaultExperience;
  try {
    const rows = await prisma.experience.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    if (rows.length === 0) return defaultExperience;
    return rows.map((row) => ({
      role: row.role,
      organization: row.organization,
      period: row.period,
      summary: row.summary,
      highlights: row.highlights as string[],
    }));
  } catch {
    return defaultExperience;
  }
}

export async function getCertificationsData(): Promise<CertificationItem[]> {
  if (!isDatabaseConfigured()) return defaultCertifications;
  try {
    const rows = await prisma.certification.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    if (rows.length === 0) return defaultCertifications;
    return rows.map((row) => ({
      name: row.name,
      issuer: row.issuer,
      year: row.year,
      badgeSrc: row.badgeSrc ?? undefined,
      focus: row.focus,
    }));
  } catch {
    return defaultCertifications;
  }
}
