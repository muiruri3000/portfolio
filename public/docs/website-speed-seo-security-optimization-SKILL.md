---
name: website-speed-seo-security-optimization
description: >-
  End-to-end website optimization playbook for Core Web Vitals speed (LCP, CLS,
  INP, WebP/responsive srcSet, dynamic Pillow WebP media caching, parallel API +
  LCP preload, critical CSS inlining, zero-data client islands), technical SEO &
  search ranking (trailing-slash canonicals, dynamic sitemaps, Schema.org @graph
  JSON-LD, topic hubs, OpenGraph/Twitter CTR cards), browser security
  (per-request CSP nonces without unsafe-inline, Next.js 16 proxy.ts, Trusted
  Types TrustedHTML/TrustedScriptURL policies, Zod v4 jitless guard, COOP/HSTS,
  Cloudflare email-decode prevention), WCAG AA accessibility (4.5:1+ dual-theme
  contrast, 24x24px+ touch targets, GPU scaleX dots, sequential headings,
  redundant-alt prevention), and Chrome Lighthouse 4/4 Agentic Browsing
  (llms.txt, ARD v0.9 /.well-known/ard.json & ai-catalog.json, well-formed <dl>
  accessibility trees, and Headless Chrome + axe-core verification). Use whenever
  auditing, optimizing, launching, or fixing Lighthouse Performance,
  Accessibility, Best Practices, SEO, or Agentic Browsing scores across Next.js,
  Vite/React, Nginx/k3s, or Django web applications.
---

# Website Speed, SEO, Ranking, Security, Accessibility & Agentic Browsing Optimization

Follow this 7-phase engineering runbook whenever optimizing a website or web application for speed, Core Web Vitals, search ranking, Lighthouse 100s, browser security headers, WCAG AA accessibility, and `4/4` AI Agentic Browsing.

Read [references/stack-playbooks.md](./references/stack-playbooks.md) for copy-ready templates tailored to **Next.js App Router (15/16+)**, **Vite + React SPAs (Nginx / k3s / cPanel)**, and **Django + WhiteNoise + Pillow**.

---

## Phase 1: Speed & Core Web Vitals (LCP, CLS, INP, Payload & Caching)

1. **Static & CMS Responsive WebP + Intrinsic Dimensions (`CLS = 0.000`)**:
   - **Static repo images**: Run [scripts/generate_webp_manifest.py](./scripts/generate_webp_manifest.py) against `public/images` (or `src/assets`) to generate WebP siblings (`quality=86, method=6`, ~75–90% smaller; cap `5000px` RAW camera exports to `1600px` Retina WebP) plus `64w`/`96w`/`128w` Lanczos thumbnails (`< 2 KiB`) for `28px–64px` logos/badges/avatars, recording exact `width` and `height` in an image manifest.
   - Render via `<picture class="contents"><source type="image/webp" srcSet={...} sizes={...} /><img width={w} height={h} decoding="async" loading="lazy" /></picture>` (`SmartImage`), or set explicit `width` and `height` on **100%** of `<img>` tags.
   - **CMS / User-Uploaded Media (`/media/<sha256>.<ext>` in Django)**: Never use bare `django.views.static.serve` (which sends full `2400px` JPEGs with zero `Cache-Control`, causing Cloudflare to fall back to a `4h` default TTL). Serve `/media/` through an atomic disk-cached Pillow WebP downscaler (`?w=480&fmt=webp` for cards, `?w=960&fmt=webp` for hero slides, clamped to an allowlist `(256, 480, 640, 960, 1280, 1600)`, gracefully falling back to raw bytes if Pillow cannot decode synthetic test files).
   - **k3s / Single-VPS Memory Guardrail**: Prefer pre-generated WebP or disk-cached thumbnails over uncached runtime `sharp` `/_next/image` buffers inside memory-capped (`384Mi`) pods so concurrent crawlers never trigger `OOMKilled`.
   - Visually inspect generated architecture/diagram `.webp` files via `read_file` to confirm razor-sharp labels and lines.
