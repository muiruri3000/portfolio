import type { MetadataRoute } from "next";
import { getArticlesData, getProjectsData } from "@/lib/content";
import {
  getSiteUrl,
  parsePublishedDate,
  withTrailingSlash,
} from "@/lib/utils";

export const revalidate = 3600;

const SITE_LAST_UPDATED = new Date("2026-12-25T00:00:00.000Z");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const [projects, articles] = await Promise.all([
    getProjectsData(),
    getArticlesData(),
  ]);

  const staticRoutes = [
    "/",
    "/projects/",
    "/articles/",
    "/capabilities/",
    "/about/",
    "/contact/",
  ].map((route) => ({
    url: `${baseUrl}${withTrailingSlash(route)}`,
    lastModified: SITE_LAST_UPDATED,
    changeFrequency: "monthly" as const,
    priority: route === "/" ? 1 : 0.8,
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}${withTrailingSlash(`/projects/${project.slug}`)}`,
    lastModified: SITE_LAST_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const articleRoutes = articles
    .filter((article) => article.url.startsWith("/"))
    .map((article) => ({
      url: `${baseUrl}${withTrailingSlash(article.url)}`,
      lastModified: parsePublishedDate(article.publishedDate, "2026-12-24"),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    }));

  return [...staticRoutes, ...projectRoutes, ...articleRoutes];
}
