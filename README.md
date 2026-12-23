# Joseph Muiruri — Professional Portfolio (`muiruri.top`)

Evidence-led professional portfolio for **Joseph Muiruri** (Backend, Cloud & AI Systems Engineer), designed to serve employers/recruiters, technology partners, and prospective business clients.

- **Primary Production URL (k3s + Cloudflare):** https://muiruri.top
- **AWS Amplify Gen 3 Mirror:** Deployed automatically from `main` via OpenNext

## Tech Stack
- **Framework:** Next.js 15 (App Router, dual-target build: `output: "standalone"` for AWS Amplify Gen 3 / OpenNext, `NEXT_OUTPUT=export` static bundle for Docker / Nginx on `k3s`)
- **Language:** TypeScript (strict mode)
- **Styling & UI:** Tailwind CSS 3.4, CSS variable design tokens (light/dark), Radix UI + custom shadcn-style primitives (`src/components/ui/`), Lucide React icons
- **SEO & Discovery:** Per-page Open Graph/Twitter metadata, canonical URLs, `Person` JSON-LD structured data, on-site technical articles (`/articles/[slug]`), `sitemap.xml`, and `robots.txt`

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation & Production Builds

```bash
npm run typecheck
npm run build                  # Standalone build (.next/standalone) for AWS Amplify Gen 3 / OpenNext
NEXT_OUTPUT=export npm run build  # Static export (out/) for Docker / Nginx on k3s
```

## Dual-Target Production Deployment

This repository deploys automatically from `main` to **two** production targets:

1. **Self-Managed Kubernetes (`k3s`) + Argo CD GitOps (`muiruri.top`):**
   - [Dockerfile](Dockerfile) builds the static export (`ENV NEXT_OUTPUT=export`) into `nginx:1.27-alpine` with [nginx.conf](nginx.conf) (`/healthz`, gzip, immutable caching).
   - [.github/workflows/deploy.yml](.github/workflows/deploy.yml) builds and pushes `ghcr.io/muiruri3000/portfolio:<sha>` to GHCR and auto-bumps the image tag in [k8s/deployment.yaml](k8s/deployment.yaml) (`[skip ci]`).
   - **Argo CD** ([k8s/argocd/](k8s/argocd/)) auto-syncs `k8s/` into the isolated `portfolio` namespace behind **Cloudflare Edge** (`Full (strict)` Origin TLS) and **Traefik Ingress**.
   - **Observability** ([k8s/monitoring/](k8s/monitoring/)) runs a resource-tuned Helm stack (**Prometheus**, **Blackbox Exporter**, **Node Exporter**, **Grafana** with Gmail SMTP email alerts).

2. **AWS Amplify Gen 3 (OpenNext):**
   - [next.config.ts](next.config.ts) defaults to `output: "standalone"` when `NEXT_OUTPUT` is unset, and [amplify.yml](amplify.yml) points `artifacts.baseDirectory` to `.next`.
   - Includes out-of-the-box CloudFront CDN, CloudWatch monitoring/logging (Requests, 4xx/5xx error rate, TTFB latency), and AWS Cost Explorer / Budgets visibility.

## Environment Variables (Names Only)

Copy `.env.example` to `.env.local`:
- `NEXT_PUBLIC_SITE_URL` — Canonical production domain (defaults to `https://muiruri.top`; used for Open Graph, canonical URLs, `sitemap.xml`, and `robots.txt`).
- `NEXT_PUBLIC_CONTACT_ENDPOINT` — Optional hosted form endpoint (e.g., Formspree or Web3Forms). If left empty, the contact form gracefully opens a pre-filled `mailto:` draft.
- `NEXT_OUTPUT` — Set to `export` for static HTML export (`out/`), or leave unset for Next.js `standalone` output (AWS Amplify Gen 3 / OpenNext).

## Updating Content
- **Profile, experience, certifications, education:** `src/data/profile.ts`
- **Projects & case studies:** `src/data/projects.ts`
- **Capabilities & delivery process:** `src/data/capabilities.ts`
- **On-site & external articles (`/articles/[slug]` & `#articles`):** `src/data/articles.ts` and `public/images/articles/`
- **Project screenshots, diagrams, badges & CV:** `public/images/` and `public/docs/Joseph_Muiruri_CV.pdf`

See `docs/TEMPLATE_ATTRIBUTION.md` for component and asset licensing provenance.