2. **Eliminate LCP Resource Load Delay & Hero Bandwidth Contention**:
   - **Never render duplicate blurred CSS `background-image: url(...)` `<div>` backdrops behind a hero `<img>`**: Chrome often classifies the full-bleed background `<div>` as the LCP element (which cannot receive `fetchPriority="high"`), adding multi-second LCP delays. Replace decorative blurred backdrops and hero textures with zero-byte CSS radial gradients or blueprint grids so the sharp `<img fetchPriority="high" loading="eager" decoding="sync">` (or server-rendered `<h1>`/`<p>`) is the single unambiguous LCP element.
   - **Parallelize SPA Initial API Fetch + Dynamic LCP Preload**: In CSR/SPA portals whose hero slide comes from `/api/state/`, start `window.__INITIAL_STATE_PROMISE__ = fetch("/api/state/")` inside `<script src="/bootstrap-init.js" defer>` in `<head>` (classic `defer` runs non-render-blocking **before** `<script type="module">`), immediately inject `<link rel="preload" as="image" fetchpriority="high" href="...?w=960&fmt=webp">` when the JSON arrives, and hold off rendering fallback/seed `<img>` tags while `/api/state/` is in flight so stale fallback JPEGs never queue ahead of the live LCP image on 4G.
   - **Gate Off-Screen Carousel Slides**: In horizontal `translateX` carousels (where browsers eagerly fetch `loading="lazy"` siblings inside the same overflow track), mount `<img>` only for `Slide 0` / `Page 0` initially and preload `activeIdx + 1` after idle (`~2.8s`) or user interaction.
3. **Eliminate Render-Blocking CSS/Scripts & Webfont Swap CLS**:
   - **Next.js 15.2+ / 16+**: Enable `experimental: { inlineCss: true, optimizePackageImports: ["lucide-react"] }` in `next.config.ts` (note: in Next.js 16.5+, remove `partialPrefetching: true` if disabling `cacheComponents` for per-request CSP nonces).
   - **Vite SPAs**: Load `/bootstrap-init.js` with `defer` and convert `<link rel="preload" as="style" data-async-font="1">` to `rel="stylesheet"` inside `bootstrap-init.js` (`<noscript>` fallback) so zero third-party Google Font stylesheets block FCP.
   - **Fonts & Metric Overrides**: Set `preload: false` on secondary/code fonts and declare a metric-matched `@font-face` fallback (`size-adjust`, `ascent-override`, `descent-override`, `line-gap-override`) for display/scoreboard fonts (e.g. `Bebas Neue`) to eliminate webfont swap CLS.
   - **Self-Host Fonts with `next/font/local` (Eliminate CI Build Flakes)**: Prefer downloading deduplicated Latin variable `.woff2` files into `src/app/fonts/` and loading via `next/font/local` instead of `next/font/google`, which intermittently crashes GitHub Actions builds with `TypeError: Cannot read properties of null (reading '1')` in `next/font/dist/google/loader.js` when Google Fonts rate-limits runners.
4. **Eliminate Unused Client JavaScript & Excessive DOM Size**:
   - Keep Next.js content arrays (`projects.ts`, `articles.ts`, `faqs.ts`) in pure data modules (never import server data from a `"use client"` file!) and filter server-rendered grids with `<1 KB` client `data-filter` wrappers.
   - In React SPAs:
     - Move pure date/sort utility functions out of `100 KB+` view components (`FixturesView.jsx`) into `src/utils/` so Rollup/Vite actually splits `React.lazy` views out of the entry bundle.
     - Dynamically `import()` large offline fallback JSON (`defaultState.js`) **only** when the live API call fails.
     - Conditionally mount heavy lazy modals (`{isOpen && <AuthModal />}`) so closed modals and icon packs (`lucide-react`) are not downloaded on initial load.
     - Paginate/slice large homepage lists (`12` items initially + `"Show All N"` toggle) to keep total DOM elements well below `800`.
   - Set `"browserslist": ["defaults and fully supports es6-module", "maintained node versions"]` and `build.target: "es2022"` to strip legacy polyfills (`Array.prototype.at/flat`, `Object.hasOwn`).
