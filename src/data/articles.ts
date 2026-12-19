import type { ExternalArticle } from "@/types/portfolio";

/**
 * External articles & technical writing published on LinkedIn, Medium, Dev.to, etc.
 *
 * To publish an article on your portfolio, add an object to the `articles` array below:
 *
 * {
 *   id: "governed-mcp-django",
 *   title: "Building a Zero-Trust MCP Server Inside Django for Financial Data",
 *   platform: "LinkedIn", // "LinkedIn" | "Medium" | "Dev.to" | "Substack" | "Hashnode" | "External"
 *   url: "https://www.linkedin.com/pulse/...",
 *   publishedDate: "Dec 2026",
 *   summary: "How we enforced ORM-level multi-tenant isolation and deterministic ledger grounding.",
 *   tags: ["Django", "MCP", "AI Governance"],
 * },
 */
export const articles: ExternalArticle[] = [];
