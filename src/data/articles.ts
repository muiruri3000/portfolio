import type { ExternalArticle } from "@/types/portfolio";

/**
 * Technical articles & engineering notes — supports both on-site full articles
 * (rendered at /articles/[id] when `sections` is provided) and external links
 * published on LinkedIn, Medium, Dev.to, Substack, or Hashnode.
 */
export const articles: ExternalArticle[] = [
  {
    id: "rentflow-ai-reconciliation-real-business-proof",
    title:
      "Real Business Proof: How One AI Question Solved a Confusing KES 4,100 Rent Balance",
    platform: "Engineering Note",
    url: "/articles/rentflow-ai-reconciliation-real-business-proof/",
    publishedDate: "Dec 2026",
    readTime: "4 min read",
    summary:
      "An anonymized real-world case study from RentFlow (telmacsolutions.co.ke): I asked an AI assistant why a tenant showed a 4,100 balance in production, and within minutes it proved the tenant actually had a KES 4,100 credit — while uncovering two subtle ledger display bugs.",
    tags: ["MCP", "Agentic AI", "Django", "Accounting", "Multi-Tenant SaaS"],
    sections: [
      {
        heading: "The Real Question Every Landlord Runs Into",
        paragraphs: [
          "Managing real properties means messy edge cases: a tenant gives notice to move out, their security deposit gets applied toward rent, and then another bank payment arrives unexpectedly. On RentFlow (telmacsolutions.co.ke), a tenant suddenly showed a confusing 4,100 balance.",
          "Instead of digging through spreadsheets for an hour, I asked my AI assistant one plain-English question: why does this tenant have a balance of 4,100 in production? (All names, unit numbers, and bank receipt references below are anonymized.)",
        ],
        images: [
          {
            src: "/images/articles/rentflow-ai-reconciliation-case-study.png",
            alt: "Diagram showing a landlord asking why a tenant has a 4,100 balance, the RentFlow AI investigator inspecting invoices (18,610 billed), payments (18,210 paid), deposit credits (-4,500 applied to November), and two UI display quirks, confirming a true KES -4,100 credit with clear next steps to refund or apply to January rent.",
            caption:
              "Live anonymized case study from RentFlow: (1) I asked a plain-English question; (2) the AI checked billed invoices (18,610), cash payments (18,210), and deposit credit (-4,500); (3) proved the true balance was a KES -4,100 credit and spotted two hidden UI mismatches; and (4) gave clear refund vs. apply-to-rent next steps.",
          },
        ],
      },
      {
        heading: "What the AI Found in Minutes",
        bullets: [
          {
            label: "Not a debt — a KES -4,100 credit:",
            text: "Total charges billed were KES 18,610, cash paid via KCB was KES 18,210, and the security deposit applied toward November rent was KES 4,500. Net balance: 18,610 - 18,210 - 4,500 = KES -4,100 (overpaid in the tenant's favor).",
          },
          {
            label: "Why the balance floated:",
            text: "Because the tenant had an approved move-out notice, I applied the KES 4,500 deposit to cover November's rent (leaving KES 400 in utilities). December's bill (KES 4,710) was paid early, and then a second KES 4,500 bank payment arrived — absorbing the KES 400 and leaving KES 4,100 as an unspent credit.",
          },
          {
            label: "Bonus catch — two hidden UI quirks:",
            text: "While tracing the statement, the AI flagged that the Tenant Ledger tab omitted credit adjustments (showing +400 instead of -4,100), and an earlier October receipt sat marked Unallocated, causing newer payments to match older invoices.",
          },
        ],
        callout:
          "Practical decision: Because the AI verified every shilling against the live statement and checked the move-out notice, I immediately had two clear options — refund KES 4,100 on exit (after final utilities), or apply it to January rent if the tenant stayed.",
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "Credit (Negative Balance):",
            text: "Money owed back to the tenant because payments and applied credits exceed total billed charges.",
          },
          {
            label: "Unallocated Receipt:",
            text: "A recorded payment that has not yet been linked to a specific monthly invoice.",
          },
          {
            label: "Double-Entry Reconciliation:",
            text: "Checking every invoice, cash payment, reversal, and deposit credit together so totals always match real money.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout:
          "Want AI assistants that actually help resolve real operational and accounting questions inside your business software? I build production Django + React SaaS systems with governed AI reconciliation and audit trails.",
        links: [
          {
            label: "Build a Safe Business AI Assistant",
            href: "/contact/",
          },
        ],
      },
    ],
  },
  {
    id: "seo-optimization-step-by-step-guide",
    title:
      "SEO Optimization Step by Step: How I Ranked muiruri.top on Page 1 & ruirutitans.com #1",
    platform: "Engineering Note",
    url: "/articles/seo-optimization-step-by-step-guide/",
    publishedDate: "Dec 2026",
    readTime: "6 min read",
    summary:
      "A practical, plain-language 6-step SEO checklist covering crawler access, page identity tags, sitemap.xml, Schema.org JSON-LD, AI-ready files (llms.txt & ard.json), Core Web Vitals, and Search Console verification — using the exact steps that got my sites indexed and ranking fast.",
    tags: [
      "SEO",
      "Cloudflare",
      "Google Search Console",
      "Core Web Vitals",
      "AI Crawlers",
    ],
    sections: [
      {
        heading: "Step 1 — Make Sure Crawlers Can Actually Reach Your Site",
        paragraphs: [
          "The most common reason a good site never ranks is simple: Google is quietly blocked at the door. Before tweaking keywords or writing more blog posts, check robots.txt and your firewall.",
          "On ruirutitans.com, Cloudflare's Managed rules blocked Googlebot IPs with HTTP 403 while normal browsers saw HTTP 200. Adding a top-priority WAF Skip rule for (cf.client.bot) and disabling 'Block AI training crawlers' opened the door cleanly — and ruirutitans.com hit #1 on Google in roughly 4 hours.",
        ],
        images: [
          {
            src: "/images/articles/seo-optimization-step-by-step-flow.png",
            alt: "Six-step SEO pipeline diagram showing: 1. Unblock Crawlers (robots.txt and cf.client.bot), 2. Page Identity (title, canonical, H1), 3. Submit sitemap.xml (GSC Status: Success), 4. Schema and AI Files (JSON-LD, llms.txt, ard.json), 5. Speed and HTTPS (Core Web Vitals + TLS), and 6. Live Test and Rank (Test Live URL + backlinks).",
            caption:
              "My 6-step SEO pipeline: (1) unblock crawlers in robots.txt and Cloudflare; (2) give every page unique title, description, canonical, and H1; (3) submit sitemap.xml; (4) add JSON-LD, llms.txt, and ard.json; (5) stay fast on HTTPS; and (6) verify with Test Live URL + real backlinks.",
          },
        ],
      },
      {
        heading: "Step 2 — Give Every Page a Clear Identity",
        bullets: [
          {
            label: "Unique <title> tag:",
            text: "Write a short, descriptive title under ~60 characters telling both humans and Google what the page is about.",
          },
          {
            label: "Meta description:",
            text: "Summarize the page in 1–2 plain sentences so people actually want to click your link in search results.",
          },
          {
            label: "Canonical URL (<link rel='canonical'>):",
            text: "Point duplicate variations (www vs non-www, trailing slash) to one official URL so Google never splits ranking credit.",
          },
          {
            label: "One clear <h1> & clean URL slug:",
            text: "Use readable URLs like /articles/seo-optimization-step-by-step-guide/ and keep heading levels sequential (H1 → H2 → H3).",
          },
        ],
      },
      {
        heading: "Step 3 — Publish a Clean sitemap.xml",
        paragraphs: [
          "A sitemap.xml file is the table of contents you hand directly to Google. List every public page you want indexed — including About, Fixtures, Results, Standings, Projects, and Articles — using their canonical URLs.",
          "Submit it inside Google Search Console → Sitemaps and verify that Status reads Success with discovered pages greater than 0.",
        ],
      },
      {
        heading: "Step 4 — Add Structured Data & AI-Ready Files",
        bullets: [
          {
            label: "Schema.org JSON-LD:",
            text: "Attach structured metadata (Person, SportsTeam, TechArticle, CollectionPage, BreadcrumbList) so Google understands the exact entity behind your site.",
          },
          {
            label: "llms.txt & /.well-known/ard.json:",
            text: "Publish a concise Markdown summary at /llms.txt and an ARD catalog at /.well-known/ard.json so AI assistants (ChatGPT, Claude, Perplexity) cite your pages accurately.",
          },
          {
            label: "Open Graph & Twitter cards:",
            text: "Add preview images and titles so links look crisp when shared on WhatsApp, LinkedIn, or X.",
          },
        ],
      },
      {
        heading: "Step 5 — Keep Pages Fast, Mobile-Friendly & HTTPS",
        bullets: [
          {
            label: "Core Web Vitals:",
            text: "Compress images (WebP), reserve space so layouts don't jump (CLS), and keep heavy JavaScript out of the initial load so pages open instantly on mobile.",
          },
          {
            label: "Full (Strict) HTTPS & Security Headers:",
            text: "Serve every page over HTTPS (Cloudflare Edge + Origin TLS Secret on k3s) with HSTS and nosniff headers.",
          },
          {
            label: "Internal Linking & Sitelinks:",
            text: "Use real <a href='...'> links between related articles, categories, and key pages so both visitors and Googlebot can discover everything effortlessly.",
          },
        ],
      },
      {
        heading: "Step 6 — Test Live, Request Indexing & Build Real Backlinks",
        bullets: [
          {
            label: "Run Test Live URL in Search Console:",
            text: "Never trust an old cached crawl date. Confirm Page fetch: Successful, Crawl allowed: Yes, Indexing allowed: Yes, and your exact User-declared canonical.",
          },
          {
            label: "Test AI crawlers with curl:",
            text: "Run curl -i -A 'GPTBot/1.0' and curl -i -A 'ClaudeBot/1.0' against your key URLs and confirm HTTP/2 200.",
          },
          {
            label: "Add real third-party backlinks:",
            text: "Link your domain from GitHub, LinkedIn, and Dev.to/Hashnode posts. Backlinks tell Google (and AI Overview) that your site is real and trusted.",
          },
        ],
        callout:
          "Key takeaway: Great SEO is 80% removing friction — fast pages, clean HTML, valid sitemaps, zero firewall blocks on verified bots, and helpful writing people actually want to read.",
        links: [
          {
            label: "Download my Website Speed, SEO & Security AI Skill (SKILL.md)",
            href: "/docs/website-speed-seo-security-optimization-SKILL.md",
          },
        ],
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "Canonical URL:",
            text: "The single official address you tell Google to index when a page can be reached at multiple URLs.",
          },
          {
            label: "sitemap.xml:",
            text: "An XML file listing every public page on your site so search engines can find and crawl them efficiently.",
          },
          {
            label: "Core Web Vitals:",
            text: "Google's speed and user-experience scores measuring load time (LCP), responsiveness (INP), and visual stability (CLS).",
          },
          {
            label: "JSON-LD (Structured Data):",
            text: "Machine-readable metadata embedded in a page that tells search engines what your site, article, or organization represents.",
          },
          {
            label: "Backlink:",
            text: "A link from another trusted website (like GitHub or LinkedIn) pointing to your domain.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Need help getting your site to rank on Google and show up cleanly for AI crawlers? I offer fixed-scope technical SEO, sitemap, Core Web Vitals, and Cloudflare audits.",
        links: [
          {
            label: "Book an SEO & Cloudflare Audit",
            href: "/contact/",
          },
        ],
      },

    ],
  },
  {
    id: "kubernetes-secrets-every-method-explained",
    title:
      "How to Store and Use Secrets Securely in Kubernetes (Every Method Explained)",
    platform: "Engineering Note",
    url: "/articles/kubernetes-secrets-every-method-explained/",
    publishedDate: "Dec 2026",
    readTime: "6 min read",
    summary:
      "A plain-language, step-by-step comparison of every major way to manage passwords, API keys, and TLS certificates in Kubernetes and k3s — from native Secrets and Sealed Secrets to External Secrets Operator, Secrets Store CSI Driver, and zero-trust RBAC.",
    tags: ["Kubernetes", "k3s", "Security", "RBAC", "Secrets", "DevOps"],
    sections: [
      {
        heading: "Why Kubernetes Secrets Need Special Care",
        paragraphs: [
          "A plain Kubernetes Secret is only base64-encoded by default — not encrypted. Base64 is just a reversible text encoding, like writing a password in Morse code. Anyone with permission to run kubectl get secret can decode it in one second.",
          "Think of secrets like house keys: never tape them to the front door (Git), limit who holds a copy (RBAC), and lock the key cabinet (encryption at rest or an external vault).",
        ],
        images: [
          {
            src: "/images/articles/kubernetes-secrets-methods-architecture.png",
            alt: "Architecture diagram comparing five Kubernetes secret delivery methods flowing into an app namespace protected by a ServiceAccount and RBAC: kubectl native Secrets, Sealed Secrets/SOPS encrypted in Git, External Secrets Operator syncing from AWS Secrets Manager/Vault, and Secrets Store CSI Driver mounting directly into memory.",
            caption:
              "Every way secrets enter a Kubernetes Pod: (1) native K8s Secret created via kubectl; (2) Sealed Secrets / SOPS encrypted safely in Git; (3) External Secrets Operator syncing from an external vault; (4) Secrets Store CSI Driver mounting straight into RAM with zero K8s Secret stored; and (5) ServiceAccount + RBAC enforcing least-privilege access.",
          },
        ],
      },
      {
        heading: "Method 1: Native Kubernetes Secrets (+ Encryption at Rest)",
        paragraphs: [
          "The simplest option for a small single-VPS k3s cluster: create the Secret directly on the cluster with kubectl (never committed to Git). I use this pattern for ruirutitans-secrets, ruirutitans-tls-cert, and portfolio-secrets.",
          "To harden native Secrets, enable encryption at rest on k3s (--secrets-encryption) so values stored in SQLite or etcd are scrambled on disk, and lock down read access with RBAC.",
        ],
        callout:
          "Best for: solo developers, small k3s clusters, and fast setups where you strictly keep secrets out of Git and restrict cluster users.",
      },
      {
        heading: "Method 2: Injecting Into Pods (envFrom vs. Mounted Files)",
        bullets: [
          {
            label: "Environment variables (envFrom / secretKeyRef):",
            text: "Easy to use in Django or Next.js (like DB_PASSWORD or SECRET_KEY). Trade-off: changing a secret requires restarting the Pod, and misconfigured crash dumps can sometimes print env vars.",
          },
          {
            label: "Mounted Secret volume (files):",
            text: "Best for TLS certificates, SSH keys, or JSON credentials. Kubernetes mounts them as in-memory files, and updates propagate automatically without always restarting the container.",
          },
        ],
      },
      {
        heading: "Method 3: Sealed Secrets & SOPS (Encrypted in Git for GitOps)",
        paragraphs: [
          "With Argo CD GitOps, everything lives in Git — except raw secrets. Sealed Secrets (Bitnami) and Mozilla SOPS solve this by encrypting your secret files before you commit them.",
          "Only the cluster's controller (or your KMS key) can decrypt the file back into a Kubernetes Secret. That means your Git repository stays 100% safe to store and review, even for pull requests.",
        ],
        callout:
          "Best for: GitOps teams using Argo CD or Flux who want version-controlled secrets without running an external vault service.",
      },
      {
        heading: "Method 4 & 5: External Vaults (ESO vs. Secrets Store CSI Driver)",
        bullets: [
          {
            label: "External Secrets Operator (ESO):",
            text: "Connects Kubernetes to AWS Secrets Manager, HashiCorp Vault, Azure Key Vault, or Infisical and automatically syncs values into Kubernetes Secrets. Easy for apps to consume, though a Secret object still exists inside the cluster — so pair it with strict RBAC.",
          },
          {
            label: "Secrets Store CSI Driver:",
            text: "Mounts secrets directly from your external vault into the Pod's RAM as temporary files when the Pod starts. No Kubernetes Secret object is ever written to etcd or SQLite, so other cluster users cannot list or read it with kubectl get secret.",
          },
        ],
        callout:
          "Best for: multi-developer teams, strict compliance, and zero-trust setups where secrets must never live inside Kubernetes at all.",
      },
      {
        heading: "Three Guardrails I Always Apply (Plus Glossary)",
        bullets: [
          {
            label: "1. Dedicated ServiceAccount + RBAC:",
            text: "Turn off automountServiceAccountToken when an app does not call the Kubernetes API, and scope Roles with resourceNames to only the exact Secret that app needs.",
          },
          {
            label: "2. .gitignore Hygiene:",
            text: "Block *.pem, .env*, *.sqlite3, and local key files from ever entering Git. If a key ever slips into a commit, rotate it immediately — deleting it in a later commit does not erase history.",
          },
          {
            label: "3. Regular Rotation:",
            text: "Treat secrets as temporary. Short-lived tokens and automated rotation limit the blast radius if anything is ever exposed.",
          },
        ],
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "Base64:",
            text: "A reversible text encoding (not encryption) used by default in Kubernetes Secrets.",
          },
          {
            label: "Encryption at Rest:",
            text: "Scrambling data saved on disk (in etcd or SQLite) so raw file access cannot reveal secret values.",
          },
          {
            label: "External Secrets Operator (ESO):",
            text: "A Kubernetes add-on that pulls secrets from an external vault and keeps matching Kubernetes Secrets synced.",
          },
          {
            label: "Secrets Store CSI Driver:",
            text: "A plugin that mounts secrets from an external vault straight into a Pod's memory without creating a Kubernetes Secret object.",
          },
          {
            label: "Sealed Secrets / SOPS:",
            text: "Tools that encrypt secret YAML files so they can be safely committed to Git for GitOps workflows.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Worried about exposed API keys or messy secret management in Kubernetes? I can help you harden k3s or EKS with encrypted Secrets, RBAC, or external vault integration.",
        links: [
          {
            label: "Discuss Kubernetes Security",
            href: "/contact/",
          },
        ],
      },

    ],
  },
  {
    id: "zero-trust-mcp-gateway-ruirutitans-rentflow-cleahub",
    title:
      "How I Built a Zero-Trust /api/mcp/ Gateway Inside Django (No Raw SQL Allowed)",
    platform: "Engineering Note",
    url: "/articles/zero-trust-mcp-gateway-ruirutitans-rentflow-cleahub/",
    publishedDate: "Dec 2026",
    readTime: "4 min read",
    summary:
      "How I exposed live business data safely to both web AI assistants and Claude Desktop across Ruiru Titans, RentFlow, and CleaHub using a thin /api/mcp/ gateway that re-checks roles on every call and verifies every number in code.",
    tags: ["MCP", "Agentic AI", "Django", "Zero Trust", "Security"],
    sections: [
      {
        heading: "Why I Never Give an AI Direct Database Access",
        paragraphs: [
          "When I added AI assistants to Ruiru Titans, RentFlow, and CleaHub, the fastest shortcut would have been handing a language model raw SQL access. In production business apps, that shortcut creates two unacceptable risks: cross-tenant data leaks and confident-sounding wrong numbers.",
          "Instead, I built a zero-trust /api/mcp/ gateway inside Django — think of it like a bank teller standing behind bulletproof glass instead of handing customers the vault key.",
        ],
        images: [
          {
            src: "/images/articles/zero-trust-mcp-gateway-architecture.png",
            alt: "Architecture diagram showing a Web AI Assistant and Claude Desktop calling a Django /api/mcp/ gateway that runs a live DB role and tenant gate, executes approved named MCP tools with no raw SQL, checks numbers with a grounding verifier, queries tenant-scoped PostgreSQL/MySQL data, and logs an immutable AIExecutionLog.",
            caption:
              "My zero-trust MCP gateway: (1) staff or Claude Desktop call /api/mcp/; (2) live DB role and tenant checks run on every call; (3) approved named tools query strictly scoped database rows; and (4) code verifies every figure and writes an immutable AIExecutionLog.",
          },
        ],
      },
      {
        heading: "How the Gateway Enforces Zero Trust",
        bullets: [
          {
            label: "1. Live role and tenant check on every call:",
            text: "I never trust a user role or tenant_id sent by the browser or guessed by the AI. Every MCP tool re-checks the actor's active role directly against the live database.",
          },
          {
            label: "2. Named tools instead of raw SQL:",
            text: "The model can only pick from a small allowlist of typed tools (like arrears summaries or fixture lookups). My server-side Django ORM scoping decides exactly which rows are allowed to leave the database.",
          },
          {
            label: "3. Deterministic grounding check:",
            text: "All totals, balances, and counts are computed in Python/SQL first, then verified against the AI's final reply so hallucinated numbers never reach the user.",
          },
        ],
        callout:
          "Practical rule: One in-process Django MCP layer powers both the web chat assistant and Claude Desktop without duplicating a single line of business logic.",
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "MCP (Model Context Protocol):",
            text: "A standard way to connect AI assistants to specific, approved tools inside an app instead of open database access.",
          },
          {
            label: "Zero Trust:",
            text: "A security model where every single request is verified against live permissions, even if it comes from inside the same app.",
          },
          {
            label: "Grounding Verifier:",
            text: "Server-side code that checks the numbers in an AI's answer against real database results before showing them to the user.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Want to connect an AI assistant to your live business database without risking leaked data or wrong numbers? I build governed, zero-trust MCP gateways over Django and PostgreSQL.",
        links: [
          {
            label: "Build a Safe AI / MCP Assistant",
            href: "/contact/",
          },
        ],
      },

    ],
  },
  {
    id: "ai-observability-logging-costs-grounding-k3s",
    title:
      "Observability for Business AI: Logging Prompts, Costs, and Grounding Without Leaking PII",
    platform: "Engineering Note",
    url: "/articles/ai-observability-logging-costs-grounding-k3s/",
    publishedDate: "Dec 2026",
    readTime: "4 min read",
    summary:
      "How I monitor production AI assistants on a single-VPS k3s stack: scrubbing PII before logging, recording immutable AIExecutionLog rows, exporting Prometheus cost and latency alerts, and running golden CI eval suites.",
    tags: ["MCP", "AI Observability", "Prometheus", "Grafana", "OpenTelemetry"],
    sections: [
      {
        heading: "Why Shipping AI Without Monitoring Is Flying Blind",
        paragraphs: [
          "With normal web endpoints, a 500 error tells you something broke. With AI assistants, the server can return HTTP 200 OK while quietly giving a wrong balance, leaking a phone number into logs, or burning through token budgets.",
          "To keep my SaaS AI assistants trustworthy on a small k3s VPS, I built a lightweight observability pipeline that tracks cost, latency, and accuracy without storing sensitive customer data.",
        ],
        images: [
          {
            src: "/images/articles/ai-observability-pipeline-architecture.png",
            alt: "Architecture diagram showing an AI/MCP request passing through a PII scrubber into PostgreSQL AIExecutionLog, OpenTelemetry traces, and Prometheus metrics, feeding Grafana email alerts and golden CI evaluation suites.",
            caption:
              "My AI observability pipeline: (1) every request passes through a PII scrubber; (2) clean metadata lands in AIExecutionLog; (3) Prometheus and Grafana track token cost, latency, and alerts; and (4) golden CI eval suites block regressions before deploy.",
          },
        ],
      },
      {
        heading: "The Four Layers I Instrument",
        bullets: [
          {
            label: "1. PII Scrubbing first:",
            text: "Before any prompt metadata hits the database, a scrubber strips tokens, phone numbers, and emails so audit logs stay useful without becoming a privacy risk.",
          },
          {
            label: "2. Immutable AIExecutionLog:",
            text: "Every tool call records who asked, which tool ran, latency, token counts, and whether the grounding check passed or failed.",
          },
          {
            label: "3. Prometheus + Grafana alerts:",
            text: "Simple counters track cost spikes, slow tool calls, and grounding failures and send email alerts through Grafana SMTP.",
          },
          {
            label: "4. Golden CI eval suite:",
            text: "A small set of repeatable test questions runs in CI to catch prompt or tool regressions before code ever reaches k3s.",
          },
        ],
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "PII (Personally Identifiable Information):",
            text: "Private details such as phone numbers, email addresses, IDs, or tokens that should be stripped from logs.",
          },
          {
            label: "OpenTelemetry:",
            text: "An open standard for tracing how long each step of a request takes across services.",
          },
          {
            label: "Golden Eval Suite:",
            text: "A curated set of test questions with known correct answers used in CI to verify an AI assistant has not regressed.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Running AI features in production without cost alerts or accuracy checks? I set up PII-safe audit logging, Prometheus/Grafana dashboards, and CI evaluation suites.",
        links: [
          {
            label: "Add AI Observability to Your App",
            href: "/contact/",
          },
        ],
      },

    ],
  },
  {
    id: "mpesa-kcb-webhooks-idempotency-double-entry",
    title:
      "Handling M-Pesa C2B & KCB Bank Till Webhooks Safely (Idempotency & Double-Entry Accounting)",
    platform: "Engineering Note",
    url: "/articles/mpesa-kcb-webhooks-idempotency-double-entry/",
    publishedDate: "Dec 2026",
    readTime: "4 min read",
    summary:
      "How I prevent duplicate rent credits and silent balance drift in RentFlow and CleaHub using idempotent webhook checks and immutable double-entry ledger entries.",
    tags: ["Multi-Tenant SaaS", "Payments", "M-Pesa", "Django", "Accounting"],
    sections: [
      {
        heading: "Why Payment Webhooks Cannot Be Trusted Only Once",
        paragraphs: [
          "Mobile money and bank networks retry callbacks whenever a timeout or blip happens. If your webhook blindly adds the payment amount to a user's balance column, a single retried M-Pesa callback can credit the same customer twice.",
          "Across RentFlow and CleaHub, I treat every M-Pesa C2B and KCB Bank Till webhook as potentially duplicated and record every shilling using double-entry accounting.",
        ],
        images: [
          {
            src: "/images/articles/mpesa-idempotent-double-entry-architecture.png",
            alt: "Architecture diagram showing M-Pesa C2B and KCB Bank Till webhooks hitting an idempotent Django handler with a UNIQUE transaction reference check that ignores duplicates with HTTP 200 OK and posts balanced debit/credit rows to an immutable ledger.",
            caption:
              "Safe payment reconciliation: (1) M-Pesa or KCB sends a webhook; (2) a UNIQUE tx_ref index catches retries and returns 200 OK; (3) new payments post balanced debit/credit entries inside one DB transaction; and (4) balances are computed from the immutable ledger.",
          },
        ],
      },
      {
        heading: "Two Rules That Protect Real Money",
        bullets: [
          {
            label: "1. Enforce idempotency in the database:",
            text: "Every provider transaction reference has a UNIQUE constraint in PostgreSQL. If the same receipt arrives twice, my handler ignores the duplicate and returns HTTP 200 OK so the provider stops retrying.",
          },
          {
            label: "2. Never overwrite a balance column:",
            text: "Instead, every payment writes balanced, immutable debit and credit rows inside a single atomic database transaction. A customer's balance is always the sum of verified ledger entries.",
          },
        ],
        callout:
          "Key takeaway: If your financial math can be replayed from an immutable ledger, you can always prove where every shilling came from.",
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "Idempotency:",
            text: "Designing an action so running it twice produces the exact same result as running it once (preventing double-charging or double-crediting).",
          },
          {
            label: "Webhook:",
            text: "An automatic HTTP callback sent by a payment provider (like M-Pesa or KCB) to notify your server that money arrived.",
          },
          {
            label: "Double-Entry Accounting:",
            text: "A bookkeeping rule where every transaction records both where money came from (credit) and where it went (debit) so totals always balance.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Building or fixing M-Pesa C2B or bank till reconciliation in your business app? I help teams implement idempotent webhooks and clean double-entry accounting ledgers.",
        links: [
          {
            label: "Get Help With Payment Integration",
            href: "/contact/",
          },
        ],
      },

    ],
  },
  {
    id: "k3s-least-privilege-rbac-serviceaccounts-secret-cleanup",
    title:
      "Adding Least-Privilege RBAC & ServiceAccounts to a Single-VPS k3s Cluster",
    platform: "Engineering Note",
    url: "/articles/k3s-least-privilege-rbac-serviceaccounts-secret-cleanup/",
    publishedDate: "Dec 2026",
    readTime: "4 min read",
    summary:
      "How I hardened my portfolio namespace on k3s with a dedicated ServiceAccount, disabled API token automounting, single-secret Role scoping, and clean .gitignore secret hygiene.",
    tags: ["Multi-Tenant SaaS", "Kubernetes", "k3s", "RBAC", "Security"],
    sections: [
      {
        heading: "Why Default Kubernetes Permissions Are Too Broad",
        paragraphs: [
          "By default, Kubernetes assigns every Pod the namespace's default ServiceAccount and mounts an API token inside the container — even when a web app has zero reason to call the Kubernetes API.",
          "While hardening my k3s cluster, I locked down my portfolio namespace with a dedicated ServiceAccount, least-privilege RBAC, and strict Git hygiene so secrets never leak into version control.",
        ],
        images: [
          {
            src: "/images/articles/k3s-rbac-serviceaccount-architecture.png",
            alt: "Architecture diagram showing .gitignore blocking secret keys and SQLite files, kubectl creating rotated secrets, the portfolio Pod running with the portfolio-app ServiceAccount (automountServiceAccountToken: false), and a Role/RoleBinding granting get only on portfolio-secrets.",
            caption:
              "Least-privilege k3s access: (1) secrets are created via kubectl and blocked from Git by .gitignore; (2) the Pod runs as portfolio-app with automountServiceAccountToken: false; (3) Role & RoleBinding scope access strictly to portfolio-secrets; and (4) unrelated secrets remain unreachable.",
          },
        ],
      },
      {
        heading: "The Three Small YAML Changes That Matter Most",
        bullets: [
          {
            label: "1. Dedicated ServiceAccount with token automount off:",
            text: "Setting automountServiceAccountToken: false on both the ServiceAccount and Deployment removes unnecessary API credentials from the running container.",
          },
          {
            label: "2. Scope RBAC to a single secret name:",
            text: "Using resourceNames: ['portfolio-secrets'] with verbs: ['get'] ensures the Role cannot list or read any other Secret in the namespace.",
          },
          {
            label: "3. Keep local runtime files out of Git:",
            text: "Adding __pycache__/, *.pyc, backend/data/.django_secret_key, and backend/data/cms.sqlite3 to .gitignore — and rotating any secret that ever touches commit history — closes the easiest leak path.",
          },
        ],
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "RBAC (Role-Based Access Control):",
            text: "Kubernetes' permission system that controls which users or Pods can read, create, or delete specific resources.",
          },
          {
            label: "ServiceAccount:",
            text: "A non-human identity assigned to a Pod instead of a human user account.",
          },
          {
            label: "Least Privilege:",
            text: "A security rule that gives every user and app only the minimum permissions required to do its job.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Need to lock down cluster permissions, ServiceAccounts, and Git secret hygiene on your k3s VPS? I can review your manifests and implement least-privilege RBAC.",
        links: [
          {
            label: "Harden Your k3s Cluster",
            href: "/contact/",
          },
        ],
      },

    ],
  },
  {
    id: "tuning-prometheus-grafana-5gb-k3s-vps",
    title:
      "Tuning Prometheus & Grafana on a 5.3 GiB VPS (Cutting Bandwidth 36% & Disk Reads 22%)",
    platform: "Engineering Note",
    url: "/articles/tuning-prometheus-grafana-5gb-k3s-vps/",
    publishedDate: "Dec 2026",
    readTime: "4 min read",
    summary:
      "Real before-and-after Grafana numbers from my 5.3 GiB single-VPS k3s cluster: how lowering Prometheus retention from 15d to 7d and slowing scrape intervals from 30s to 60s immediately freed CPU, RAM, bandwidth, and disk I/O.",
    tags: ["Kubernetes", "k3s", "Prometheus", "Grafana", "Cost Optimization"],
    sections: [
      {
        heading: "When Monitoring Uses More Server Than Your Apps",
        paragraphs: [
          "On my 5.3 GiB, 2 vCPU k3s VPS hosting muiruri.top and ruirutitans.com, the live websites barely touched the server (80 MiB for portfolio, 451 MiB for ruirutitans). Meanwhile, the monitoring namespace was consuming 1.14 GiB of RAM, ~90% of cluster CPU, and 1.10 Gb/s of disk reads.",
          "With 1.2 GiB of swap already in use, tuning Prometheus wasn't optional — it was the easiest way to make room for new apps without paying for a bigger VPS.",
        ],
        images: [
          {
            src: "/images/articles/prometheus-tuning-5gb-vps-architecture.png",
            alt: "Before and after diagram showing heavy default Prometheus settings (15d/5GB retention, 30s scrape, 10s Grafana refresh causing 1.10 Gb/s disk reads) tuned down to 7d/3GB retention, 60s scrape intervals, and 1m Grafana refresh, achieving 36% lower receive bandwidth and 22% lower disk reads.",
            caption:
              "Tuning my 5.3 GiB VPS: (1) moved from 15d/30s defaults to 7d/60s; (2) halved scrape, probe, and evaluation intervals; (3) slowed Grafana auto-refresh from 10s to 1m; and (4) measured -36% receive bandwidth and -22% disk reads right away.",
          },
        ],
      },
      {
        heading: "The Exact Changes & Real Before/After Numbers",
        bullets: [
          {
            label: "Retention 15d / 5GB → 7d / 3GB:",
            text: "Keeps a full week of troubleshooting history while shrinking disk pressure on the VPS.",
          },
          {
            label: "Scrape, probes & evaluation 30s → 60s:",
            text: "Cuts metric ingestion and alert evaluation work in half across values-kube-prometheus-stack.yaml, probes.yaml, and traefik-servicemonitor.yaml.",
          },
          {
            label: "Grafana auto-refresh 10s → 1m:",
            text: "Stopped my open browser tab from hammering Prometheus with heavy cluster PromQL queries every 10 seconds.",
          },
          {
            label: "Measured result:",
            text: "CPU dropped 73.1% → 65.1%, RAM dropped 76.7% → 70.5%, monitoring receive bandwidth fell 1.20 Mb/s → 763 kb/s (-36%), and disk reads fell 1.10 Gb/s → 857 Mb/s (-22%).",
          },
        ],
        callout:
          "Bonus check: Always verify the live cluster with kubectl get prometheus -n monitoring — Git changes alone do not reload Prometheus unless Argo CD or Helm applies them.",
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "Retention:",
            text: "How long Prometheus keeps historical metrics on disk before deleting older data.",
          },
          {
            label: "Scrape Interval:",
            text: "How often Prometheus collects fresh metrics from your apps and cluster.",
          },
          {
            label: "IOPS:",
            text: "Input/Output Operations Per Second — how many disk read or write requests happen each second.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Is monitoring eating too much CPU, RAM, or disk on your small VPS? I tune Prometheus, Grafana, and Kubernetes resource limits so your apps stay fast on modest hardware.",
        links: [
          {
            label: "Optimize Your Monitoring Stack",
            href: "/contact/",
          },
        ],
      },

    ],
  },
  {
    id: "fixing-cloudflare-403-googlebot-ai-crawlers-k3s",
    title:
      "Why Google & AI Crawlers Got 403 on Cloudflare (And How to Prove They Work)",
    platform: "Engineering Note",
    url: "/articles/fixing-cloudflare-403-googlebot-ai-crawlers-k3s/",
    publishedDate: "Dec 2026",
    readTime: "4 min read",
    summary:
      "A step-by-step troubleshooting story from ruirutitans.com and muiruri.top on k3s behind Cloudflare Free: why browsers saw 200 OK while Google Search Console and ClaudeBot hit HTTP 403, the exact two Cloudflare rules responsible, and the live tests that proved both sites are now open to search engines and AI agents.",
    tags: [
      "Cloudflare",
      "SEO",
      "Google Search Console",
      "AI Crawlers",
      "Kubernetes",
      "k3s",
    ],
    sections: [
      {
        heading: "The Symptom: Fine in Your Browser, 403 for Google",
        paragraphs: [
          "On muiruri.top, my articles were filling Page 1 of Google Search — including brand-new engineering notes. Yet on ruirutitans.com, hosted on the exact same k3s VPS behind Cloudflare Free, Google Search Console reported HTTP Error 403 on sitemap.xml even though opening it in a browser worked every time.",
          "Even more confusing: turning off Bot Fight Mode did not fix it, and running curl with a Googlebot User-Agent from my laptop still returned HTTP/2 200.",
        ],
        images: [
          {
            src: "/images/articles/cloudflare-googlebot-ai-crawler-fix.png",
            alt: "Architecture diagram showing Googlebot (192.178.4.133-135), AI agents (GPTBot and ClaudeBot), and regular browsers passing through Cloudflare Edge security checks (cf.client.bot Skip rule, Managed Rules / AI Block, Security Events, and Full Strict TLS) to a single k3s VPS serving sitemap.xml, llms.txt, ard.json, and robots.txt.",
            caption:
              "How I diagnosed and fixed both 403 blocks: (1) a custom WAF rule (cf.client.bot -> Skip Managed rules) lets verified Googlebot through; (2) turning off 'Block AI training crawlers' stopped 403s on ClaudeBot; (3) Security -> Events pinpointed both exact rule names; and (4) live curl tests + Search Console confirmed HTTP 200 across both domains.",
          },
        ],
      },
      {
        heading: "What Cloudflare Security Events Revealed",
        paragraphs: [
          "Opening Cloudflare → Security → Events gave me the smoking gun in seconds. Real Googlebot IPs (192.178.4.133, 192.178.4.134, and 192.178.4.135) were being blocked with HTTP 403 — not by Bot Fight Mode, and not by my k3s server — but by two default Cloudflare rules:",
        ],
        bullets: [
          {
            label: "1. Managed rules blocked Googlebot:",
            text: "Cloudflare's Managed ruleset returned HTTP 403 when Googlebot fetched /sitemap.xml. Adding a top-priority WAF Custom Rule with expression (cf.client.bot) and action Skip (All managed rules, Browser Integrity Check, Security Level) let verified search engines through without turning off protection for bad bots.",
          },
          {
            label: "2. 'Block AI training crawlers' blocked ClaudeBot:",
            text: "Testing with ClaudeBot/1.0 returned HTTP/2 403 ('Your request was blocked.'). Security Events traced it directly to Cloudflare Bot Management's 'Block AI training crawlers' rule. Turning that rule off for ruirutitans.com immediately restored HTTP/2 200.",
          },
        ],
      },
      {
        heading: "How to Confirm Everything Works With Real Tests",
        bullets: [
          {
            label: "Check robots.txt:",
            text: "Run curl -s https://muiruri.top/robots.txt and confirm Allow: / is present with only private paths (/admin/, /api/, /healthz/) disallowed and a Sitemap: URL listed.",
          },
          {
            label: "Test AI-ready files & headers:",
            text: "Run curl -i -A 'GPTBot/1.0' https://muiruri.top/llms.txt and curl -i -A 'ClaudeBot/1.0' https://ruirutitans.com/. Look for HTTP/2 200, real HTML/Markdown content, and the Link: </.well-known/ard.json>; rel='ard' discovery header.",
          },
          {
            label: "Run Google Search Console Test Live URL:",
            text: "Inspect the URL in Search Console and click Test Live URL (don't rely on the cached crawl date). Confirm Page fetch: Successful, Crawl allowed: Yes, Indexing allowed: Yes, and User-declared canonical matching your main domain.",
          },
          {
            label: "Re-submit sitemap.xml:",
            text: "After deploying the WAF Skip rule, re-submit sitemap.xml and confirm Status: Success with discovered pages greater than 0 (ruirutitans.com flipped from 403 to Success immediately).",
          },
          {
            label: "Check VPS headroom in Grafana:",
            text: "When hosting multiple sites on one small VPS, keep an eye on Prometheus retention and scrape intervals (I tuned mine from 15d/30s to 7d/60s, dropping monitoring receive bandwidth by ~36% and disk reads by ~22%).",
          },
        ],
        callout:
          "Key lesson: If a site works in your browser but returns 403 to Google or AI crawlers behind Cloudflare, stop guessing at Nginx or Kubernetes — open Cloudflare Security → Events first.",
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "cf.client.bot:",
            text: "A built-in Cloudflare field that is only true when a request comes from a cryptographically verified search engine or legitimate bot (like Googlebot), so fake scrapers cannot spoof it.",
          },
          {
            label: "Managed rules:",
            text: "Pre-built firewall rules maintained by Cloudflare that automatically block suspicious or automated traffic — occasionally flagging legitimate crawlers.",
          },
          {
            label: "User-declared canonical:",
            text: "The main, official URL your webpage tells Google to index when duplicate addresses (like www vs non-www) exist.",
          },
          {
            label: "llms.txt:",
            text: "A plain Markdown summary file at the root of a site that helps AI assistants accurately read and cite your key pages.",
          },
          {
            label: "Test Live URL:",
            text: "A Google Search Console tool that fetches your page right now instead of showing an old cached crawl result.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Getting 403 errors in Google Search Console or seeing AI crawlers blocked behind Cloudflare? I can trace the exact WAF rule and verify access with live tests.",
        links: [
          {
            label: "Fix Cloudflare 403 & Crawler Blocks",
            href: "/contact/",
          },
        ],
      },

    ],
  },
  {
    id: "hosting-multiple-sites-on-k3s-and-cloudflare-free",
    title:
      "How I Replaced Yearly Shared-Hosting Bills With One k3s VPS and Cloudflare's Free Plan",
    platform: "Engineering Note",
    url: "/articles/hosting-multiple-sites-on-k3s-and-cloudflare-free/",
    publishedDate: "Dec 2026",
    readTime: "4 min read",
    summary:
      "Instead of paying separate yearly hosting renewals on Truehost for every project, I put all my sites on one single-node Kubernetes (k3s) VPS using isolated namespaces, Traefik Ingress, and Cloudflare's free plan with Full (Strict) TLS certificates.",
    tags: [
      "Kubernetes",
      "k3s",
      "Cloudflare",
      "TLS",
      "Traefik",
      "Cost Optimization",
    ],
    sections: [
      {
        heading: "Why I Stopped Buying Separate Hosting Plans",
        paragraphs: [
          "Paying a separate yearly Truehost renewal for every website or client project adds up quickly — even when most sites sit idle most of the day.",
          "With a single Linux VPS running lightweight Kubernetes (k3s), I pay for one server and host multiple projects side by side: my portfolio, Ruiru Titans, monitoring, and Argo CD — each in its own isolated room (namespace).",
        ],
        images: [
          {
            src: "/images/articles/k3s-multi-site-cloudflare-free-architecture.png",
            alt: "Architecture diagram showing visitors reaching Cloudflare Free Edge (DNS, DDoS protection, caching, and Edge HTTPS), connecting over Full (Strict) TLS with a 15-year Origin Cert to Traefik Ingress on a single k3s Linux VPS, which routes traffic to isolated portfolio, ruirutitans, monitoring, and argocd namespaces.",
            caption:
              "How one k3s VPS hosts multiple sites safely: (1) visitors hit Cloudflare Free; (2) Cloudflare connects to Traefik over Full (Strict) TLS using a 15-year Origin Cert; (3) muiruri.top routes to the portfolio namespace; and (4) ruirutitans.com routes to the ruirutitans namespace.",
          },
        ],
      },
      {
        heading: "How One Server Safely Hosts Multiple Sites",
        bullets: [
          {
            label: "Separate Namespaces:",
            text: "Each site lives in its own Kubernetes namespace (for example, ruirutitans, portfolio, monitoring, and argocd). Updating or restarting one site never touches another.",
          },
          {
            label: "One Front Door (Traefik Ingress):",
            text: "Traefik listens on ports 80 and 443 and reads the incoming domain name. Requests for ruirutitans.com go to the ruirutitans namespace; requests for muiruri.top go to the portfolio namespace.",
          },
          {
            label: "Least-Privilege Access:",
            text: "Dedicated ServiceAccounts and RBAC rules keep each app's secrets and permissions scoped to its own namespace.",
          },
        ],
      },
      {
        heading: "Leveraging Cloudflare's Free Plan + TLS Certificates",
        paragraphs: [
          "You don't need to pay for expensive security appliances or SSL certificates to put multiple sites safely online. Cloudflare's free tier sits in front of my k3s VPS and works hand in hand with TLS certificates stored in Kubernetes Secrets.",
        ],
        bullets: [
          {
            label: "Free DNS & Proxy Protection:",
            text: "Cloudflare hides my VPS's real IP address behind its global edge network and filters out basic bot and DDoS traffic before it ever reaches my server.",
          },
          {
            label: "End-to-End HTTPS (Full Strict TLS):",
            text: "Cloudflare handles HTTPS for visitors, and Traefik terminates TLS at the VPS using a matching TLS Secret (like ruirutitans-tls-cert). Traffic stays encrypted from the user's browser all the way to my server.",
          },
          {
            label: "Faster Page Loads & Caching:",
            text: "Static assets are cached closer to visitors at Cloudflare's edge, which keeps CPU and bandwidth usage low on my single VPS.",
          },
          {
            label: "Zero Certificate Renewals Per Site:",
            text: "With Cloudflare Origin Certificates (valid for up to 15 years) stored as Kubernetes TLS Secrets, I don't scramble to renew expiring SSL certificates every 90 days.",
          },
        ],
        callout:
          "Practical takeaway: One small k3s VPS + Kubernetes namespaces + Traefik + Cloudflare Free gives you enterprise-style isolation, free HTTPS, and predictable monthly cost instead of stacking yearly hosting bills.",
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "k3s:",
            text: "A lightweight version of Kubernetes built to run cleanly on a single Linux VPS with low memory usage.",
          },
          {
            label: "Namespace:",
            text: "A virtual folder inside Kubernetes that isolates one website's Pods, Services, and Secrets from every other site.",
          },
          {
            label: "Traefik Ingress:",
            text: "The built-in front-door router on k3s that inspects the domain and URL path and forwards each request to the right app.",
          },
          {
            label: "Cloudflare Full (Strict) TLS:",
            text: "A security mode that encrypts traffic both between the visitor and Cloudflare, and between Cloudflare and your server.",
          },
          {
            label: "TLS Certificate (Origin Cert):",
            text: "A digital ID file stored in a Kubernetes Secret that lets Traefik prove your server is genuine and decrypt HTTPS traffic from Cloudflare.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Tired of paying separate yearly shared-hosting renewals for every site? I help founders migrate multiple apps onto one isolated k3s VPS with Cloudflare Free and HTTPS.",
        links: [
          {
            label: "Migrate to a Single k3s VPS",
            href: "/contact/",
          },
        ],
      },

    ],
  },
  {
    id: "ruirutitans-kubernetes-revision-guide",
    title: "Kubernetes Revision Guide: Ruiru Titans on k3s (With PDF)",
    platform: "Engineering Note",
    url: "/articles/ruirutitans-kubernetes-revision-guide/",
    publishedDate: "Dec 2026",
    readTime: "5 min read",
    summary:
      "A plain-language revision guide covering every Kubernetes component used in Ruiru Titans — Namespace, Traefik Ingress, TLS termination, Services, Pods, ConfigMaps, Secrets, PVCs, probes, control plane, containerd, RBAC, and ServiceAccounts — with a downloadable 4-page vector PDF.",
    tags: ["Kubernetes", "k3s", "DevOps", "RBAC", "Traefik", "Security"],
    sections: [
      {
        heading: "Download the 4-Page PDF Guide",
        paragraphs: [
          "This guide breaks down Kubernetes using the real manifests running Ruiru Titans on a single-VPS k3s cluster. You can download the full 4-page vector PDF at /docs/ruirutitans-kubernetes-revision.pdf.",
        ],
        callout:
          "Download PDF: /docs/ruirutitans-kubernetes-revision.pdf — includes the architecture diagram, live request sequence, Pod startup lifecycle, component table, control plane, containerd, RBAC, ServiceAccounts, glossary, and 5 practice quiz questions.",
      },
      {
        heading: "What's Inside",
        bullets: [
          {
            label: "Page 1 — Big-Picture Architecture:",
            text: "How Users, Traefik Ingress, TLS Secrets, Services, Pods, ConfigMaps, Secrets, PVCs, MySQL, and Prometheus connect inside the ruirutitans namespace.",
          },
          {
            label: "Page 2 — Data Flow & Pod Startup Lifecycle:",
            text: "Step-by-step live HTTPS request flow, the 5-step Django/Gunicorn startup pipeline, automated health probes, and resource/security guardrails.",
          },
          {
            label: "Page 3 — Reference, Glossary & Self-Test:",
            text: "A quick-reference component table, plain-language glossary, and 5 practice Grill-Me questions.",
          },
          {
            label: "Page 4 — Control Plane, containerd, RBAC & ServiceAccounts:",
            text: "How kube-apiserver, etcd/SQLite, kube-scheduler, kube-controller-manager, kubelet, containerd, kube-proxy, RBAC, and ServiceAccounts work together.",
          },
        ],
      },
      {
        heading: "The Building Analogy: Control Plane & Worker Node",
        paragraphs: [
          "Think of Kubernetes (k3s on my VPS) like an organized apartment building where every website gets its own locked room (namespace). Inside the building's management office — the Control Plane — each component has one clear job:",
        ],
        bullets: [
          {
            label: "kube-apiserver (The Reception Desk):",
            text: "The single front door for every request (kubectl, CI/CD, and internal components). Nothing gets changed without checking in here first.",
          },
          {
            label: "etcd / SQLite (The Building Ledger):",
            text: "The master filing cabinet that remembers every Deployment, Service, ConfigMap, and Secret. (Single-node k3s uses lightweight SQLite by default.)",
          },
          {
            label: "kube-scheduler (The Leasing Manager):",
            text: "Watches for new Pods waiting to move in and picks which Node has enough CPU and RAM to host them.",
          },
          {
            label: "kube-controller-manager (The Maintenance Supervisor):",
            text: "Constantly compares the blueprint (desired state) to reality. If a Pod crashes, it orders a replacement immediately.",
          },
          {
            label: "kubelet (The Floor Caretaker):",
            text: "Lives on each Node, takes orders from the Reception Desk, and runs your startup, readiness, and liveness health probes.",
          },
          {
            label: "containerd (The Moving Crew):",
            text: "Downloads container images from GHCR and actually starts and stops Linux containers on the Node (no Docker daemon needed).",
          },
          {
            label: "kube-proxy (The Building Switchboard):",
            text: "Keeps internal routing rules updated so Services (like ruirutitans-backend-svc) always connect to healthy Pods.",
          },
          {
            label: "ServiceAccount & RBAC (Keycards & Access Rules):",
            text: "Each Pod wears its own keycard (ServiceAccount), and RBAC lists exactly which doors that keycard is allowed to open.",
          },
        ],
      },
      {
        heading: "Workload Isolation & Multi-Tenancy",
        paragraphs: [
          "Kubernetes lets one cluster safely run different worlds side by side — like separate locked floors in the same apartment building. Common workloads I isolate with namespaces include production workloads, development and staging environments, different business applications (like ruirutitans and portfolio), and different teams or departments.",
        ],
        bullets: [
          {
            label: "Resource Quotas:",
            text: "Put a hard CPU, RAM, and Pod cap on each namespace so one noisy app (or staging test) can never starve production.",
          },
          {
            label: "Network Policies:",
            text: "Firewall rules inside the cluster controlling which Pods are allowed to talk to which other Pods or Services.",
          },
          {
            label: "Role-Based Access Control (RBAC):",
            text: "Decides which users or ServiceAccounts can view, create, or delete resources inside each namespace.",
          },
          {
            label: "Pod Security Admission (PSA):",
            text: "Automatically blocks unsafe Pod settings (like running as root or requesting host privileges) before the Pod can start.",
          },
        ],
      },
      {
        heading: "Disaster Recovery & Infrastructure Reproducibility",
        paragraphs: [
          "Because every Deployment, Service, Ingress, RBAC rule, and Argo CD Application is saved as YAML in Git (declarative infrastructure), a dead VPS is no longer a panic.",
          "With GitOps, I can spin up a brand-new server, install k3s, point Argo CD at Git, restore my PVC database/media backups and Secrets, and rebuild the entire platform consistently in minutes instead of manually clicking through dashboards.",
        ],
      },
      {
        heading: "Progressive Delivery (Safer Releases)",
        paragraphs: [
          "Instead of replacing every user's experience in one risky jump, progressive delivery lets me roll out changes gradually and revert automatically if errors spike:",
        ],
        bullets: [
          {
            label: "Canary Deployments:",
            text: "Send a small slice of live traffic (for example, 5%–10%) to the new version first while monitoring errors before rolling out to everyone.",
          },
          {
            label: "Blue-Green Deployments:",
            text: "Run the new version (Green) alongside the current live version (Blue), test it thoroughly, then switch traffic over in one instant flip.",
          },
          {
            label: "Traffic Splitting:",
            text: "Gradually shift percentages of requests between versions using an Ingress controller or service mesh.",
          },
          {
            label: "Automated Rollback:",
            text: "Watch live metrics (error rate, latency, failed probes) and automatically roll traffic back to the last healthy version if thresholds break.",
          },
        ],
      },
      {
        heading: "Advanced Production Capabilities (At a Glance)",
        bullets: [
          {
            label: "Admission Controllers:",
            text: "Enforce security and compliance policies right at the Reception Desk (kube-apiserver) before workloads enter the cluster.",
          },
          {
            label: "Service Mesh:",
            text: "Handles advanced service-to-service communication, mutual TLS encryption, traffic control, and deep observability.",
          },
          {
            label: "Secrets Management Integration:",
            text: "Connects workloads directly to external vaults (AWS Secrets Manager, Vault, Infisical) via ESO or the Secrets Store CSI Driver.",
          },
          {
            label: "Vertical Pod Autoscaler (VPA):",
            text: "Watches real usage and recommends or automatically adjusts container CPU and RAM requests/limits.",
          },
          {
            label: "Pod Disruption Budgets (PDB):",
            text: "Guarantees a minimum number of healthy Pods stay online during voluntary events like Node upgrades or drains.",
          },
          {
            label: "Runtime Security:",
            text: "Monitors running containers for suspicious behavior (unexpected shells, strange outbound connections, or file tampering).",
          },
          {
            label: "OpenTelemetry Integration:",
            text: "Standardizes distributed tracing, metrics, and logs across apps so slow requests are easy to trace end to end.",
          },
          {
            label: "Multi-Cluster Management:",
            text: "Manages workloads, policies, and deployments across multiple Kubernetes clusters from one central control plane.",
          },
        ],
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "TLS Termination:",
            text: "Unlocking encrypted HTTPS traffic at the Ingress (Traefik) using a TLS certificate before forwarding plain HTTP to internal Services.",
          },
          {
            label: "RBAC (Role-Based Access Control):",
            text: "Kubernetes' permission system that decides which users or Pods can read, create, or delete specific resources.",
          },
          {
            label: "ServiceAccount:",
            text: "A non-human identity assigned to a Pod so it can authenticate to the Kubernetes API or an external secret vault.",
          },
          {
            label: "containerd:",
            text: "The lightweight container runtime used by k3s to pull images and run Linux containers without Docker.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Want help containerizing your app, setting up isolated namespaces, or deploying reliably on k3s with Argo CD? I am happy to help you design or ship it.",
        links: [
          {
            label: "Plan Your k3s Deployment",
            href: "/contact/",
          },
        ],
      },

    ],
  },
  {
    id: "adding-safe-ai-and-mcp-to-existing-business-apps",
    title:
      "How to Add AI & MCP to an Existing Business App Without Letting It Hallucinate Your Money",
    platform: "Engineering Note",
    url: "/articles/adding-safe-ai-and-mcp-to-existing-business-apps/",
    publishedDate: "Dec 2026",
    readTime: "4 min read",
    summary:
      "A practical guide to bolting a safe AI assistant and Model Context Protocol (MCP) server onto a live business database — based on RentFlow (telmacsolutions.co.ke) — so staff get instant answers without ever risking wrong financial figures or leaked data.",
    tags: [
      "MCP",
      "Agentic AI",
      "Django",
      "PostgreSQL",
      "Web Security",
      "Multi-Tenant SaaS",
    ],
    sections: [
      {
        heading: "The Mistake Most Teams Make With Business AI",
        paragraphs: [
          "Adding a chat box to a business app looks easy: connect a language model (LLM) straight to your database and let staff ask questions. In real operations — like property management or retail accounting — that shortcut breaks fast.",
          "An unguarded AI can invent a rent balance that looks convincing, forget to filter by the right company, or run a slow query that hurts live users. On RentFlow (telmacsolutions.co.ke), I needed an assistant that staff could actually trust with real financial records.",
        ],
        images: [
          {
            src: "/images/articles/governed-mcp-ai-existing-app-architecture.png",
            alt: "Architecture diagram showing business staff and Claude Desktop calling an in-process Django MCP tool layer that re-verifies roles and tenant scope, checks financial numbers deterministically, queries scoped PostgreSQL data, and records an AIExecutionLog.",
            caption:
              "How RentFlow keeps AI safe: (1) staff or Claude Desktop send a question; (2) the MCP gateway re-checks the user's live role and company before every tool call; (3) the AI can only call approved tools (no raw SQL) and every number is double-checked by code; (4) queries only touch that company's PostgreSQL rows; and (5) every call is saved in an audit log.",
          },
        ],
      },
      {
        heading: "Four Safety Rules for Adding AI to an Existing App",
        bullets: [
          {
            label: "1. Never give an AI raw SQL access:",
            text: "Instead of letting the model write its own database queries, expose a small set of named tools through an MCP server — for example, get_arrears_summary or list_recent_payments. Your own code decides exactly what data is allowed to leave the database.",
          },
          {
            label: "2. Re-check permissions on every single call:",
            text: "Never trust a user role or company ID sent by the browser or guessed by the AI. Before a tool runs, look up the user's active role and tenant directly in the live database.",
          },
          {
            label: "3. Check every money figure with real code:",
            text: "Language models are great at plain English and terrible at guaranteed arithmetic. Always compute totals, arrears, and balances in Python/SQL first, then verify the AI's final reply against that live snapshot before showing it to the user.",
          },
          {
            label: "4. Log every AI request (without sensitive data):",
            text: "Save who asked what, which tool ran, how long it took, and whether a number check passed in an immutable AIExecutionLog table so you can audit mistakes and track costs.",
          },
        ],
      },
      {
        heading: "One Tool Layer, Two Ways to Use It",
        paragraphs: [
          "On RentFlow, building the MCP server right inside the existing Django app meant zero duplicate business logic. The exact same governed tools power both the built-in React web assistant for staff and a lightweight stdio bridge for Claude Desktop.",
        ],
        callout:
          "Practical takeaway: You don't need to rebuild your business app from scratch to add AI. Put a thin, permission-checked MCP tool layer in front of the code you already trust.",
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "MCP (Model Context Protocol):",
            text: "A standard way to connect AI assistants to specific, approved tools inside your app instead of giving them open access to your database.",
          },
          {
            label: "Hallucination:",
            text: "When an AI confidently invents a wrong fact or number that sounds realistic.",
          },
          {
            label: "Deterministic check:",
            text: "Using regular code and math (which always give the exact same right answer) to verify an AI's numbers before displaying them.",
          },
          {
            label: "stdio bridge:",
            text: "A small connector that lets desktop AI apps like Claude Desktop talk securely to your app's MCP tools.",
          },
          {
            label: "AIExecutionLog:",
            text: "A read-only history table recording every AI tool call, timing, and outcome for safety and cost tracking.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Already have a working Django, React, or PostgreSQL app and want safe AI answers on top of it? I bolt on governed MCP tool layers without rebuilding your system.",
        links: [
          {
            label: "Add AI to Your Existing App",
            href: "/contact/",
          },
        ],
      },

    ],
  },
  {
    id: "building-secure-multi-tenant-business-apps",
    title:
      "One Database, Zero Data Leaks: How to Build Secure Multi-Tenant Business Apps",
    platform: "Engineering Note",
    url: "/articles/building-secure-multi-tenant-business-apps/",
    publishedDate: "Dec 2026",
    readTime: "4 min read",
    summary:
      "Lessons from running real multi-business platforms (RentFlow and CleaHub) on shared infrastructure — covering server-side tenant isolation, safe payment webhooks, role checks, and immutable accounting records.",
    tags: [
      "Multi-Tenant SaaS",
      "Django",
      "PostgreSQL",
      "Web Security",
      "Payments",
      "Architecture",
    ],
    sections: [
      {
        heading: "Why Multi-Tenant Security Matters in Real Life",
        paragraphs: [
          "A multi-tenant business app lets multiple companies share the same running software and database — like different apartments inside one secure building. Sharing keeps hosting costs low, but one tiny mistake in a query can accidentally show Company A's customers or bank payments to Company B.",
          "Across both RentFlow (property management on telmacsolutions.co.ke) and CleaHub (repairs, retail POS, and boda boda dispatch on cleahub.co.ke), the entire architecture is built around one rule: never trust anything coming from the browser to decide which business's data to show.",
        ],
        images: [
          {
            src: "/images/articles/secure-multi-tenant-saas-architecture.png",
            alt: "Architecture diagram showing Business A and Business B entering a shared Django server through JWT/OAuth role checks and idempotent M-Pesa/bank webhooks, strictly scoped to isolated tenant rows in PostgreSQL.",
            caption:
              "How tenant isolation works: (1) requests from different businesses enter the same app; (2) login and role checks resolve the user's real business ID on the server; (3) payment webhooks verify uniqueness so duplicates are ignored; and (4–5) every database query and SMS receipt is strictly scoped to that single business.",
          },
        ],
      },
      {
        heading: "Five Habits That Prevent Data Leaks and Duplicate Payments",
        bullets: [
          {
            label: "1. Resolve the business ID on the server every time:",
            text: "Never accept tenant_id from a form, URL parameter, or AI prompt. Always read the logged-in user's membership straight from the server database and filter every Django ORM query by that tenant automatically.",
          },
          {
            label: "2. Treat every payment alert as a possible duplicate:",
            text: "Mobile money and bank webhooks (like M-Pesa C2B and KCB Till) can arrive twice when networks retry. Save a unique provider transaction reference so the second copy is safely ignored instead of crediting a customer twice.",
          },
          {
            label: "3. Use double-entry records for money:",
            text: "Never overwrite a customer's balance in place without history. Immutable debit/credit entries let you prove exactly where every shilling came from and fix mistakes cleanly with adjustment entries.",
          },
          {
            label: "4. Enforce clear role boundaries:",
            text: "A shop attendant, property caretaker, tenant, and business owner should never share the same permissions. Check roles on every API endpoint, not just by hiding buttons in the UI.",
          },
          {
            label: "5. Prove isolation with automated tests:",
            text: "Write tests that deliberately try to read, edit, or delete Business A's data while logged in as Business B — and fail the build if even one request succeeds.",
          },
        ],
      },
      {
        heading: "The Real-World Payoff",
        paragraphs: [
          "On RentFlow, pairing strict multi-tenant scoping with automated M-Pesa/bank reconciliation, cron-scheduled SMS reminders, and verifiable PDF receipts lifted on-time rent collection by over 35% and cut manual admin work by more than 70% — all while keeping every landlord's books strictly separated.",
        ],
        callout:
          "Bottom line: Good multi-tenant engineering feels invisible to customers. Each business gets a fast, reliable private workspace, and your team gets the simplicity of running one clean platform.",
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "Multi-tenant app:",
            text: "A single web platform that serves many separate businesses at once while keeping each business's data completely private.",
          },
          {
            label: "Tenant isolation:",
            text: "Server-side rules guaranteeing one business can never read, edit, or accidentally affect another business's records.",
          },
          {
            label: "Idempotent webhook:",
            text: "A payment notification handler that produces the exact same safe result even if the bank or M-Pesa sends the same alert twice.",
          },
          {
            label: "Double-entry accounting:",
            text: "A bookkeeping method where every payment records both where money came from and where it went, leaving a permanent audit trail.",
          },
          {
            label: "ORM (Object-Relational Mapper):",
            text: "A tool inside frameworks like Django that lets your code talk to the database safely without writing fragile raw SQL by hand.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Launching a SaaS product that serves multiple businesses from one database? I design strict multi-tenant Django and React systems with server-side isolation and RBAC.",
        links: [
          {
            label: "Architect Your Multi-Tenant SaaS",
            href: "/contact/",
          },
        ],
      },

    ],
  },
  {
    id: "how-websites-rank-high-on-google",
    title:
      "What Actually Helps Websites and Posts Rank High on Google (Beyond Basic SEO)",
    platform: "Engineering Note",
    url: "/articles/how-websites-rank-high-on-google/",
    publishedDate: "Dec 2026",
    readTime: "4 min read",
    summary:
      "Once your website is fast and technically clean, what actually pushes pages onto Page 1 of Google? Seven practical factors written in plain English — from real-world experience and backlinks to internal link clusters, freshness, and Search Console habits.",
    tags: [
      "Technical SEO",
      "Google Ranking",
      "Backlinks",
      "Content Strategy",
      "Agentic AI",
      "Search Console",
    ],
    sections: [
      {
        heading: "Why Technical Fixes Are Only the Starting Line",
        paragraphs: [
          "Making your website fast, secure, and mobile-friendly gets you into the race — it tells Google your site is healthy and easy to read. From there, what pushes a post onto Page 1 comes down to three simple things: helpful real-world content, trust signals from other sites, and good reader experience.",
        ],
        images: [
          {
            src: "/images/articles/google-ranking-factors-architecture.png",
            alt: "Diagram showing how off-page backlinks and community shares feed into first-hand website content, internal link clusters, fast titles, and fresh updates, which then rank in Google Search, Bing, and AI Overviews.",
            caption:
              "How Google ranking signals connect: (1) links and shares from trusted sites point visitors to your domain; (2) clear, experience-based articles connect into topic clusters; (3) fast pages and fresh dates keep readers engaged; (4–5) Google Search Console and Bing feed both classic search results and AI answers.",
          },
        ],
      },
      {
        heading: "1. Real, First-Hand Experience",
        paragraphs: [
          "Google rewards articles written by someone who actually solved the problem — not generic summaries rewritten from other blogs.",
        ],
        bullets: [
          {
            label: "Show your real work:",
            text: "Include real error messages, before-and-after numbers, architecture diagrams, and practical fixes you tested yourself.",
          },
          {
            label: "Make ownership clear:",
            text: "Add your real name as the author, accurate publish and update dates, and links to live projects or public code that prove your experience.",
          },
        ],
      },
      {
        heading: "2. Quality Backlinks (Votes of Trust)",
        paragraphs: [
          "Think of a backlink like a personal recommendation from another website. A handful of genuine links from relevant places beats hundreds of spam links.",
        ],
        bullets: [
          {
            label: "Connect your own live surfaces:",
            text: "Link back to your main website from your GitHub profile README, LinkedIn Featured section, and the footer of live client or personal apps you built.",
          },
          {
            label: "Cross-publish smartly:",
            text: "Share short summaries on Dev.to, Hashnode, Medium, or LinkedIn with a clear link back to the original article on your own domain.",
          },
          {
            label: "Share helpful answers in niche communities:",
            text: "Posting real incident write-ups in relevant Reddit, Hacker News, or Stack Overflow threads naturally earns real readers and links.",
          },
        ],
      },
      {
        heading: "3. Match the Exact Words People Search",
        bullets: [
          {
            label: "Use natural search phrases:",
            text: "Put the exact phrase someone would type into Google inside your page title, URL, and opening paragraph — for example, 'Alpine ndots:5 k3s DNS fix' instead of a vague clever headline.",
          },
          {
            label: "Answer first, explain second:",
            text: "Start with a short, direct answer to the question before diving into the full walkthrough. That format wins both Google Featured Snippets and AI answer boxes.",
          },
        ],
      },
      {
        heading: "4. Internal Links and Topic Clusters",
        paragraphs: [
          "Google trusts a website that covers a topic deeply more than a site with random unrelated posts.",
        ],
        bullets: [
          {
            label: "Link related articles together:",
            text: "Group 5–10 focused posts around each of your core areas (like Kubernetes, web security, or SaaS architecture) and cross-link them so both readers and crawlers keep exploring.",
          },
          {
            label: "Point to your core pages:",
            text: "Include natural links from articles to your main case studies, services, or contact pages.",
          },
        ],
      },
      {
        heading: "5. Keep Best Posts Fresh",
        paragraphs: [
          "Older articles lose rankings when frameworks, tools, or screenshots go out of date. Updating a strong post once or twice a year — and updating its real 'last modified' date in your sitemap — often lifts rankings faster than writing a brand-new post from scratch.",
        ],
      },
      {
        heading: "6. Earn More Clicks (and Keep Readers Reading)",
        bullets: [
          {
            label: "Clear titles and real numbers:",
            text: "Aim for concise titles (50–60 characters) and short descriptions (140–155 characters) mentioning concrete outcomes like '-96% image size' or '30-second recovery'.",
          },
          {
            label: "Make posts easy to scan:",
            text: "Short paragraphs, clean headings, simple diagrams, copy-ready snippets, and a 'Related Articles' block keep visitors reading instead of hitting the Back button.",
          },
        ],
      },
      {
        heading: "7. Submit Once, Then Review Monthly",
        bullets: [
          {
            label: "Google Search Console:",
            text: "Verify your domain, submit your sitemap.xml, and click 'Request Indexing' right after publishing a new article.",
          },
          {
            label: "Bing Webmaster Tools:",
            text: "Use the one-click import from Google Search Console. Bing's index helps power ChatGPT Search, Microsoft Copilot, and DuckDuckGo.",
          },
          {
            label: "Spot quick wins (positions 6–20):",
            text: "Once a month, check which search terms already sit on Page 2 or the bottom of Page 1. Adding one clear paragraph or FAQ answering that exact query often nudges it into the top 5.",
          },
        ],
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "Backlink:",
            text: "A clickable link from another website pointing to yours, which Google treats as a vote of trust.",
          },
          {
            label: "E-E-A-T:",
            text: "Google's quality guideline standing for Experience, Expertise, Authoritativeness, and Trustworthiness.",
          },
          {
            label: "Search intent:",
            text: "The real goal behind what someone types into Google (for example, fixing a bug vs. comparing tools).",
          },
          {
            label: "Topic cluster:",
            text: "A group of closely related articles that link to each other and build authority around one main subject.",
          },
          {
            label: "Featured Snippet:",
            text: "The short highlighted answer box Google sometimes shows right at the top of search results.",
          },
          {
            label: "Click-Through Rate (CTR):",
            text: "The percentage of people who see your site in search results and actually click on it.",
          },
          {
            label: "Google Search Console:",
            text: "Google's free dashboard showing which searches bring visitors to your site and whether pages are properly indexed.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Want practical, engineer-led SEO without fluff? I audit crawlability, page speed, structured data, and internal linking so your best pages can rank cleanly.",
        links: [
          {
            label: "Request an SEO Review",
            href: "/contact/",
          },
        ],
      },

    ],
  },
  {
    id: "google-oauth-nextjs-k3s-production-lessons",
    title:
      "Adding Free Google Sign-In to Next.js & Kubernetes (k3s): Real Production Bugs and Fixes",
    platform: "Engineering Note",
    url: "/articles/google-oauth-nextjs-k3s-production-lessons/",
    publishedDate: "Dec 2026",
    readTime: "4 min read",
    summary:
      "How I added free Google Sign-In to my portfolio admin panel on Next.js, PostgreSQL, and k3s — written in plain English, including the four real bugs I hit after going live and the Cloudflare setting that broke strict browser security.",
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
        heading: "Why Use Google Sign-In (and Why It Costs $0)",
        paragraphs: [
          "Remembering a separate admin password for every website is annoying and risky. With Google Sign-In, you let Google confirm who is logging in — your website never sees or stores their Google password.",
          "For basic sign-in (reading a user's name and email), Google, Microsoft, and GitHub are all completely free. Instead of paying for a login service or installing heavy extra packages, I built Google Sign-In directly into my portfolio (muiruri.top) using simple web requests, Node's built-in security tools, and the login cookie my site already used.",
        ],
      },
      {
        heading: "How to Keep a Private Admin Panel Safe",
        paragraphs: [
          "Adding a Google button is easy; making sure random strangers cannot log into your admin panel is the important part. I put four simple safety checks in place:",
        ],
        images: [
          {
            src: "/images/articles/google-oauth-nextjs-k3s-architecture.png",
            alt: "Architecture diagram of Google OAuth 2.0 sign-in flow across Admin Browser, Google OIDC, Cloudflare Edge, Traefik Ingress, Next.js 15 app, and PostgreSQL allowlist tables on k3s.",
            caption:
              "How the login flows: (1) the admin opens muiruri.top through Cloudflare (with Email Obfuscation off); (2) Traefik routes the request over HTTPS to Next.js; (3) the browser signs in directly with Google using one-time safety codes; (4) Next.js verifies the email against the PostgreSQL allowlist; and (5) saves the linked Google ID and audit entry.",
          },
        ],
        bullets: [
          {
            label: "One-time safety codes for every login:",
            text: "Before sending someone to Google, my server creates two temporary random codes and hides them in short-lived browser cookies (valid for 10 minutes). When Google sends the user back, my server checks those codes match so nobody can fake a login.",
          },
          {
            label: "Only accept verified emails:",
            text: "My server rejects any sign-in where Google does not confirm the email address is verified.",
          },
          {
            label: "Match returning users by Google's permanent ID:",
            text: "People can change their email address, but Google's internal user ID never changes. Saving that permanent ID in a small database table keeps logins reliable.",
          },
          {
            label: "Strict allowlist (no automatic sign-ups):",
            text: "Strangers cannot create admin accounts. A Google account can only log in if its verified email already matches an active admin in my database. Every login attempt — allowed or blocked — is saved in the audit log.",
          },
        ],
      },
      {
        heading: "Four Real Bugs I Hit After Going Live",
        paragraphs: [
          "Everything worked smoothly on my laptop. The moment I pushed to my live Kubernetes server behind Cloudflare, four practical problems appeared:",
        ],
        bullets: [
          {
            label: "1. Sending users to https://0.0.0.0:3000/admin/:",
            text: "Inside a Docker container, Next.js listens on an internal address (0.0.0.0:3000) that a visitor's browser can never open. Building redirects from the raw request URL broke after login. The fix was a tiny helper function that always uses http://localhost:3000 locally and https://muiruri.top in production.",
          },
          {
            label: "2. Mixing server code into browser components:",
            text: "Putting login error messages inside the same file that imports Node's crypto tool risks pulling server-only code into the browser. Keeping plain text messages in the UI component keeps the browser bundle clean.",
          },
          {
            label: "3. Updating the database safely on a small server:",
            text: "Running heavy Node or Prisma commands on a small live server can use up all its memory and knock other websites offline. Running a tiny SQL command directly with psql created the new OAuthAccount table in under two seconds.",
          },
          {
            label: "4. Colliding deploys and flaky font downloads:",
            text: "Two pushes finished close together and tried to edit k8s/deployment.yaml at the same time. Adding a concurrency queue in GitHub Actions made deploys wait their turn. Around the same time, Google Fonts started failing during builds, so I saved the font files directly inside the repo using next/font/local.",
          },
        ],
      },
      {
        heading: "Important Note: Cloudflare Email Obfuscation and Strict Security",
        paragraphs: [
          "After signing in, the login page had zero errors — yet the logged-in /admin/ dashboard showed two confusing console errors: a blocked Cloudflare script called email-decode.min.js and a React Trusted Types error saying 'Blocked unsafe HTML'.",
        ],
        callout:
          "NB — Check this Cloudflare setting whenever plain emails appear on a page with strict security headers: Cloudflare's Email Address Obfuscation quietly edits email addresses on the page and injects its own helper script (email-decode.min.js). That triggers your Content Security Policy to block it and causes a mismatch when React wakes up the page. Fix: in Cloudflare Dashboard, open your domain → Scrape Shield (or Security → Settings), turn Email Address Obfuscation Off, and hard-refresh.",
      },
      {
        heading: "Quick Setup Checklist",
        bullets: [
          {
            label: "Register your return addresses:",
            text: "Add both https://<domain>/api/auth/oauth/google/callback and http://localhost:3000/api/auth/oauth/google/callback inside Google Cloud Console.",
          },
          {
            label: "Store secrets safely:",
            text: "Save GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET inside Kubernetes Secrets — never in Git or chat — then restart the app pod.",
          },
          {
            label: "Test both paths:",
            text: "Confirm your approved admin email logs in cleanly, a different Google account gets blocked, and the browser console shows zero errors.",
          },
        ],
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "OAuth 2.0 / OpenID Connect:",
            text: "Standard, safe ways to let Google or Microsoft confirm a user's identity without your website ever seeing their password.",
          },
          {
            label: "PKCE & State:",
            text: "Two temporary random codes created at the start of each login to stop anyone from faking or hijacking the return trip from Google.",
          },
          {
            label: "Allowlist:",
            text: "A pre-approved list of users in your database who are permitted to access a private area like an admin panel.",
          },
          {
            label: "Content Security Policy (CSP):",
            text: "A browser safety header that lists exactly which scripts are allowed to run on your website.",
          },
          {
            label: "Trusted Types:",
            text: "A browser rule that checks HTML strings before placing them on the page, helping block script-injection attacks.",
          },
          {
            label: "Hydration mismatch:",
            text: "What happens when the HTML your browser received (for example, after Cloudflare edited an email) doesn't match what React expects to draw.",
          },
          {
            label: "SQL / psql:",
            text: "The simple command language and lightweight tool used to read or update tables directly inside a PostgreSQL database.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Stuck with Google OAuth redirects, strict CSP headers, or Next.js container bugs behind Cloudflare? I can help debug and harden your login flow end to end.",
        links: [
          {
            label: "Fix Your OAuth & Next.js Auth",
            href: "/contact/",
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
      "How one expired login token accidentally took down the backend of ruirutitans.com with a 503 error — and the simple two-part fix that stops it from ever happening again.",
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
        heading: "What Happened: A Sudden 503 Alert",
        paragraphs: [
          "During a routine update on my server, my monitoring dashboard (Grafana) sent a warning email: ruirutitans.com was returning HTTP 503 — meaning the site was temporarily unavailable.",
          "Checking each part of the site showed something interesting: the main homepage still loaded fine, while pages that needed the backend server (like login and the API) were down.",
        ],
      },
      {
        heading: "Why It Happened: Two Small Settings Working Together",
        paragraphs: [
          "When I checked the running app inside Kubernetes, two small settings had combined into an outage:",
        ],
        images: [
          {
            src: "/images/articles/k3s-ghcr-503-incident-architecture.png",
            alt: "Incident flow diagram comparing the expired ghcr-secret plus Recreate HTTP 503 outage against the permanent anonymous public GHCR pull and zero-downtime RollingUpdate fix.",
            caption:
              "Before vs. after: removing an unnecessary expired token and keeping the old server running until the new one is healthy prevents both pull failures and downtime.",
          },
        ],
        bullets: [
          {
            label: "1. An expired token on a public app package:",
            text: "Even though the app's container images on GitHub (GHCR) were public — anyone could download them without logging in — the Kubernetes setup was still sending an old, expired access token. GitHub saw the bad token and refused the download with a 403 Forbidden error.",
          },
          {
            label: "2. Killing the old backend before the new one was ready:",
            text: "The frontend stayed online because it waited for the new version to start before removing the old one. The backend was set to 'Recreate', which stopped the healthy old server first and then got stuck with zero running servers when the download failed.",
          },
        ],
        callout:
          "Key lesson: If your container image is public, do not attach a login token to download it. Otherwise, an expired token can silently break your next update.",
      },
      {
        heading: "Quick Checks Before Making Changes",
        paragraphs: [
          "Before touching the live setup, I ran two fast safety checks:",
        ],
        bullets: [
          {
            label: "Tested downloading without a token:",
            text: "Confirmed both the backend and frontend images downloaded cleanly from GitHub with no password or token.",
          },
          {
            label: "Confirmed the database supports two running copies briefly:",
            text: "Verified the site uses MySQL (not SQLite). That means having both the old and new backend running side by side for a few seconds during an update will not corrupt any data.",
          },
        ],
      },
      {
        heading: "The Permanent Fix",
        paragraphs: [
          "I fixed both issues in one small update:",
        ],
        bullets: [
          {
            label: "Removed the expired token:",
            text: "Deleted the old imagePullSecrets line from the backend, frontend, backup job, and deploy workflow so public downloads never depend on an expiring token.",
          },
          {
            label: "Switched the backend to zero-downtime updates:",
            text: "Changed the update style from Recreate to RollingUpdate (maxUnavailable: 0, maxSurge: 1). Now the old backend keeps serving visitors until the new one passes its health checks.",
          },
          {
            label: "Verified backups:",
            text: "Cleared out the stuck backup job and ran a fresh test backup to confirm it finished cleanly.",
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
        heading: "The Result",
        bullets: [
          {
            label: "All 7 uptime checks turned green:",
            text: "Every website path and internal health check returned HTTP 200 right away.",
          },
          {
            label: "Backups confirmed working:",
            text: "The manual backup verification job finished with zero errors.",
          },
          {
            label: "New permanent rule:",
            text: "Only use Recreate if a database strictly forbids two running copies at once (like SQLite), and never attach login tokens to public container images.",
          },
        ],
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "HTTP 503:",
            text: "A server message meaning the website is temporarily unavailable, usually because the backend program is stopped or restarting.",
          },
          {
            label: "GHCR (GitHub Container Registry):",
            text: "GitHub's storage area where packaged versions of your app (container images) live before being downloaded to your server.",
          },
          {
            label: "imagePullSecret / PAT:",
            text: "A saved password or Personal Access Token that lets Kubernetes download private images; it isn't needed for public ones and breaks if it expires.",
          },
          {
            label: "RollingUpdate vs. Recreate:",
            text: "RollingUpdate starts the new version before stopping the old one (zero downtime); Recreate stops the old version first, leaving a brief gap.",
          },
          {
            label: "Pod:",
            text: "The smallest running unit in Kubernetes — usually a single copy of your app.",
          },
          {
            label: "Grafana Blackbox Exporter:",
            text: "A monitoring helper that visits your websites on a schedule and alerts you if one stops responding.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Dealing with 503 errors, ImagePullBackOff, or flaky GitOps rollouts on k3s? I can troubleshoot your registry pulls, probes, and Argo CD auto-sync pipeline.",
        links: [
          {
            label: "Troubleshoot Your k3s Rollouts",
            href: "/contact/",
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
      "Why good Google rankings require more than titles and keywords — and the practical speed, structure, security, and AI-readiness fixes I applied across six live websites.",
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
        heading: "Why SEO Is Really About How Your Site Is Built",
        paragraphs: [
          "Many teams treat search ranking (SEO) as a quick writing task: add a page title, write a short description, and hope Google puts the site at the top. When I audited six of my live websites, I found the biggest ranking problems were actually hidden engineering bugs.",
          "Some pages accidentally told Google they were duplicates of the homepage. Missing text files returned full HTML web pages instead of simple instructions. Huge, unresized photos slowed phones down past 6 seconds. Fixing these behind-the-scenes basics made a much bigger difference than tweaking keywords.",
        ],
        images: [
          {
            src: "/images/articles/technical-seo-speed-agentic-architecture.png",
            alt: "Architecture diagram showing visitors, search crawlers, and AI agents flowing through 1-year edge caching and CSP security headers to optimized web pages, responsive WebP images, /llms.txt, and ARD manifests.",
            caption:
              "How everything connects: (1) visitors, search crawlers, and AI agents enter through one fast layer; (2) caching and security headers protect and speed up every request; (3) pages expose structured data alongside /llms.txt and ARD manifests; and (4) right-sized WebP images and clean robots.txt/sitemap files keep crawling and loading fast.",
          },
        ],
      },
      {
        heading: "1. Clean Addresses and Clear Instructions for Search Engines",
        bullets: [
          {
            label: "Fix duplicate homepage tags:",
            text: "I moved the main canonical tag off the shared layout so every inner page tells Google its own true address instead of accidentally pointing back to the homepage.",
          },
          {
            label: "Keep one consistent web address style:",
            text: "Every link, sitemap entry, and redirect uses the same trailing-slash format and redirects www to the main domain so ranking strength is never split in two.",
          },
          {
            label: "Hide private pages and share real update dates:",
            text: "Admin panels and internal APIs are blocked from search indexing, and sitemaps use real 'last updated' dates so crawlers know what actually changed.",
          },
        ],
        callout:
          "Practical benefit: Search engines index the right pages on the first visit instead of wasting time on duplicates or private dashboards.",
      },
      {
        heading: "2. Much Faster Loading on Phones",
        bullets: [
          {
            label: "Smaller, right-sized images:",
            text: "Converted heavy JPEGs to modern WebP format and generated small thumbnails for logos and cards, cutting image sizes by 81% to 99%. Adding exact width and height numbers stopped the page from jumping around while loading.",
          },
          {
            label: "Show the main content right away:",
            text: "Removed unnecessary decorative background images behind hero banners, loaded essential CSS inline, and told browsers to fetch the most important image first.",
          },
          {
            label: "One-year browser caching and lighter code:",
            text: "Configured repeat-visit caching for a full year on unchanged files and split large JavaScript bundles so phones download far less code up front.",
          },
        ],
        callout:
          "Real numbers: A single photo dropped from 185.5 KiB to 6.8 KiB (-96.3%), a header logo dropped from 270.6 KiB to 1.68 KiB (-99.4%), and caching saved 1,604 KiB on repeat visits.",
      },
      {
        heading: "3. Help Google and AI Understand What Your Site Is About",
        bullets: [
          {
            label: "Structured data (Schema.org):",
            text: "Added hidden machine-readable labels describing the business, articles, software apps, and FAQs — matching the exact text visible on screen.",
          },
          {
            label: "Safe formatting:",
            text: "Escaped special characters like < and @ inside those data blocks so they stay valid and cannot be altered by security filters or proxies.",
          },
          {
            label: "Topic hubs and share previews:",
            text: "Grouped articles into a clean hub linked to related case studies, and added clear preview titles and images for social media links.",
          },
        ],
        callout:
          "Practical benefit: Better search snippets, stronger trust with Google and AI tools, and more clicks when links are shared.",
      },
      {
        heading: "4. Stop Hidden Server Fallbacks From Breaking Crawlers",
        bullets: [
          {
            label: "Return real 404s for missing helper files:",
            text: "Single-page apps often send back the homepage HTML for any unknown address. Adding explicit rules ensures /robots.txt, /llms.txt, and /.well-known/* always return their real text/JSON files — never HTML.",
          },
          {
            label: "Avoid proxy scripts changing your HTML:",
            text: "Protected plain email addresses and checked Cloudflare settings so third-party helper scripts don't violate security headers or break React.",
          },
        ],
      },
      {
        heading: "5. Get Ready for AI Assistants (4/4 Agentic Browsing)",
        bullets: [
          {
            label: "Publish /llms.txt and ARD manifests:",
            text: "Added a short, plain-text summary at /llms.txt plus a matching machine-readable catalog at /.well-known/ard.json so AI assistants can discover your site accurately.",
          },
          {
            label: "Fix accessibility structure:",
            text: "Used proper heading order (H1 → H2 → H3), real buttons instead of clickable headings, larger tap targets (at least 24x24px), and readable contrast in both Light and Dark themes.",
          },
        ],
        callout:
          "Bottom line: Modern SEO is simply building a site that is fast, clear, secure, easy for people with screen readers to use, and easy for both Google and AI assistants to read.",
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "Canonical tag:",
            text: "A hidden note telling search engines which web address is the 'official' version of a page when duplicates might exist.",
          },
          {
            label: "Core Web Vitals:",
            text: "Google's speed and smoothness checks measuring how quickly a page loads, reacts to taps, and avoids jumping around.",
          },
          {
            label: "WebP:",
            text: "A modern image format that looks just as sharp as JPEG or PNG but takes up far less download space.",
          },
          {
            label: "Caching:",
            text: "Letting a visitor's browser remember unchanged files so the site loads almost instantly on their next visit.",
          },
          {
            label: "Schema.org / JSON-LD:",
            text: "A small hidden data card that explains to Google and AI tools who you are and what your page offers.",
          },
          {
            label: "/llms.txt:",
            text: "A short Markdown summary at the root of your website written specifically for AI assistants to read accurately.",
          },
          {
            label: "ARD (Agentic Resource Discovery):",
            text: "A standard JSON directory at /.well-known/ard.json that lists the tools and AI endpoints a website offers.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Want your website ready for both Google Search and AI browsing agents? I implement clean Schema.org JSON-LD, llms.txt, ARD manifests, and technical SEO checks.",
        links: [
          {
            label: "Upgrade Technical SEO & AI Discovery",
            href: "/contact/",
          },
        ],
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
      "A plain-language guide for business owners and teams on why AI agents are now visiting your website alongside humans — and the practical benefits of passing Google's new 4/4 Agentic Browsing checks.",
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
        heading: "1. A New Kind of Visitor Is Reading Your Website",
        paragraphs: [
          "For years, websites were built for two kinds of visitors: people on phones and traditional search engines looking for keywords. Today, a third visitor is checking your business before a customer ever clicks: AI assistants.",
          "When someone asks ChatGPT, Google AI Overviews, Claude, or Perplexity to compare companies or find a reliable service, an AI agent visits your site to summarize what you offer. Google's Lighthouse testing tool now includes a dedicated Agentic Browsing (4/4) score to measure how well AI agents can understand and use your website.",
        ],
        bullets: [
          {
            label: "AI tools read summaries first:",
            text: "A clean /llms.txt summary and structured data help AI answer engines describe your services accurately instead of guessing.",
          },
          {
            label: "Directories discover your live tools:",
            text: "A file at /.well-known/ard.json tells AI platforms which official tools or assistants your website supports.",
          },
          {
            label: "AI browsers rely on clear labels:",
            text: "Instead of looking at colors, automated agents read your page's underlying structure. Missing button labels or messy headings make them click the wrong thing — or leave.",
          },
        ],
        callout:
          "Many good-looking websites fail these new checks simply because their server accidentally sends back a regular HTML webpage when an AI asks for /llms.txt or /.well-known/ard.json.",
      },
      {
        heading: "2. How a Fast, Agent-Ready Website Fits Together",
        paragraphs: [
          "The goal is to serve people, search engines, and AI assistants cleanly from the same fast, well-protected setup — without exposing private database data.",
        ],
        images: [
          {
            src: "/images/articles/agentic-web-readiness-architecture.png",
            alt: "Reference architecture for an agent-ready and speed-hardened web platform combining Edge CDN, CSP Nonces, Trusted Types, /llms.txt, ARD v0.9, responsive WebP media resizing, and a governed MCP gateway.",
            caption:
              "One clean architecture serving humans, AI answer engines, and automated registries with fast caching, strict browser security, and controlled tool access.",
          },
        ],
        bullets: [
          {
            label: "Fast shared front door:",
            text: "Modern caching keeps static files quick for everyone on mobile and desktop.",
          },
          {
            label: "Strong browser security:",
            text: "Strict Content Security Policy headers and Trusted Types block unwanted or injected scripts.",
          },
          {
            label: "Clear discovery files:",
            text: "/llms.txt and /.well-known/ard.json always return valid Markdown and JSON — never accidental web pages.",
          },
          {
            label: "Right-sized images and safe AI tools:",
            text: "Compressed WebP images cut page weight dramatically, while an authenticated MCP gateway lets AI tools answer questions safely without raw database access.",
          },
        ],
      },
      {
        heading: "3. Five Practical Benefits for Businesses",
        bullets: [
          {
            label: "Better visibility in AI answers:",
            text: "AI search tools can cite your real services and strengths clearly instead of skipping hard-to-read pages.",
          },
          {
            label: "Easier future integrations:",
            text: "Publishing standard discovery files lets AI assistants connect to your public tools without custom setup every time.",
          },
          {
            label: "Faster phones and lower data use:",
            text: "Right-sized images and long-term caching save visitors real mobile data and reduce waiting time.",
          },
          {
            label: "Fewer security and layout bugs:",
            text: "Automated browser checks catch broken scripts, blocked headers, and surprise third-party edits before customers see them.",
          },
          {
            label: "Better accessibility for everyone:",
            text: "Testing both Light and Dark modes ensures text is readable, buttons are easy to tap, and screen readers work smoothly.",
          },
        ],
      },
      {
        heading: "4. Real Results From Live Websites",
        paragraphs: [
          "Applying these checks across live Next.js, React, Nginx/k3s, and Django sites produced clear gains:",
        ],
        bullets: [
          {
            label: "Much smaller images:",
            text: "A single uploaded photo dropped from 185.5 KiB to 6.8 KiB (-96.3%), and a header logo dropped from 270.6 KiB to 1.68 KiB (-99.4%).",
          },
          {
            label: "Faster repeat visits:",
            text: "Switching to 1-year caching saved 1,604 KiB of unnecessary downloads.",
          },
          {
            label: "Lighter pages:",
            text: "Splitting heavy code and showing fewer items at once cut initial JavaScript by 40%–89% and trimmed page elements by 32.6%.",
          },
          {
            label: "Top audit scores:",
            text: "Reached 100 Best Practices, 100 SEO, zero accessibility contrast issues in both themes, and 4/4 Agentic Browsing.",
          },
        ],
      },
      {
        heading: "5. Five Simple Checks to Add to Every Release",
        bullets: [
          {
            label: "1. AI discovery files:",
            text: "Make sure /llms.txt and /.well-known/ard.json exist and return real Markdown/JSON.",
          },
          {
            label: "2. Speed basics:",
            text: "Use WebP images with fixed sizes, inline critical CSS, and long-term caching.",
          },
          {
            label: "3. Security checks:",
            text: "Confirm strict CSP and Trusted Types run with zero console warnings.",
          },
          {
            label: "4. Accessibility in both themes:",
            text: "Check readable colors, 24x24px+ tap targets, and clean heading order in Light and Dark modes.",
          },
          {
            label: "5. Automated testing:",
            text: "Run these checks on every deploy so future updates never quietly undo your progress.",
          },
        ],
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "AI Agent:",
            text: "An automated AI program that visits websites, reads information, or performs tasks on behalf of a human user.",
          },
          {
            label: "Lighthouse:",
            text: "Google's free website grading tool that checks speed, accessibility, security, SEO, and AI readiness.",
          },
          {
            label: "Accessibility Tree:",
            text: "The simplified map of headings, buttons, and labels that both screen readers and AI browsers use to navigate a page.",
          },
          {
            label: "MCP (Model Context Protocol):",
            text: "A standard way to give AI assistants safe, permission-checked access to specific business tools instead of raw databases.",
          },
          {
            label: "WCAG AA:",
            text: "The widely accepted standard for making websites readable and usable for people with visual or motor differences.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Curious how your site scores on Performance, Accessibility, SEO, and Agentic Browsing? I run end-to-end audits and fix the bottlenecks directly in code.",
        links: [
          {
            label: "Book an Agentic Readiness Audit",
            href: "/contact/",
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
      "A plain-English story of why my Next.js app couldn't find a healthy Postgres database inside Kubernetes — and the tiny 4-line fix that solved it immediately.",
    tags: ["Kubernetes (k3s)", "Alpine Linux", "DNS", "Prisma", "PostgreSQL", "Debugging"],
    sections: [
      {
        heading: "What I Was Building",
        paragraphs: [
          "I was upgrading my portfolio (muiruri.top) from a simple static site into a full-stack app using Next.js, Prisma, and PostgreSQL, complete with a private /admin dashboard for managing projects, articles, and contact messages.",
        ],
      },
      {
        heading: "The Strange Problem",
        paragraphs: [
          "Both the website and the PostgreSQL database were running happily inside Kubernetes. Connecting directly to the database's number address (10.43.56.88:5432) worked right away.",
          "Yet whenever the website tried using the database's friendly internal name (portfolio-postgres-svc.portfolio.svc.cluster.local), it failed with 'Can't reach database server' and ENOTFOUND.",
        ],
      },
      {
        heading: "Why It Happened (In Plain English)",
        paragraphs: [
          "Think of DNS like a phone book that turns friendly names into number addresses. By default, Kubernetes sets a rule called ndots:5 — which means any name with fewer than 5 dots is treated as 'incomplete', so the container tries sticking extra host company domains onto the end of it first.",
          "My server provider added three extra domains to that search list. Because the database's internal name only has 4 dots, Alpine Linux tried all those extra domains at the same time. When one failed, Alpine gave up on the entire lookup — even though Kubernetes' own phone book knew the exact address all along.",
        ],
        images: [
          {
            src: "/images/articles/k3s-alpine-ndots-dns-architecture.png",
            alt: "Before and after diagram comparing ndots:5 DNS lookups failing through ISP search domains against ndots:2 resolving directly via CoreDNS to Postgres.",
            caption:
              "Before vs. after: (1–2) with ndots:5, the Alpine container queried external ISP search domains and gave up before reaching Postgres; (3–4) lowering ndots to 2 sends the lookup straight to CoreDNS, connecting to Postgres immediately.",
          },
        ],
      },
      {
        heading: "The Simple Fix",
        paragraphs: [
          "Two small adjustments solved it permanently:",
        ],
        bullets: [
          {
            label: "Lowered ndots from 5 to 2:",
            text: "Told Kubernetes that any address with 2 or more dots is already complete, so the app looks it up directly without adding extra provider domains.",
          },
          {
            label: "Checked firewall and health checks:",
            text: "Allowed internal pod-to-service traffic in UFW and pointed the restart health check at a lightweight /healthz/ page so a brief database hiccup never restarts the whole website.",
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
        heading: "Bonus Fix: Stopping Random Cloudflare 521 Errors",
        paragraphs: [
          "Right after the database connected, I noticed occasional Cloudflare 521 ('web server down') errors. Checking the logs showed Traefik — the traffic router in front of every site — had restarted 71 times in 22 hours.",
          "The server only had 511 MiB of emergency memory (swap) and it was 96% full. Every tiny 2–3 second pause tripped Traefik's strict 2-second health check, causing Kubernetes to kill and restart it.",
        ],
        bullets: [
          {
            label: "Gave Traefik more breathing room:",
            text: "Raised its health-check timeout from 2 seconds to 10 seconds using an upgrade-safe HelmChartConfig.",
          },
          {
            label: "Added extra swap memory:",
            text: "Expanded swap space by 2 GB so brief spikes no longer freeze the router.",
          },
        ],
        callout:
          "Result: The database connected instantly, Traefik stayed rock solid at 0 restarts, and every hosted website returned HTTP 200 consistently.",
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "DNS:",
            text: "The internet's phone book that translates friendly names (like muiruri.top) into numeric IP addresses.",
          },
          {
            label: "ndots:",
            text: "A setting telling a container how many dots an address needs before looking it up directly instead of trying extra search domains.",
          },
          {
            label: "CoreDNS:",
            text: "Kubernetes' built-in phone book that knows the internal address of every running service.",
          },
          {
            label: "Alpine Linux (musl):",
            text: "A tiny, lightweight version of Linux commonly used in Docker containers to save disk space and memory.",
          },
          {
            label: "Swap:",
            text: "Extra overflow space on the hard drive that acts as temporary backup memory when RAM fills up.",
          },
          {
            label: "Traefik:",
            text: "The front-door traffic router on k3s that sends each domain name (like muiruri.top or ruirutitans.com) to the right app.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Seeing mysterious ENOTFOUND or DNS timeouts inside Alpine containers on k3s? I help diagnose and fix cluster networking, CoreDNS, and ndots issues fast.",
        links: [
          {
            label: "Debug k3s Networking & DNS",
            href: "/contact/",
          },
        ],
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
      "How running a single npm ci command directly on a small live server maxed out its memory, briefly knocked every site offline, and how I recovered in 30 seconds.",
    tags: ["Kubernetes (k3s)", "Traefik", "Postmortem", "Linux Ops", "DevOps"],
    sections: [
      {
        heading: "What I Was Trying to Do",
        paragraphs: [
          "While upgrading my portfolio (muiruri.top) to use a live PostgreSQL database on my single Linux server, I needed to push the new database structure and add my first admin account.",
        ],
      },
      {
        heading: "What Went Wrong",
        paragraphs: [
          "My server has 5.3 GiB of memory shared across four live groups of apps: ruirutitans, portfolio, monitoring, and argocd.",
          "To run a database setup command quickly, I ran npm ci right on the live server itself. Installing all those Node packages ate up all available RAM and overflow memory (swap) in seconds. Under that pressure, Traefik — the traffic router for every site — crashed and kept restarting, briefly taking down muiruri.top, ruirutitans.com, and grafana.muiruri.top at once.",
        ],
        images: [
          {
            src: "/images/articles/k3s-npm-ci-traefik-architecture.png",
            alt: "Before and after diagram comparing npm ci exhausting VPS RAM and crashing Traefik against running builds in GitHub Actions CI and pushing images via GHCR.",
            caption:
              "What broke vs. the safe workflow: (1–2) running npm ci directly on the VPS filled all RAM and swap, crashing Traefik and all hosted sites; (3–4) moving builds to GitHub Actions and pushing ready-made images through GHCR keeps memory flat on the live server.",
          },
        ],
      },
      {
        heading: "The 30-Second Recovery",
        bullets: [
          {
            label: "1. Stopped the heavy process:",
            text: "Cancelled the npm command immediately and deleted the temporary node_modules folder from the server.",
          },
          {
            label: "2. Confirmed the cause:",
            text: "Checked Traefik's previous logs to verify it crashed from memory pressure rather than a bad routing setting.",
          },
          {
            label: "3. Restarted Traefik cleanly:",
            text: "Ran kubectl rollout restart deploy/traefik -n kube-system. Every website came right back online within seconds with zero data lost.",
          },
        ],
        callout:
          "Golden rule for small servers: Never run npm ci, npm install, or heavy builds directly on a live VPS. Always build inside GitHub Actions, and update databases using tiny SQL commands or pre-built scripts.",
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "Postmortem:",
            text: "A short, honest write-up after an outage explaining what broke, how it was fixed, and how to prevent it next time.",
          },
          {
            label: "npm ci:",
            text: "A command that downloads and installs every JavaScript package a project needs — great in automated builds, but heavy on memory.",
          },
          {
            label: "CrashLoopBackOff:",
            text: "A Kubernetes status meaning a program keeps crashing and restarting over and over again.",
          },
          {
            label: "VPS (Virtual Private Server):",
            text: "A single rented cloud computer with a fixed amount of CPU, RAM, and disk space.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Had a deployment or build crash your production VPS? I set up clean GitHub Actions to GHCR to Argo CD pipelines so heavy builds never touch your live server.",
        links: [
          {
            label: "Set Up Zero-Downtime CI/CD",
            href: "/contact/",
          },
        ],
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
      "How I deployed the exact same Next.js project to both AWS Amplify Gen 3 and my own Kubernetes server — with a clear, honest comparison of monthly costs and trade-offs.",
    tags: ["Next.js", "AWS Amplify Gen 3", "Kubernetes (k3s)", "OpenNext", "Cloud Costs"],
    sections: [
      {
        heading: "Why Deploy One Site to Both Places?",
        paragraphs: [
          "My portfolio already ran on my own small Kubernetes (k3s) server behind Cloudflare, with automated deployments and monitoring dashboards.",
          "I wanted to deploy the exact same codebase to AWS Amplify Gen 3 to compare managed cloud hosting (where AWS handles the servers) against self-managed hosting (where I pay a flat monthly fee and control everything).",
        ],
      },
      {
        heading: "1. Solving the Build Conflict",
        paragraphs: [
          "Originally, my Next.js config always created plain static HTML files for Nginx. When I connected the same repo to AWS Amplify Gen 3, the build failed because Amplify uses OpenNext, which expects a standalone server folder instead.",
          "Rather than maintaining two separate branches, one small environment check in next.config.ts lets the same main branch deploy cleanly to both places:",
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
            label: "For Docker / k3s:",
            text: "Set NEXT_OUTPUT=export in the Dockerfile when serving plain static files.",
          },
          {
            label: "For AWS Amplify Gen 3:",
            text: "Point amplify.yml's baseDirectory to .next so OpenNext finds the standalone build automatically.",
          },
        ],
        callout:
          "One push to main now updates AWS Amplify and triggers my Kubernetes rollout at the same time.",
        images: [
          {
            src: "/images/articles/nextjs-dual-deploy-amplify-k3s-architecture.png",
            alt: "Dual-deployment architecture diagram showing one GitHub main branch using NEXT_OUTPUT to deploy to both AWS Amplify Gen 3 (OpenNext + CloudFront) and a flat-rate k3s VPS (GHCR + Argo CD + Traefik).",
            caption:
              "One codebase, two hosting targets: (1) a single NEXT_OUTPUT flag in next.config.ts picks the right build format; (2) AWS Amplify Gen 3 runs OpenNext behind CloudFront with CloudWatch and budget alerts; and (3) GitHub Actions + Argo CD deploys the same commit to a flat-rate k3s server.",
          },
          {
            src: "/images/articles/amplify-gen3-deployment-succeeded.png",
            alt: "AWS Amplify Gen 3 production deployment succeeded in 1 minute 3 seconds with Active status and Instant rollback",
            caption:
              "AWS Amplify Gen 3 deployed the shared main branch in 1m 3s with one-click rollback.",
          },
          {
            src: "/images/articles/amplify-gen3-live-site.jpg",
            alt: "Joseph Muiruri portfolio live on AWS Amplify Gen 3 domain portfolio2.ubya1a.amplify.app",
            caption:
              "The same portfolio running live on AWS Amplify Gen 3 alongside k3s.",
          },
        ],
      },
      {
        heading: "2. Practical Benefits of AWS Amplify",
        bullets: [
          {
            label: "No server maintenance:",
            text: "AWS handles updates, security certificates, and scaling automatically.",
          },
          {
            label: "Fast worldwide delivery:",
            text: "Files are served through Amazon's global edge network with no single server to fail.",
          },
          {
            label: "Built-in charts and billing alerts:",
            text: "CloudWatch tracks visits and errors right out of the box, and AWS Budgets can email you if spending passes a set limit (like $5/month).",
          },
          {
            label: "Easy preview links:",
            text: "Every branch or change can get its own test link before going live.",
          },
        ],
        images: [
          {
            src: "/images/articles/amplify-gen3-monitoring.png",
            alt: "AWS Amplify Gen 3 built-in Monitoring dashboard displaying Requests, 4xx error rate, 5xx error rate, and Latency TTFB charts",
            caption:
              "Built-in Amplify monitoring tracking requests, error rates, and response speed with zero extra setup.",
          },
        ],
      },
      {
        heading: "3. Real-World Costs: Pay-As-You-Go vs. Flat Rate",
        bullets: [
          {
            label: "AWS Free Tier (first 12 months):",
            text: "Includes 1,000 build minutes, 5 GB storage, 15 GB traffic, and 500,000 server requests per month — $0 for a personal portfolio.",
          },
          {
            label: "After the free tier:",
            text: "Light traffic (~1–5 GB/month) typically costs about $0.50 to $2.00/month.",
          },
          {
            label: "The big trade-off:",
            text: "AWS charges per gigabyte sent ($0.15/GB), so a sudden traffic spike or heavy bot crawl can raise the bill. A flat-rate VPS behind Cloudflare's free tier stays the exact same price every month across multiple websites and databases.",
          },
        ],
      },
      {
        heading: "4. Key Takeaways",
        bullets: [
          {
            label: "Keep your code portable:",
            text: "One small setting (NEXT_OUTPUT) avoids being locked into a single hosting provider.",
          },
          {
            label: "Set budget alerts early:",
            text: "On pay-as-you-go hosting, always add a $5/month email alert so there are no surprises.",
          },
          {
            label: "Automate every release:",
            text: "Whether using AWS Amplify or Argo CD on Kubernetes, automatic deploys make updates boring and safe.",
          },
        ],
      },
      {
        heading: "Glossary",
        bullets: [
          {
            label: "AWS Amplify Gen 3:",
            text: "Amazon's managed hosting service that builds, deploys, and runs modern web apps automatically from Git.",
          },
          {
            label: "OpenNext:",
            text: "A packaging tool that lets Next.js apps run smoothly on serverless cloud platforms like AWS.",
          },
          {
            label: "Egress:",
            text: "Data leaving your host to reach visitors' browsers — often charged per gigabyte on pay-as-you-go cloud platforms.",
          },
          {
            label: "CDN (Content Delivery Network):",
            text: "A global network of servers that keeps copies of your site closer to visitors so pages load faster.",
          },
          {
            label: "Vendor lock-in:",
            text: "Getting stuck on one hosting company because moving your app somewhere else would require a big rewrite.",
          },
        ],
      },
      {
        heading: "Work With Me",
        callout: "Weighing AWS Amplify against a self-hosted k3s VPS — or want to run both from one repo? I help teams pick and configure the most cost-effective Next.js setup.",
        links: [
          {
            label: "Compare AWS vs. k3s Hosting",
            href: "/contact/",
          },
        ],
      },

    ],
  },
];