5. **1-Year HTTP Cache Lifetimes & Compression**:
   - Hashed bundles (`/_next/static/*`, `/assets/*`, `js/[name]-[hash].js`) and SHA-256 content-addressed media (`/media/homepage/<24-hex>.<ext>`): `Cache-Control: public, max-age=31536000, immutable`.
   - **Django WhiteNoise Rule**: Always set `WHITENOISE_MAX_AGE = 31536000 if not DEBUG else 0` in `settings.py` (WhiteNoise otherwise defaults to `60s`, which Cloudflare overrides with a `4h` Browser Cache TTL). When keeping fixed entry filenames (`js/titans.js`, `css/titans.css`) for Django template tests, append `?v=<buildHash>` to entry tags in `dist/index.html` via a Vite `transformIndexHtml` plugin so every deploy busts CDN/browser cache cleanly.
   - Always serve `index.html` with `Cache-Control: no-cache, no-store, must-revalidate`.

---

## Phase 2: Technical SEO & Crawl Hygiene

1. **Trailing-Slash Alignment (`0` Redirect Hops)**:
   - Align every `<link rel="canonical">`, `openGraph.url`, `sitemap.xml` `<loc>`, and internal `<Link href>` with `trailingSlash` config.
   - Place `alternates: { canonical: "/" }` on the homepage `page.tsx` — **never** on `RootLayout` (otherwise subpages without explicit `alternates` inherit the root canonical and get de-indexed).
2. **Title Templates, `robots.txt` & Canonical Host (`301`/`308`)**:
   - Return bare `title: pageTitle` on child routes when `RootLayout` sets `title.template: "%s | Brand"`.
   - Disallow `/admin/`, `/dashboard/`, `/healthz/`, and internal `/api/` in `robots.txt` (while explicitly `Allow: /api/mcp/` and `Allow: /api/ai/` if advertising public agentic endpoints in `ard.json`), plus `X-Robots-Tag: noindex, nofollow` on admin/API/health routes.
   - Permanently redirect `www.<domain>` → `https://<domain>` (`308` / `301`).

---

## Phase 3: Structured Data (Schema.org `@graph`) & Social CTR

1. **Entity-Linked JSON-LD (`@id` Graph)**:
   - Emit `@context: "https://schema.org"` with `@graph` linking `Person` or `Organization` + `WebSite`, plus route-specific `SoftwareApplication`, `SportsTeam`, `ProfessionalService` / `LocalBusiness`, `TechArticle`, `CollectionPage`, `FAQPage` (sourced from the same data module as visible UI), and `BreadcrumbList`.
2. **XSS & Cloudflare-Safe Serialization (`safeJsonLdStringify`)**:
   - Escape `<` → `\u003c`, `mailto:` → `mailto\u003a`, and `user@domain` → `user\u0040domain`.
3. **Topic Hubs & Social Cards**:
   - Build indexable topic hubs (`/articles/`) with bidirectional internal links, and complete `openGraph` + `twitter` (`summary_large_image`) metadata on every public route.

---

## Phase 4: CSP Nonces, Trusted Types, COOP & Cloudflare Edge Compatibility

