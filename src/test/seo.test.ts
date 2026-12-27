// @vitest-environment node
import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { generateMetadata as generateArticleMetadata } from "@/app/articles/[slug]/page";
import { generateMetadata as generateProjectMetadata } from "@/app/projects/[slug]/page";
import { articles } from "@/data/articles";
import { projects } from "@/data/projects";
import { faqItems } from "@/data/faqs";
import {
  buildFaqJsonLd,
  buildProjectCaseStudyJsonLd,
  buildSiteGraphJsonLd,
  buildTechArticleJsonLd,
  safeJsonLdStringify,
} from "@/lib/seo-schema";
import { parsePublishedDate, withTrailingSlash } from "@/lib/utils";

describe("Technical SEO & Crawl Hygiene", () => {
  it("normalizes internal route paths to trailing slashes while preserving external/file URLs", () => {
    expect(withTrailingSlash("/about")).toBe("/about/");
    expect(withTrailingSlash("/projects/rentflow")).toBe("/projects/rentflow/");
    expect(withTrailingSlash("/contact?intent=client")).toBe(
      "/contact/?intent=client"
    );
    expect(withTrailingSlash("/docs/Joseph_Muiruri_CV.pdf")).toBe(
      "/docs/Joseph_Muiruri_CV.pdf"
    );
    expect(withTrailingSlash("https://github.com/muiruri3000")).toBe(
      "https://github.com/muiruri3000"
    );
  });

  it("parses human-readable article dates deterministically", () => {
    expect(parsePublishedDate("Dec 2026").toISOString()).toBe(
      "2026-12-01T00:00:00.000Z"
    );
    expect(parsePublishedDate("2026-11-15").toISOString()).toBe(
      "2026-11-15T00:00:00.000Z"
    );
  });

  it("blocks /admin/, /api/, and /healthz/ in robots.txt and points to sitemap.xml", () => {
    const config = robots();
    const rules = Array.isArray(config.rules) ? config.rules : [config.rules];
    expect(rules[0].disallow).toEqual(["/admin/", "/api/", "/healthz/"]);
    expect(config.sitemap).toBe("https://muiruri.top/sitemap.xml");
  });

  it("emits exclusively trailing-slash URLs in sitemap.xml including /articles/ hub", async () => {
    const entries = await sitemap();
    expect(entries.length).toBeGreaterThanOrEqual(13);
    const urls = entries.map((e) => e.url);
    expect(urls).toContain("https://muiruri.top/articles/");
    for (const entry of entries) {
      expect(entry.url.endsWith("/")).toBe(true);
      expect(entry.lastModified).toBeInstanceOf(Date);
    }
  });

  it("includes OpenGraph & Twitter preview images and avoids title duplication on articles", async () => {
    const meta = await generateArticleMetadata({
      params: Promise.resolve({ slug: "alpine-musl-ndots-k3s-dns-debugging" }),
    });
    expect(String(meta.title)).not.toContain("| Joseph Muiruri");
    expect(meta.alternates?.canonical).toBe(
      "https://muiruri.top/articles/alpine-musl-ndots-k3s-dns-debugging/"
    );
    expect(meta.openGraph?.images).toBeDefined();
    expect(meta.twitter?.images).toEqual([
      "/images/articles/k3s-alpine-ndots-dns-architecture.png",
    ]);
  });

  it("emits trailing-slash canonical and OpenGraph URL on project case studies", async () => {
    const meta = await generateProjectMetadata({
      params: Promise.resolve({ slug: "rentflow" }),
    });
    expect(meta.alternates?.canonical).toBe("/projects/rentflow/");
    expect(meta.openGraph?.url).toBe("/projects/rentflow/");
  });
});

describe("Structured Data (Schema.org JSON-LD)", () => {
  it("escapes < and email tokens in safeJsonLdStringify while round-tripping cleanly via JSON.parse", () => {
    const serialized = safeJsonLdStringify({
      title: "</script><script>alert(1)",
      email: "mailto:joseph.m.muiruri094@gmail.com",
    });
    expect(serialized).not.toContain("</script>");
    expect(serialized).not.toContain("mailto:");
    expect(serialized).not.toContain("muiruri094@gmail.com");
    const parsed = JSON.parse(serialized) as { title: string; email: string };
    expect(parsed.email).toBe("mailto:joseph.m.muiruri094@gmail.com");
  });

  it("builds enriched Person + WebSite graph with credentials and technical entities", () => {
    const graph = buildSiteGraphJsonLd();
    expect(graph["@graph"]).toHaveLength(2);
    const person = graph["@graph"][0] as Record<string, unknown>;
    expect(person["@type"]).toBe("Person");
    expect((person.hasCredential as unknown[]).length).toBeGreaterThanOrEqual(5);
    expect((person.knowsAbout as string[])).toContain(
      "Model Context Protocol (MCP)"
    );
  });

  it("builds FAQPage JSON-LD synchronized with homepage faqItems", () => {
    const faqSchema = buildFaqJsonLd(faqItems);
    expect(faqSchema["@type"]).toBe("FAQPage");
    expect(faqSchema.mainEntity).toHaveLength(faqItems.length);
  });

  it("uses SoftwareApplication for live production apps and TechArticle for IaC proofs", () => {
    const rentflow = projects.find((p) => p.slug === "rentflow")!;
    const awsProof = projects.find(
      (p) => p.slug === "aws-cloud-iac-observability"
    )!;

    const rentflowGraph = buildProjectCaseStudyJsonLd(rentflow);
    expect(
      (rentflowGraph["@graph"][0] as Record<string, unknown>)["@type"]
    ).toBe("SoftwareApplication");
    expect(
      (rentflowGraph["@graph"][1] as Record<string, unknown>)["@type"]
    ).toBe("BreadcrumbList");

    const awsGraph = buildProjectCaseStudyJsonLd(awsProof);
    expect((awsGraph["@graph"][0] as Record<string, unknown>)["@type"]).toBe(
      "TechArticle"
    );
  });

  it("builds TechArticle + BreadcrumbList JSON-LD with ISO dates for articles", () => {
    const article = articles[0];
    const articleGraph = buildTechArticleJsonLd(article);
    const entity = articleGraph["@graph"][0] as Record<string, unknown>;
    expect(entity["@type"]).toBe("TechArticle");
    expect(entity.datePublished).toBe("2026-12-01T00:00:00.000Z");
    expect(entity.url).toBe(`https://muiruri.top/articles/${article.id}/`);
  });
});
