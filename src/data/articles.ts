import type { ExternalArticle } from "@/types/portfolio";

/**
 * Technical articles & engineering notes — supports both on-site full articles
 * (rendered at /articles/[id] when `sections` is provided) and external links
 * published on LinkedIn, Medium, Dev.to, Substack, or Hashnode.
 */
export const articles: ExternalArticle[] = [
  {
    id: "dual-deploying-nextjs-aws-amplify-gen3-k3s",
    title:
      "Dual-Deploying Next.js to AWS Amplify Gen 3 & Self-Managed Kubernetes (k3s): Architecture, Costs & Real Lessons",
    platform: "Engineering Note",
    url: "/articles/dual-deploying-nextjs-aws-amplify-gen3-k3s",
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