1. **Strict CSP Without `'unsafe-inline'` in `script-src`**:
   - **Next.js 15 (`src/middleware.ts`) / Next.js 16 (`src/proxy.ts`)**: Generate a fresh 16-byte cryptographic base64 nonce per request (`script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`). Never wrap `await headers()` in a `try/catch` during `next build` (only bypass when `NEXT_OUTPUT === "export"` or `VITEST`), and wrap DB queries in `unstable_cache` + `revalidateTag()` so dynamic SSR nonce stamping adds zero DB load.
   - **Static SPAs / Offline-First PWAs**: Use `script-src 'self'` with externalized `/bootstrap-init.js` (`0` executable inline scripts; note `script-src 'self'` still allows non-executable `<script type="application/ld+json">` blocks!), preserving static/ISR Service Worker SWR offline caching when required.
   - Always include `Cross-Origin-Opener-Policy: same-origin`, `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.
2. **Trusted Types (`require-trusted-types-for 'script'`) & Zod v4 Browser Guard**:
   - Define a `default` policy implementing **both** `createHTML` (explicitly allowing React 19's exact inert `h === "<scr"+"ipt></scr"+"ipt>"` literal AND guarding against self-blocking the bootstrap script itself during React 19 client-side reconciliation/hydration via `h.length < 2000 && h.indexOf("if(window.trustedTypes&&window.trustedTypes.createPolicy") === 0`, while blocking **all** other `<script|iframe|object|embed`, `on*=`, and `javascript:`; never embed a literal `</script>` closing tag inside an inline `<script>`) and `createScriptURL` (same-origin check) before React loads so React 18/19 `innerHTML` calls never throw `TrustedHTML` / `Blocked unsafe HTML` TypeErrors.
   - **Zod v4 Guard**: Call `z.config({ jitless: true })` in client-imported `zod@^4` schema modules so Zod skips its `new Function("")` probe under `require-trusted-types-for 'script'`.
3. **Cloudflare `email-decode.min.js` Prevention**:
   - Never include `@` in HTML `<input placeholder="...">` attributes, raw `mailto:`, or contiguous `user@domain.tld` text in SSR/static HTML; render emails via segmented `<span>`s (`ProtectedEmail`) so Cloudflare never mutates SSR DOM or injects un-nonced `email-decode.min.js`.

---

## Phase 5: WCAG AA Accessibility (`100/100`) & Zero Non-Composited Animations

1. **Dual-Theme WCAG AA Color Contrast (`>= 4.5:1` in Both Light & Dark Modes)**:
   - Remember PageSpeed Insights / Headless Chrome defaults `prefers-color-scheme` to `light`! Pre-apply `data-theme` synchronously in `bootstrap-init.js` before React mounts (preventing hydration theme flashes).
   - Add `.dark-locked-surface` (`html[data-theme="light"] body .dark-locked-surface`) on dark photo overlays, hero banners, and dark footers so global `[data-theme="light"]` color overrides never turn white overlay text dark (`1.1:1`), and map light-mode accent text on white cards (`#FF9500` → `#8F4700`, `#5CD685` → `#0E6637`, `#4FA8FF` → `#0B559F`, `#8E8E93` → `#52525B`, using `[style*="color: rgb(...)"]` rather than unprefixed `rgb(...)` so button backgrounds aren't matched).
2. **Touch Targets (`>= 24x24px`) & GPU-Composited Animations (`0` Non-Composited)**:
   - Never style `<button>` pagination dots at `width: 8px; height: 8px` or animate `width`/`background-color`/`color`/`box-shadow` with `transition: all`. Wrap an inner visual pill `<span aria-hidden="true">` (`transform: scaleX(isActive ? 1 : 0.36); transition: transform 0.2s ease, opacity 0.2s ease`) inside a `min-width: 28px; min-height: 28px` transparent `<button>`.
   - Ensure inline text-link buttons (`.team-link-btn`, footer action buttons) have `min-height: 28px–32px`.
   - Remove `transition: background-color, border-color, color` from `html, body, #root` and `.top-nav-pill` (`transition: transform 0.16s ease, opacity 0.16s ease` only).
3. **Sequential Headings, Redundant `[alt]` & WAI-ARIA Hygiene**:
   - Enforce sequential descending headings (`<h1>` → `<h2>` → `<h3>`; never jump `<h1>` → `<h3>`).
   - Set `alt=""` and `aria-hidden="true"` on decorative brand logos inside links/footers next to identical brand text (`<a><img alt="" aria-hidden="true"><span>Brand</span></a>`), and make card image `alt` descriptions distinct from adjacent card headings to pass `image-redundant-alt`.
   - Set `tabIndex={-1}` + `aria-hidden="true"` on hidden floating controls and wire `aria-expanded` + `aria-controls` on disclosures.

---

## Phase 6: Chrome Lighthouse `4/4` Agentic Browsing (`llms.txt`, ARD v0.9 & Semantic Trees)

Chrome Lighthouse's **Agentic Browsing** category evaluates machine discoverability and agentic UI usability across 4 scored audits (plus 3 client-side WebMCP `navigator.modelContext` checks that remain N/A unless in-page WebMCP tools are registered):

