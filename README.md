# Joseph Muiruri — Professional Portfolio

Evidence-led professional portfolio for **Joseph Muiruri** (Backend, Cloud & AI Systems Engineer), designed to serve employers/recruiters, technology partners, and prospective business clients.

## Tech Stack
- **Framework:** Next.js 15 (App Router, static export via `output: "export"`)
- **Language:** TypeScript (strict mode)
- **Styling & UI:** Tailwind CSS 3.4, CSS variable design tokens (light/dark), Radix UI + custom shadcn-style primitives (`src/components/ui/`), Lucide React icons
- **SEO & Discovery:** Per-page Open Graph/Twitter metadata, canonical URLs, `Person` JSON-LD structured data, `sitemap.xml`, and `robots.txt`

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation & Production Build

```bash
npm run typecheck
npm run lint
npm run build
```

`npm run build` outputs a static production bundle to `out/`, ready to deploy on **Vercel**, **Netlify**, **Cloudflare Pages**, **GitHub Pages**, or **cPanel `public_html`**.

## Environment Variables (Names Only)

Copy `.env.example` to `.env.local`:
- `NEXT_PUBLIC_SITE_URL` — Canonical production domain (used for Open Graph, canonical URLs, `sitemap.xml`, and `robots.txt`).
- `NEXT_PUBLIC_CONTACT_ENDPOINT` — Optional hosted form endpoint (e.g., Formspree or Web3Forms). If left empty, the contact form gracefully opens a pre-filled `mailto:` draft.

## Updating Content
- **Profile, experience, certifications, education:** `src/data/profile.ts`
- **Projects & case studies:** `src/data/projects.ts`
- **Capabilities & delivery process:** `src/data/capabilities.ts`
- **External articles (LinkedIn, Medium, Dev.to, etc.):** `src/data/articles.ts`
- **Project screenshots, diagrams, badges & CV:** `public/images/` and `public/docs/`

See `docs/TEMPLATE_ATTRIBUTION.md` for component and asset licensing provenance.
# portfolio
