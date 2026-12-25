import type { ExternalArticle } from "@/types/portfolio";

/**
 * Technical articles & engineering notes — supports both on-site full articles
 * (rendered at /articles/[id] when `sections` is provided) and external links
 * published on LinkedIn, Medium, Dev.to, Substack, or Hashnode.
 */
export const articles: ExternalArticle[] = [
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
