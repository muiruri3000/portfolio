import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://muiruri.top"
  );
}

/**
 * Ensures internal route paths match Next.js `trailingSlash: true` without
 * altering external URLs, anchors, or static file extensions (.xml, .pdf, etc.).
 */
export function withTrailingSlash(urlOrPath: string): string {
  if (!urlOrPath) return "/";
  if (
    urlOrPath.startsWith("http://") ||
    urlOrPath.startsWith("https://") ||
    urlOrPath.startsWith("mailto:") ||
    urlOrPath.startsWith("#")
  ) {
    return urlOrPath;
  }

  const hashIndex = urlOrPath.indexOf("#");
  const beforeHash = hashIndex >= 0 ? urlOrPath.slice(0, hashIndex) : urlOrPath;
  const hash = hashIndex >= 0 ? urlOrPath.slice(hashIndex) : "";

  const queryIndex = beforeHash.indexOf("?");
  const pathname =
    queryIndex >= 0 ? beforeHash.slice(0, queryIndex) : beforeHash;
  const query = queryIndex >= 0 ? beforeHash.slice(queryIndex) : "";

  if (!pathname || pathname === "/") {
    return `/${query}${hash}`;
  }

  // Leave file paths (e.g. /sitemap.xml, /docs/cv.pdf) untouched
  if (/\.[a-z0-9]+$/i.test(pathname)) {
    return `${pathname}${query}${hash}`;
  }

  const normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return `${normalizedPath}${query}${hash}`;
}

const MONTH_MAP: Record<string, string> = {
  jan: "01",
  feb: "02",
  mar: "03",
  apr: "04",
  may: "05",
  jun: "06",
  jul: "07",
  aug: "08",
  sep: "09",
  oct: "10",
  nov: "11",
  dec: "12",
};

/**
 * Deterministically parses human-readable dates like "Dec 2026" or ISO strings
 * so sitemap `<lastmod>` values reflect real content dates instead of build time.
 */
export function parsePublishedDate(
  raw?: string,
  fallbackIso = "2026-12-24"
): Date {
  if (raw) {
    const trimmed = raw.trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
      const parsed = new Date(trimmed);
      if (!Number.isNaN(parsed.getTime())) return parsed;
    }
    const monthYear = /^([A-Za-z]{3,9})\s+(\d{4})$/.exec(trimmed);
    if (monthYear) {
      const monthKey = monthYear[1].slice(0, 3).toLowerCase();
      const mm = MONTH_MAP[monthKey];
      if (mm) {
        return new Date(`${monthYear[2]}-${mm}-01T00:00:00.000Z`);
      }
    }
  }
  return new Date(`${fallbackIso}T00:00:00.000Z`);
}

export function splitEmailParts(email: string): {
  user: string;
  domain: string;
} {
  const idx = email.indexOf("@");
  if (idx === -1) return { user: email, domain: "" };
  return {
    user: email.slice(0, idx),
    domain: email.slice(idx + 1),
  };
}