1. **Block SPA HTML Fallbacks on `/llms.txt` & `/.well-known/*` (Critical #1 Failure Mode)**:
   - Single-Page App `try_files $uri /index.html` rules return `HTTP 200` with `<!DOCTYPE html>` for missing files, causing **both** `llms-txt` (`Received an HTML page instead of the llms.txt file`) and `ard-schema` (`SyntaxError: Unexpected token '<'`) to fail!
   - Always configure explicit `try_files $uri =404;` blocks for `= /llms.txt` (`text/markdown; charset=utf-8`) and `^~ /.well-known/` (`application/json; charset=utf-8`) in Nginx / reverse proxies.
2. **`/llms.txt` Specification (`llms-txt` Audit)**:
   - Serve `/llms.txt` at the domain root containing: (a) a top-level `# Title` H1 header, (b) a concise `>` blockquote summary, (c) `>= 50` characters of structured Markdown sections, and (d) explicit `[Label](https://domain/...)` Markdown links to core pages, sitemaps, and AI/MCP endpoints.
3. **Agentic Resource Discovery v0.91 (`/.well-known/ard.json` — `ard-schema` Audit)**:
   - When the domain exposes MCP servers (`/api/mcp/`), A2A/conversational agents (`/api/ai/`), or skills, publish identical valid JSON at **both** `/.well-known/ard.json` and `/.well-known/ai-catalog.json` (serving different content triggers Lighthouse's `conflictingWellKnown` error!), advertise `<link rel="ard" href="/.well-known/ard.json" />` in HTML `<head>`, `Link: </.well-known/ard.json>; rel="ard"` in HTTP headers, and `Agentmap: https://<domain>/.well-known/ard.json` in `robots.txt`.
   - **Mandatory ARD v0.91 Conformance Rules**:
     - Top-level: `"specVersion": "0.9"`, optional `"host": { "displayName": "...", "identifier": "<domain>", "documentationUrl": "https://<domain>/llms.txt", "logoUrl": "..." }`, and required `"entries": [...]` (never include deprecated top-level `"collections"`).
     - Each entry MUST have:
       - `"identifier"`: strictly `urn:air:<publisher-domain>:<name>` or `urn:air:<publisher-domain>:<name>:<kind>` (max 2 colons after `urn:air:`; use `-` or `/` inside `<name>`).
       - `"displayName"`: human-readable title.
       - `"type"`: non-deprecated standard media type (`"application/mcp-server-card+json"` — **not** deprecated `application/mcp-server+json`! — `"application/agent-card+json"`, `"application/a2a-agent-card+json"`, `"application/agent-skills+json"`).
       - `"version"`: valid SemVer 2.0.0 string (`"1.0.0"`).
       - **Exactly one** of `"url"` or `"data"` (never both, never neither).
       - `"representativeQueries"`: array of **2–5** natural-language strings so agent registries index the resource without warnings.
       - Optional `"capabilities"`: array of tool/skill name strings.
4. **Well-Formed Agentic Accessibility Tree (`<dl>` & Control Semantics)**:
   - Every direct child of `<dl>` MUST strictly be `<dt>`/`<dd>` or a `<div>` wrapping only `<dt>` + `<dd>` (never standalone `<span>`s, icons, or social link rows).

---

## Phase 7: Verification Gates & System Objectives Rubric

Before marking any optimization complete:
1. Run `typecheck`, full unit/integration test suites, and production `build`.
2. Validate edited Kubernetes, Helm, Docker Compose, or GitHub Actions YAML files with `python3 -c "import yaml; list(yaml.safe_load_all(open(...)))"`, and ensure Kubernetes Deployments pulling **public** `ghcr.io` packages omit `imagePullSecrets` (so expired PATs never cause `403 Forbidden` `ImagePullBackOff`) and use zero-downtime `RollingUpdate` (`maxUnavailable: 0, maxSurge: 1`) + process-only `/healthz` liveness probes.
3. Run [scripts/validate_agentic_and_seo.py](./scripts/validate_agentic_and_seo.py) against the built `dist/`/`public/` directory (and live `https://<domain>` post-deploy) to verify ARD v0.91 schema conformance, `llms.txt`, `robots.txt` `Agentmap:`/`Sitemap:`, `Cache-Control` headers, and zero raw email tokens.
4. Run **Headless Chrome CDP + `axe-core`** across **both** `prefers-color-scheme: light` and `prefers-color-scheme: dark` to confirm:
   - `0` runtime/console/CSP/`TrustedHTML` errors
   - `0` `axe-core` violations (`color-contrast`, `target-size`, `heading-order`, `image-redundant-alt`, `button-name`, `link-name`)
   - `0` `<button>` elements smaller than `24x24px` and `0` `<img>` elements missing `width`/`height`
5. Grade a reproducible `PASS`/`FAIL`/`BLOCKED` **Optimization Objectives Rubric** covering Speed/CWV, Technical SEO, Schema/CTR, Security Headers/Trusted Types, WCAG AA Accessibility, and `4/4` Agentic Browsing.
