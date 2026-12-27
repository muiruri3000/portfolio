import type { ExternalArticle } from "@/types/portfolio";

/**
 * Technical articles & engineering notes — supports both on-site full articles
 * (rendered at /articles/[id] when `sections` is provided) and external links
 * published on LinkedIn, Medium, Dev.to, Substack, or Hashnode.
 */
export const articles: ExternalArticle[] = [
  {
    id: "google-oauth-nextjs-k3s-production-lessons",
    title:
      "Adding Free Google Sign-In to Next.js & Kubernetes (k3s): Real Production Bugs and Fixes",
    platform: "Engineering Note",
    url: "/articles/google-oauth-nextjs-k3s-production-lessons/",
    publishedDate: "Dec 2026",
    readTime: "4 min read",
    summary:
      "A practical walkthrough of adding zero-cost Google OAuth 2.0 sign-in to a self-hosted Next.js 15, Prisma, and PostgreSQL admin panel on k3s — covering PKCE security, the 0.0.0.0:3000 container redirect trap, lightweight live database updates, GitOps queue conflicts, and the Cloudflare Email Obfuscation setting that breaks strict CSP.",
    tags: [
      "OAuth 2.0",
      "Next.js",
      "Kubernetes (k3s)",
      "Web Security",
      "Cloudflare",
      "PostgreSQL",
    ],
    sections: [
      {
        heading: "Why Build Google Sign-In Directly (and for $0)?",
        paragraphs: [
          "Managing a separate admin password on every web app adds friction and increases the risk of weak or reused passwords. With standard OAuth 2.0 and OpenID Connect, you let Google verify who the person is — without your website ever seeing their Google password.",
          "Better yet, Google, Microsoft, and GitHub sign-in cost $0 for basic name-and-email scopes. Instead of adding a paid auth service or heavy third-party packages, I implemented Google Sign-In directly on my portfolio admin panel (muiruri.top) using standard fetch() calls, Node's built-in crypto module, and my existing HTTP-only session cookie.",
        ],
      },
      {
        heading: "The Core Security Rules That Keep an Admin Panel Safe",
        paragraphs: [
          "Before writing a single login button, a private admin panel needs strict rules so anyone with a random Google account cannot walk in:",
        ],
        bullets: [
          {
            label: "Authorization Code + PKCE (S256):",
            text: "Every login creates a random state value and a one-time PKCE verifier saved in short-lived HttpOnly, Secure, SameSite=Lax cookies (10-minute expiry). On callback, the server compares state in constant time to stop forged login requests.",
          },
          {
            label: "Require email_verified === true:",
            text: "Never trust an email address unless Google explicitly confirms it is verified.",
          },
          {
            label: "Match returning users by Google's permanent sub ID:",
            text: "Emails can change over time, while Google's sub claim does not. Storing (provider, providerUserId) in a dedicated OAuthAccount table keeps account linking reliable.",
          },
          {
            label: "Strict admin allowlist (no auto-signup):",
            text: "On a private CMS, never auto-create new AdminUser rows from OAuth. First-time linking is only allowed when the verified email already matches an active ADMIN record in PostgreSQL, and every success or failure is written to AuditLog.",
          },
        ],
      },
      {
        heading: "Four Real Production Bugs Hit During Rollout",
        paragraphs: [
          "Everything passed locally on localhost:3000. Once deployed to my single-VPS k3s cluster behind Cloudflare and Traefik, four real-world issues showed up immediately:",
        ],
        bullets: [
          {
            label: "1. Redirecting users to https://0.0.0.0:3000/admin/:",
            text: "Inside Docker, Next.js listens on HOSTNAME=0.0.0.0 and PORT=3000. Using new URL('/admin/', request.url) sent browsers to the container's internal address (ERR_CONNECTION_REFUSED). Fix: add a getPublicOrigin(requestUrl) helper that returns http://localhost:3000 in local dev and the real public domain (https://muiruri.top) in production.",
          },
          {
            label: "2. Keeping server crypto out of client components:",
            text: "Importing an OAuth error message map from a server helper that imports Node's crypto module pulls server code into browser bundles. Keep plain UI message maps inside client-safe files.",
          },
          {
            label: "3. Updating PostgreSQL safely on a small k3s VPS:",
            text: "Running npm install or prisma db push directly on a memory-limited production VPS risks crashing Traefik. Instead, run a tiny idempotent SQL command (ALTER TABLE ... and CREATE TABLE IF NOT EXISTS 'OAuthAccount' ...) directly through kubectl exec -i <postgres-pod> -- psql.",
          },
          {
            label: "4. GitOps tag-bump collisions & Google Fonts CI flakes:",
            text: "Two back-to-back pushes collided while updating k8s/deployment.yaml — fixed permanently by adding concurrency: { group: portfolio-deploy-${{ github.ref }}, cancel-in-progress: false }. Separately, Google Fonts rate-limited GitHub Actions runners (TypeError: Cannot read properties of null (reading '1')); downloading deduplicated variable .woff2 files into src/app/fonts/ and switching to next/font/local eliminated that flake forever.",
          },
        ],
      },
      {
        heading: "NB: Cloudflare Email Obfuscation Breaks Strict CSP & Trusted Types",
        paragraphs: [
          "After signing in successfully, a subtle pair of errors appeared in the browser console on the logged-in /admin/ dashboard — even though /admin/login/ was completely clean:",
        ],
        bullets: [
          {
            label: "CSP violation:",
            text: "Loading 'https://muiruri.top/cdn-cgi/scripts/.../cloudflare-static/email-decode.min.js' violated script-src 'self' 'nonce-...' 'strict-dynamic'.",
          },
          {
            label: "Trusted Types error:",
            text: "Uncaught TypeError: Blocked unsafe HTML inside React 19's innerHTML path.",
          },
        ],
        callout:
          "NB — Check this Cloudflare setting whenever plain emails appear on a page with strict CSP: Cloudflare's Email Address Obfuscation rewrites plain email addresses in transit and injects its own un-nonced email-decode.min.js script. That both violates your CSP and creates a React hydration mismatch that trips Trusted Types. Fix: in Cloudflare Dashboard -> your domain -> Scrape Shield (or Security -> Settings), turn Email Address Obfuscation Off, then hard-refresh.",
      },
      {
        heading: "Final Takeaway & Checklist",
        paragraphs: [
          "You do not need a paid SaaS provider to ship rock-solid Google Sign-In. Keep the implementation small, reuse your existing HTTP-only session cookie, enforce a strict server-side allowlist, never redirect with raw request.url inside containers, and double-check proxy features like Cloudflare Email Obfuscation when running strict CSP.",
        ],
        bullets: [
          {
            label: "Register callback URLs:",
            text: "Add both https://<domain>/api/auth/oauth/google/callback and http://localhost:3000/api/auth/oauth/google/callback in Google Cloud Console.",
          },
          {
            label: "Store secrets in Kubernetes, never Git:",
            text: "Patch GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET into your existing secret and trigger kubectl rollout restart.",
          },
          {
            label: "Test in a clean browser:",
            text: "Verify that an approved admin logs in cleanly, an unapproved Google account is rejected, and zero CSP or Trusted Types errors appear in DevTools.",
          },
        ],
      },
    ],
  },
  {
    id: "k3s-expired-ghcr-secret-503-postmortem",
    title:
      "Why One Expired Token Took Down Production (503): Lessons From k3s, GHCR & Argo CD",
    platform: "Engineering Note",
    url: "/articles/k3s-expired-ghcr-secret-503-postmortem/",
    publishedDate: "Dec 2026",
    readTime: "3 min read",
    summary:
      "Incident report on diagnosing a live Grafana Blackbox HTTP 503 alert on ruirutitans.com caused by an expired imagePullSecret attached to public GHCR packages paired with strategy: Recreate — and the zero-downtime RollingUpdate fix that permanently eliminated the outage class.",
    tags: [
      "Kubernetes (k3s)",
      "Argo CD",
      "GHCR",
      "Grafana",
      "Incident Response",
      "DevOps",
    ],
    sections: [
      {
        heading: "The Alert: HTTP 503 From Grafana Blackbox Exporter",
        paragraphs: [
          "During a routine rollout on my single-node k3s cluster, Grafana's Blackbox Exporter fired an uptime alert: Status DOWN | HTTP Status Code: 503 | HTTP Version: 2 | SSL: YES.",
          "A quick probe across every hosted domain showed the homepage at https://ruirutitans.com/ still returned HTTP 200, while backend-backed paths (/admin/login/ and /api/health/) returned 503 Service Unavailable directly from Traefik.",
        ],
      },
      {
        heading: "The Root Cause: Two Small Defaults Compounding Into an Outage",
        paragraphs: [
          "Inspecting pods and cluster events inside the ruirutitans namespace immediately revealed why Traefik had no available backend server:",
        ],
        images: [
          {
            src: "/images/articles/k3s-ghcr-503-incident-architecture.png",
            alt: "Incident flow diagram comparing the expired ghcr-secret plus Recreate HTTP 503 outage against the permanent anonymous public GHCR pull and zero-downtime RollingUpdate fix.",
            caption:
              "Before vs. after: removing an unnecessary expired imagePullSecret and switching the backend Deployment from Recreate to RollingUpdate (maxUnavailable: 0, maxSurge: 1) eliminates both 403 pull failures and zero-pod downtime.",
          },
        ],
        bullets: [
          {
            label: "1. An expired imagePullSecret on public GHCR packages:",
            text: "k8s/backend.yaml, k8s/frontend.yaml, and k8s/backup-cronjob.yaml still declared imagePullSecrets: [ghcr-secret]. Even though both ghcr.io/muiruri3000/ruirutitans-* packages were public, Kubernetes sent the expired PAT, causing GHCR's OAuth endpoint to reject the pull with 403 Forbidden (ImagePullBackOff).",
          },
          {
            label: "2. strategy: Recreate on the backend Deployment:",
            text: "The frontend stayed online because its default RollingUpdate kept the previous 1/1 Running pod alive while the new pod failed to pull. By contrast, ruirutitans-backend used strategy: type: Recreate — killing the healthy old pod before pulling the new image and leaving 0 ready backends behind Traefik.",
          },
        ],
        callout:
          "Key lesson: If a container image on GHCR is public, attaching an imagePullSecret does not make pulls safer — it turns a harmless expired personal access token into a production outage.",
      },
      {
        heading: "The Investigation & Verification Before Touching Production",
        paragraphs: [
          "Before removing any secret or changing rollout strategy, I ran two quick non-destructive checks:",
        ],
        bullets: [
          {
            label: "Confirmed anonymous GHCR pull succeeded:",
            text: "Fetched an anonymous pull token from ghcr.io/token and ran a HEAD request against the commit-SHA manifest for both ruirutitans-backend and ruirutitans-frontend — both returned HTTP 200.",
          },
          {
            label: "Confirmed production DB was MySQL (not SQLite):",
            text: "Verified DB_ENGINE=mysql in ruirutitans-config. Because local-path PVCs on a single-node k3s cluster can mount simultaneously on the same node, running a temporary surge replica during RollingUpdate carries zero SQLite file-lock risk.",
          },
        ],
      },
      {
        heading: "The Permanent Fix",
        paragraphs: [
          "I updated the Kubernetes manifests and GitHub Actions pre-flight checks in one atomic commit:",
        ],
        bullets: [
          {
            label: "Removed imagePullSecrets: [ghcr-secret]:",
            text: "Dropped the expired secret reference from backend.yaml, frontend.yaml, backup-cronjob.yaml, and the deploy.yml pre-flight gate so public image pulls never depend on rotating PATs.",
          },
          {
            label: "Switched ruirutitans-backend to zero-downtime RollingUpdate:",
            text: "Replaced type: Recreate with type: RollingUpdate (maxUnavailable: 0, maxSurge: 1) so the existing pod keeps serving live traffic until the new replica passes startupProbe and readinessProbe.",
          },
          {
            label: "Cleaned up & verified the nightly backup CronJob:",
            text: "Deleted the stuck ImagePullBackOff job pod and ran a live verification job from ruirutitans-backup-nightly to confirm it completed cleanly.",
          },
        ],
        code: {
          filename: "k8s/backend.yaml",
          content: `spec:
  replicas: 1
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 0
      maxSurge: 1`,
        },
      },
      {
        heading: "Outcome & Guardrails Added",
        bullets: [
          {
            label: "Instant recovery across every probe:",
            text: "All 7/7 Prometheus Blackbox Exporter targets (external HTTPS + internal cluster service probes) flipped back to HTTP 200, and both portfolio and ruirutitans returned to Synced / Healthy in Argo CD.",
          },
          {
            label: "Backup pipeline verified:",
            text: "Triggered a manual test job from ruirutitans-backup-nightly (ruirutitans-backup-verify) and confirmed 0/1 Completed.",
          },
          {
            label: "Permanent ops guardrail:",
            text: "Documented the rule across deployment guardrails: never attach imagePullSecrets to public ghcr.io Deployments, always validate edited YAML before push, and reserve Recreate strictly for single-writer SQLite workloads.",
          },
        ],
      },
    ],
  },
  {
    id: "beyond-meta-tags-technical-seo-agentic-discovery",
    title:
      "Beyond Meta Tags: Why I Rebuilt Technical SEO, Speed, and Agentic Discovery Across Six Production Web Apps",
    platform: "Engineering Note",
    url: "/articles/beyond-meta-tags-technical-seo-agentic-discovery/",
    publishedDate: "Dec 2026",
    readTime: "4 min read",
    summary:
      "A breakdown of the exact technical SEO, Core Web Vitals, caching, Schema.org @graph, Cloudflare edge hygiene, and 4/4 Agentic Browsing optimizations applied across six production platforms — why each fix mattered and the measurable benefits.",
    tags: [
      "Technical SEO",
      "Core Web Vitals",
      "Schema.org",
      "Agentic AI",
      "Web Security",
      "Caching",
    ],
    sections: [
      {
        heading: "Why Modern SEO Is an Engineering Problem",
        paragraphs: [
          "Most websites treat SEO as a last-minute checklist — add a title, paste a meta description, submit a sitemap, and hope search engines rank the page. Auditing six live production platforms across Next.js 15/16, Vite + React SPAs, Nginx/Kubernetes (k3s), Apache/cPanel, and Django revealed that the biggest ranking killers were silent engineering mistakes.",
          "Canonical tags leaked from root layouts, single-page apps returned <!DOCTYPE html> on /robots.txt and /llms.txt, edge proxies mutated SSR HTML before React hydration, and unresized 2400px JPEGs delayed mobile LCP past 6 seconds.",
        ],
      },
      {
        heading: "1. Crawl Hygiene & Canonical Architecture",
        bullets: [
          {
            label: "Trailing-slash alignment & root canonical fix:",
            text: "Aligned every canonical tag, openGraph.url, sitemap <loc>, and internal link to trailing slashes, and moved alternates.canonical off RootLayout onto the homepage so subpages never inherit the root canonical and get de-indexed.",
          },
          {
            label: "Clean title templates & host canonicalization:",
            text: "Returned bare page titles on child routes to avoid duplicate 'Page | Brand | Brand' titles and enforced permanent 308/301 redirects from www to apex.",
          },
          {
            label: "Real sitemap dates & robots.txt hygiene:",
            text: "Disallowed /admin/, /api/, /dashboard/, and /healthz/ with X-Robots-Tag: noindex, nofollow headers, and emitted real lastModified dates in sitemap.xml so crawlers trust update signals.",
          },
        ],
        callout:
          "Benefit: 100% first-hop indexability, zero wasted crawl budget, zero split ranking signals across duplicate URLs, and protected private routes.",
      },
      {
        heading: "2. Core Web Vitals & 1-Year Immutable Caching",
        bullets: [
          {
            label: "Pre-compressed & disk-cached responsive WebP:",
            text: "Generated WebP siblings and 64w/96w/128w thumbnails (-81.6% to -99.4% bytes) with explicit width/height attributes (0.000 CLS), plus an atomic disk-cached Pillow WebP resizer (?w=480&fmt=webp) for Django CMS uploads.",
          },
          {
            label: "Faster LCP & zero render-blocking CSS:",
            text: "Replaced duplicate blurred hero background-image layers with zero-byte CSS gradients, enabled experimental.inlineCss in Next.js 15/16, deferred non-critical fonts, and preloaded live hero slides in parallel with initial API fetches.",
          },
          {
            label: "Long-lived caching & lean bundles:",
            text: "Set Cache-Control: public, max-age=31536000, immutable on hashed bundles, SHA-256 media, and WhiteNoise (WHITENOISE_MAX_AGE=31536000). Split utilities out of large views and lazy-loaded modals to cut entry JS by 40%–89% and DOM size by 32.6%.",
          },
        ],
        callout:
          "Benefit: Single CMS photos dropped from 185.5 KiB to 6.8 KiB (-96.3%), header crests dropped from 270.6 KiB to 1.68 KiB (-99.4%), and 1-year caching eliminated 1,604 KiB of repeat-visit downloads without risking container OOMKills.",
      },
      {
        heading: "3. Structured Data (Schema.org @graph) & Topic Hubs",
        bullets: [
          {
            label: "Entity-linked @id JSON-LD graphs:",
            text: "Connected Person/Organization + WebSite nodes with route-specific SoftwareApplication, SportsTeam, ProfessionalService, TechArticle, FAQPage (synced directly to visible UI data), and BreadcrumbList schemas.",
          },
          {
            label: "XSS & edge-safe serialization:",
            text: "Escaped <, mailto:, and @ as \\u003c, \\u003a, and \\u0040 inside JSON-LD — valid in every RFC 8259 parser while preventing script breakouts and Cloudflare HTML rewriting.",
          },
          {
            label: "Topic hubs & social CTR cards:",
            text: "Built indexable /articles/ hubs with bidirectional internal links to case studies, plus full OpenGraph and Twitter summary_large_image metadata.",
          },
        ],
        callout:
          "Benefit: Richer search snippets, stronger entity authority for both Google Search and AI answer engines, and higher click-through rates when links are shared.",
      },
      {
        heading: "4. Eliminating Edge Proxy & SPA Fallback Traps",
        bullets: [
          {
            label: "Cloudflare email-decode.min.js prevention:",
            text: "Removed raw @ placeholders from HTML inputs and segmented visible emails via ProtectedEmail so Cloudflare never mutates SSR DOM or injects an un-nonced 550 ms blocking script before React hydration.",
          },
          {
            label: "Explicit 404 guards & CI dotfile fixes:",
            text: "Blocked SPA index.html rewrites on /robots.txt, /sitemap.xml, /llms.txt, and /.well-known/*, and updated CI/SFTP pipelines (cp -R dist/. + include-hidden-files: true) so .htaccess and .well-known/ are never skipped.",
          },
        ],
        callout:
          "Benefit: Eliminates 55-error Lighthouse robots.txt failures, stops HTML fallback responses on machine manifests, and preserves clean zero-error React hydration.",
      },
      {
        heading: "5. Extending SEO to AI Search & 4/4 Agentic Browsing",
        bullets: [
          {
            label: "/llms.txt & ARD v0.9 manifests:",
            text: "Published concise Markdown summaries at /llms.txt and identical ARD v0.9 JSON catalogs at /.well-known/ard.json and /.well-known/ai-catalog.json, advertised via robots.txt Agentmap:, <link rel=\"ard\">, and HTTP Link headers.",
          },
          {
            label: "Agentic accessibility tree hygiene:",
            text: "Fixed <dl> structures (<dt>/<dd> only), sequential H1 -> H2 -> H3 headings, semantic buttons instead of <h3 role=\"button\">, labeled file inputs, 28x28px touch targets using GPU scaleX pills, and 0 axe-core contrast violations in both Light and Dark themes.",
          },
        ],
        callout:
          "Bottom line: Modern SEO is the intersection of fast Core Web Vitals, unambiguous crawl and schema architecture, hardened zero-trust delivery, dual-theme accessibility, and 4/4 AI-agent discoverability.",
      },
    ],
  },
  {
    id: "agentic-ai-web-readiness-standard",
    title:
      "Your Next High-Value Customer Might Not Use a Mouse: Why Agentic AI Readiness Is the New Website Testing Standard",
    platform: "Engineering Note",
    url: "/articles/agentic-ai-web-readiness-standard/",
    publishedDate: "Dec 2026",
    readTime: "4 min read",
    summary:
      "A practical guide for business leaders and product teams on why Chrome Lighthouse 4/4 Agentic Browsing (llms.txt, ARD v0.9), Core Web Vitals, zero-trust CSP/Trusted Types security, and dual-theme WCAG AA testing directly drive AI search visibility, automation reliability, and conversions.",
    tags: [
      "Agentic AI",
      "Lighthouse",
      "Core Web Vitals",
      "Web Security",
      "Accessibility",
      "MCP",
    ],
    sections: [
      {
        heading: "1. What Changed: From Keyword Crawling to the Agentic Web",
        paragraphs: [
          "For the past decade, businesses tested websites for two visitors: humans on mobile phones and traditional search crawlers indexing keywords. Today, a third visitor is rapidly becoming the gatekeeper between your business and your customers: autonomous AI agents.",
          "When a prospective buyer asks ChatGPT Search, Google AI Overviews, Claude, or Perplexity to compare vendors, verify capabilities, or inspect live platform status, an AI agent visits your domain on their behalf. Google Chrome's Lighthouse and PageSpeed Insights now explicitly grade websites on a dedicated Agentic Browsing (4/4) category alongside Performance, Accessibility, Best Practices, and SEO.",
        ],
        bullets: [
          {
            label: "AI Answer Engines Summarize You Directly:",
            text: "LLM-powered search engines read /llms.txt and entity-linked Schema.org JSON-LD first so they can cite your services accurately without burning crawl budgets or hallucinating outdated details.",
          },
          {
            label: "Agent Registries Discover Live Capabilities:",
            text: "Through Agentic Resource Discovery (/.well-known/ard.json), AI clients and enterprise registries automatically discover governed Model Context Protocol (MCP) servers and AI endpoints.",
          },
          {
            label: "Browser-Driving Agents Navigate Your Accessibility Tree:",
            text: "Autonomous browser agents do not see CSS styling first — they read your DOM Accessibility Tree. Malformed definition lists (<dl>), skipped headings, or unnamed icon buttons cause agents to misclick or abandon your site for a competitor's.",
          },
        ],
        callout:
          "Most production websites today — even visually polished ones — fail Agentic Browsing out of the box because SPA fallbacks return <!DOCTYPE html> where AI agents expect Markdown (/llms.txt) or ARD JSON (/.well-known/ard.json).",
      },
      {
        heading: "2. How an Agent-Ready, Speed-Hardened Web Platform Works",
        paragraphs: [
          "An agent-ready web architecture serves human visitors, LLM answer engines, and automated agent registries from one fast, zero-trust edge layer while keeping live database access strictly behind a governed MCP gateway.",
        ],
        images: [
          {
            src: "/images/articles/agentic-web-readiness-architecture.png",
            alt: "Reference architecture for an agent-ready and speed-hardened web platform combining Edge CDN, CSP Nonces, Trusted Types, /llms.txt, ARD v0.9, responsive WebP media resizing, and a governed MCP gateway.",
            caption:
              "End-to-end architecture connecting human visitors, LLM crawlers, and ARD registries through HTTP/3 caching, zero-trust CSP/Trusted Types, /llms.txt + /.well-known/ard.json discovery, responsive WebP media, and a scoped MCP gateway.",
          },
        ],
        bullets: [
          {
            label: "1. Unified Edge Entry:",
            text: "Mobile visitors, LLM search crawlers, and ARD registries hit HTTP/3 with 1-year immutable asset caching.",
          },
          {
            label: "2. Zero-Trust Browser Security:",
            text: "Per-request cryptographic CSP nonces (no 'unsafe-inline'), Trusted Types (TrustedHTML & TrustedScriptURL), COOP, and HSTS preload protect against DOM-based XSS.",
          },
          {
            label: "3. Dedicated Discovery Tier:",
            text: "/llms.txt and /.well-known/ard.json return verified Markdown and ARD v0.9 JSON — never SPA HTML fallbacks — while UI pages expose clean WCAG AA semantics and JSON-LD.",
          },
          {
            label: "4. Responsive Media & Governed MCP:",
            text: "Disk-cached WebP resizers cut image payloads by 85–96%, while /api/mcp/ exposes deterministic, permission-checked tools instead of brittle HTML scraping.",
          },
        ],
      },
      {
        heading: "3. Five Business Benefits of Ramping Up These Tests Now",
        bullets: [
          {
            label: "Higher Visibility in AI Search & Answers:",
            text: "ChatGPT Search, Google AI Overviews, Perplexity, and Claude read /llms.txt and clean semantic trees to cite your site accurately instead of skipping JS-heavy pages.",
          },
          {
            label: "Zero-Friction Agent & MCP Discovery:",
            text: "ARD v0.9 (/.well-known/ard.json) lets agent registries and desktop/IDE MCP clients discover and integrate your services without manual configuration.",
          },
          {
            label: "Sub-Second Mobile Speed & Lower Bandwidth Costs:",
            text: "Responsive WebP delivery, parallel API + LCP preloading, and 1-year immutable caching eliminate multi-second delays and repeat-visit re-downloads.",
          },
          {
            label: "Enterprise Security & Hydration Stability:",
            text: "Enforcing CSP nonces, Trusted Types, COOP, and Cloudflare email-obfuscation hygiene eliminates DOM XSS sinks and prevents third-party edge scripts from breaking React hydration.",
          },
          {
            label: "100/100 Dual-Theme Accessibility & Legal Protection:",
            text: "Testing Light and Dark modes with axe-core catches low-contrast badges, untappable 8px mobile buttons, and skipped heading levels before customers or agents hit them.",
          },
        ],
      },
      {
        heading: "4. Real Production Benchmarks Across Live Deployments",
        paragraphs: [
          "Applying this automated verification suite across live Next.js, Vite/React, Nginx/k3s, and Django production platforms produced immediate, measurable improvements:",
        ],
        bullets: [
          {
            label: "Image & Brand Crest Savings:",
            text: "Single CMS photos dropped from 185.5 KiB (2400px JPEG) to 6.8 KiB (480w WebP, -96.3%), and header logos dropped from 270.6 KiB to 1.68 KiB (-99.4%).",
          },
          {
            label: "Repeat-Visit Cache Gains:",
            text: "Upgrading WhiteNoise and SHA-256 media headers from default 4-hour TTLs to 1-year immutable caching eliminated 1,604 KiB of redundant downloads.",
          },
          {
            label: "Lighter Bundles & DOM:",
            text: "Lazy-loading secondary views, splitting pure utilities out of view files, and paginating large lists cut entry JS bundles by 40%–89% and reduced DOM elements by 32.6%.",
          },
          {
            label: "Verified Scores:",
            text: "Achieved 100 Best Practices, 100 SEO, 0 axe-core WCAG AA violations across Light and Dark modes, and 4/4 Chrome Lighthouse Agentic Browsing.",
          },
        ],
        callout:
          "Subtle bug caught only by automated browser testing: a single raw placeholder email inside an HTML <input> caused Cloudflare's edge proxy to rewrite the DOM before React hydration and inject an un-nonced blocking script — triggering CSP violations, React 19 TrustedHTML errors, and a 550 ms delay simultaneously.",
      },
      {
        heading: "5. Recommended 5-Gate Production Readiness Checklist",
        bullets: [
          {
            label: "Gate 1 — Agentic Discovery (4/4):",
            text: "Publish and validate /llms.txt, /.well-known/ard.json, /.well-known/ai-catalog.json, and explicit Nginx 404 guards against SPA HTML fallbacks.",
          },
          {
            label: "Gate 2 — Core Web Vitals Speed:",
            text: "Enforce responsive WebP with explicit width/height (0.000 CLS), inline critical CSS, parallel LCP preload, and 1-year immutable cache lifetimes.",
          },
          {
            label: "Gate 3 — Zero-Trust Browser Security:",
            text: "Ship CSP nonces (or script-src 'self' with externalized bootstrap), TrustedHTML/TrustedScriptURL policies, COOP, and HSTS preload with zero console alerts.",
          },
          {
            label: "Gate 4 — Dual-Theme WCAG AA Accessibility:",
            text: "Verify 0 axe-core violations in both Light and Dark modes, 24x24px+ touch targets with GPU scaleX indicators, sequential headings, and clean <dl> trees.",
          },
          {
            label: "Gate 5 — Continuous CI Regression Gates:",
            text: "Automate schema validators, Headless Chrome checks, and synthetic uptime probes on every release so no future upload or deploy silently degrades scores.",
          },
        ],
      },
    ],
  },
  {
    id: "alpine-musl-ndots-k3s-dns-debugging",
    title:
      "Why My Next.js App Couldn't Find Postgres on k3s (Even Though Both Were Running): The Alpine ndots:5 DNS Trap",
    platform: "Engineering Note",
    url: "/articles/alpine-musl-ndots-k3s-dns-debugging/",
    publishedDate: "Dec 2026",
    readTime: "3 min read",
    summary:
      "A plain-language incident report on upgrading muiruri.top to a full-stack PostgreSQL CMS, tracking down why Prisma failed to reach an otherwise healthy Postgres pod, and the 4-line Kubernetes DNS fix that solved it.",
    tags: ["Kubernetes (k3s)", "Alpine Linux", "DNS", "Prisma", "PostgreSQL", "Debugging"],
    sections: [
      {
        heading: "What I Was Trying to Achieve",
        paragraphs: [
          "I was upgrading my portfolio (muiruri.top) from a static website into a full-stack Next.js + Prisma + PostgreSQL application with an authenticated /admin CMS supporting full Create, Read, Update, and Delete (CRUD) operations for projects, articles, profile details, and a contact inquiries inbox.",
        ],
      },
      {
        heading: "The Problem",
        paragraphs: [
          "Both the Next.js web pod and the PostgreSQL pod were running cleanly in the same Kubernetes namespace, and testing a direct TCP connection to PostgreSQL's internal ClusterIP (10.43.56.88:5432) succeeded immediately.",
          "Yet every time Prisma tried to connect using the standard Kubernetes service address (portfolio-postgres-svc.portfolio.svc.cluster.local:5432), it failed with Can't reach database server and ENOTFOUND — and /api/health reported database: unreachable.",
        ],
      },
      {
        heading: "The Root Cause (In Plain Language)",
        paragraphs: [
          "By default, Kubernetes configures every container's /etc/resolv.conf with options ndots:5 — meaning any web address with fewer than 5 dots is treated as an incomplete name, so the container appends every search domain in the list before trying the address directly.",
          "My VPS host injected three ISP search domains (is.cc, trouble-free.net, interserver.net) into that search list. Because portfolio-postgres-svc.portfolio.svc.cluster.local has 4 dots (less than 5), Alpine Linux's musl DNS resolver queried all of those ISP search domains in parallel. When one of them failed, musl aborted the entire lookup with ENOTFOUND — even though CoreDNS knew the exact IP address all along (which we proved by calling dns.resolve4 directly and getting 10.43.56.88 immediately).",
        ],
      },
      {
        heading: "The Eventual Solution",
        paragraphs: [
          "We made two clean, permanent fixes:",
        ],
        bullets: [
          {
            label: "Lowered ndots from 5 to 2 in k8s/deployment.yaml:",
            text: "Added dnsConfig.options with ndots: \"2\" so any hostname with 2 or more dots (including every internal Kubernetes service FQDN) is resolved directly by CoreDNS without ever touching the VPS's ISP search domains.",
          },
          {
            label: "Allowed internal k3s pod-to-service routing in UFW & separated health probes:",
            text: "Added internal ufw route allow rules for 10.42.0.0/16 -> 10.43.0.0/16, pointed Kubernetes liveness probes at a fast process-only /healthz/ route, and bundled a lightweight zero-RAM seed script directly inside the container.",
          },
        ],
        code: {
          filename: "k8s/deployment.yaml",
          content: `spec:
  dnsConfig:
    options:
      - name: ndots
        value: "2"`,
        },
      },
      {
        heading: "The Effect",
        paragraphs: [
          "The moment Argo CD rolled out the 4-line dnsConfig update, Prisma resolved PostgreSQL instantly, the schema and admin account seeded in under one second using ~20 MB of RAM, and https://muiruri.top/api/health/ flipped to {\"status\":\"ok\",\"database\":\"connected\"}.",
        ],
        callout:
          "Takeaway: Whenever an Alpine Linux container on Kubernetes fails DNS lookups while direct IP connections succeed, inspect /etc/resolv.conf and set dnsConfig ndots: 2 — it eliminates both mysterious ENOTFOUND errors and wasted DNS round-trips.",
      },
      {
        heading: "Follow-Up Incident: Stopping Intermittent Cloudflare 521s (Traefik 2s Probe Loop)",
        paragraphs: [
          "Right after Postgres connected, we noticed intermittent Cloudflare 521 (Web server is down) errors — Traefik had restarted 71 times in 22 hours with Exit Code 137.",
          "Inspecting the pod events showed the exact cause: the VPS only had a 511 MiB swap partition (96% full), causing brief 2–3 second swap/CPU pauses under load. Traefik's default k3s livenessProbe had a strict 2-second timeout on /ping, so every brief pause caused kubelet to kill and restart Traefik — briefly dropping every hosted domain.",
        ],
        bullets: [
          {
            label: "Tuned Traefik via k3s HelmChartConfig:",
            text: "Applied an upgrade-safe HelmChartConfig in kube-system raising Traefik's liveness and readiness probe timeouts to 10s (periodSeconds: 15, failureThreshold: 6) with explicit CPU/memory requests.",
          },
          {
            label: "Expanded VPS swap headroom:",
            text: "Added a persistent 2 GB swapfile (bringing total swap to 2.5 GiB with 1.2 GiB free) so brief memory spikes no longer thrash.",
          },
        ],
        callout:
          "Result: Traefik stabilized at 0 restarts, all hosted domains returned HTTP 200 consistently, and https://muiruri.top/admin/login went live smoothly.",
      },
    ],
  },
  {
    id: "k3s-npm-ci-traefik-postmortem",
    title:
      "Production Postmortem: How One npm ci Took Down Every Site on My k3s VPS (and the 30-Second Recovery)",
    platform: "Engineering Note",
    url: "/articles/k3s-npm-ci-traefik-postmortem/",
    publishedDate: "Dec 2026",
    readTime: "2 min read",
    summary:
      "What happened when running npm ci directly on a 5.3 GiB single-VPS k3s cluster maxed out swap, knocked Traefik into CrashLoopBackOff across all hosted sites, and how we recovered cleanly in 30 seconds.",
    tags: ["Kubernetes (k3s)", "Traefik", "Postmortem", "Linux Ops", "DevOps"],
    sections: [
      {
        heading: "What I Was Trying to Do",
        paragraphs: [
          "I was upgrading my portfolio (muiruri.top) from a static Next.js site into a full-stack Next.js + Prisma + PostgreSQL application with an authenticated /admin CMS on my single-node k3s VPS — and needed to push the schema and seed the new database.",
        ],
      },
      {
        heading: "The Process",
        paragraphs: [
          "I deployed a lightweight postgres:16-alpine pod in the portfolio namespace, shipped the new Node 22 standalone container via GitHub Actions → GHCR → Argo CD, and ran npm ci && npx prisma db push && npm run db:seed directly on the VPS host over kubectl port-forward.",
        ],
      },
      {
        heading: "The Snag Hit",
        paragraphs: [
          "Running npm ci directly on a 5.3 GiB VPS already hosting 4 production namespaces (ruirutitans, portfolio, monitoring, and argocd) spiked memory and maxed out swap (511Mi / 511Mi). Under memory pressure, Traefik (the cluster's Ingress controller) dropped into CrashLoopBackOff — instantly taking down every site on the server (muiruri.top, ruirutitans.com, and grafana.muiruri.top).",
        ],
      },
      {
        heading: "The Correction",
        bullets: [
          {
            label: "Stop the memory hog:",
            text: "Killed the host npm process (pkill -f npm) and removed /root/portfolio/node_modules.",
          },
          {
            label: "Verify root cause:",
            text: "Inspected kubectl logs -n kube-system -l app.kubernetes.io/name=traefik --previous to confirm a memory-pressure crash rather than a bad Ingress config.",
          },
          {
            label: "Restore Ingress cleanly:",
            text: "Ran kubectl rollout restart deploy/traefik -n kube-system.",
          },
        ],
      },
      {
        heading: "The Result & Takeaway",
        paragraphs: [
          "Traefik rolled out cleanly in seconds and every site came right back online with zero data loss.",
        ],
        callout:
          "Golden rule of single-VPS Kubernetes: Never run npm ci or heavy builds directly on the production node. Keep builds inside CI (GitHub Actions) and run database migrations/seeds via lightweight pre-built scripts or direct SQL so a one-off admin task can never starve your ingress controller.",
      },
    ],
  },
  {
    id: "dual-deploying-nextjs-aws-amplify-gen3-k3s",
    title:
      "Dual-Deploying Next.js to AWS Amplify Gen 3 & Self-Managed Kubernetes (k3s): Architecture, Costs & Real Lessons",
    platform: "Engineering Note",
    url: "/articles/dual-deploying-nextjs-aws-amplify-gen3-k3s/",
    publishedDate: "Dec 2026",
    readTime: "4 min read",
    summary:
      "How I resolved the OpenNext standalone build conflict to deploy one Next.js repo to both AWS Amplify Gen 3 and a self-managed k3s VPS — with a realistic breakdown of Amplify costs vs. flat-rate VPS hosting.",
    tags: ["Next.js", "AWS Amplify Gen 3", "Kubernetes (k3s)", "OpenNext", "Cloud Costs"],
    sections: [
      {
        heading: "Context: Why Run Both AWS Amplify and Kubernetes (k3s)?",
        paragraphs: [
          "When I launched my engineering portfolio (muiruri.top), I already operated a self-managed Kubernetes (k3s) cluster on a single Linux VPS behind Cloudflare Edge and Traefik — complete with Argo CD GitOps auto-sync and Prometheus/Blackbox/Grafana observability.",
          "I also wanted to deploy the exact same Next.js 15 repository to AWS Amplify Gen 3 to compare managed serverless hosting against self-managed Kubernetes on operational effort, portability, and real-world monthly cost.",
        ],
      },
      {
        heading: "1. The Build Conflict & Clean Dual-Target Fix",
        paragraphs: [
          "My portfolio originally hardcoded output: \"export\" in next.config.ts so next build generated plain static files in out/ for a lightweight Nginx container on k3s.",
          "When I connected the repository to AWS Amplify Gen 3, the build failed during OpenNext bundling with ENOENT: no such file or directory, scandir '.../.next/standalone/.next'. AWS Amplify Gen 3 automatically packages Next.js apps with OpenNext, which expects a standalone server bundle rather than out/. Furthermore, legacy Gen 1/2 CLI flags (aws amplify update-app --platform WEB) are rejected against Gen 3 ARNs (arn:aws:amplifygen3:...).",
          "Instead of fighting Amplify or maintaining two branches, three small changes made the exact same main branch deploy cleanly to both targets:",
        ],
        code: {
          filename: "next.config.ts",
          content: `import type { NextConfig } from "next";

const isStaticExport = process.env.NEXT_OUTPUT === "export";

const nextConfig: NextConfig = {
  output: isStaticExport ? "export" : "standalone",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;`,
        },
        bullets: [
          {
            label: "Docker / k3s (Dockerfile):",
            text: "Set ENV NEXT_OUTPUT=export before npm run build so Nginx keeps serving static out/ with zero changes to Argo CD or Traefik.",
          },
          {
            label: "AWS Amplify Gen 3 (amplify.yml):",
            text: "Set artifacts.baseDirectory to .next so OpenNext discovers .next/standalone/.next and completes bundling automatically.",
          },
        ],
        callout:
          "Result: A single git push origin main now deploys simultaneously to AWS Amplify Gen 3 and triggers GitHub Actions → GHCR → Argo CD on my k3s VPS.",
        images: [
          {
            src: "/images/articles/amplify-gen3-deployment-succeeded.png",
            alt: "AWS Amplify Gen 3 production deployment succeeded in 1 minute 3 seconds with Active status and Instant rollback",
            caption:
              "AWS Amplify Gen 3 production deployment succeeded in 1m 3s directly from the shared main branch, with instant rollback enabled.",
          },
          {
            src: "/images/articles/amplify-gen3-live-site.jpg",
            alt: "Joseph Muiruri portfolio live on AWS Amplify Gen 3 domain portfolio2.ubya1a.amplify.app",
            caption:
              "Live Next.js portfolio served via AWS Amplify Gen 3 (portfolio2.ubya1a.amplify.app) from the same main branch deployed to k3s.",
          },
        ],
      },
      {
        heading: "2. Practical Benefits of AWS Amplify",
        bullets: [
          {
            label: "Zero Infrastructure Management:",
            text: "No VPS patching, no Nginx tuning, no TLS certificate renewals, and no Kubernetes upgrades to maintain.",
          },
          {
            label: "Global CDN & High Availability:",
            text: "Assets are served via Amazon CloudFront edge locations worldwide with no single-VPS point of failure.",
          },
          {
            label: "Full-Stack Next.js Support (Static + SSR):",
            text: "OpenNext + AWS Lambda supports prerendered static pages alongside SSR, API routes, and middleware without running a 24/7 Node server.",
          },
          {
            label: "Built-In Monitoring, Logging & Cost Visibility:",
            text: "Out-of-the-box CloudWatch metrics (requests, 4xx/5xx error rates, latency, bytes transferred), build and SSR compute logs in CloudWatch Logs, and native AWS Cost Explorer + AWS Budgets billing alerts — no need to deploy and maintain Prometheus, Grafana, or log pipelines just to see what is happening.",
          },
          {
            label: "Git-Native CI/CD & Branch Previews:",
            text: "Push to main auto-deploys, and feature branches or PRs can spin up isolated preview URLs before merging.",
          },
        ],
        images: [
          {
            src: "/images/articles/amplify-gen3-monitoring.png",
            alt: "AWS Amplify Gen 3 built-in Monitoring dashboard displaying Requests, 4xx error rate, 5xx error rate, and Latency TTFB charts",
            caption:
              "Out-of-the-box AWS Amplify Gen 3 Monitoring dashboard tracking Requests, 4xx/5xx error rates, and TTFB latency with zero extra setup.",
          },
        ],
      },
      {
        heading: "3. The Most Important Part: Real-World Costs",
        paragraphs: [
          "AWS Amplify Hosting is pay-as-you-go — extremely cheap for low-traffic sites, but structurally different from a flat-rate VPS:",
        ],
        bullets: [
          {
            label: "AWS Free Tier (first 12 months):",
            text: "1,000 build minutes, 5 GB storage, 15 GB CDN bandwidth served, and 500,000 SSR requests/month — $0/month for a personal portfolio.",
          },
          {
            label: "Pay-As-You-Go Rates (after Free Tier):",
            text: "Build minutes at $0.01/min, storage at $0.023/GB-month, CDN bandwidth at $0.15/GB served, and SSR compute at $0.30 per 1M requests + $0.20/GB-hour.",
          },
          {
            label: "Typical Portfolio Monthly Bill:",
            text: "For ~20 build minutes and 1–5 GB of traffic per month, expect roughly $0.50–$2.00/month.",
          },
          {
            label: "Cost Trade-Off vs. k3s VPS + Cloudflare Free Tier:",
            text: "Amplify's egress is metered ($0.15/GB), meaning a viral spike or aggressive bot scrape can raise your bill. A single Linux VPS behind Cloudflare's Free Tier stays 100% flat-rate across unlimited apps, backends, databases, and observability tools.",
          },
        ],
        callout:
          "Built-in cost & health guardrails: AWS Amplify integrates directly with CloudWatch monitoring/logs and AWS Cost Explorer + AWS Budgets, so setting a $5/month budget email alert takes two minutes and keeps metered egress completely predictable.",
      },
      {
        heading: "4. Key Lessons Learned",
        bullets: [
          {
            label: "Know your Amplify generation:",
            text: "Amplify Gen 3 (amplifygen3) defaults Next.js apps to OpenNext (output: \"standalone\"). Make your build output environment-aware instead of trying Gen 1/2 platform overrides.",
          },
          {
            label: "Design for portability from day one:",
            text: "A single NEXT_OUTPUT environment variable keeps the same codebase deployable to both serverless AWS and containerized Kubernetes with zero vendor lock-in.",
          },
          {
            label: "Watch metered egress on serverless hosting:",
            text: "Serverless looks nearly free at low scale, but pair it with AWS Budgets alerts — or front a flat-rate VPS with Cloudflare when predictable monthly cost is a priority.",
          },
          {
            label: "Automate every rollout:",
            text: "Whether using AWS Amplify's managed CD or GitHub Actions + Argo CD on k3s, eliminating manual SSH deploys makes shipping and rollbacks boring and reliable.",
          },
        ],
      },
    ],
  },
];
