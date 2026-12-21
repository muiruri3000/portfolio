import type { ProjectCaseStudy } from "@/types/portfolio";

export const projects: ProjectCaseStudy[] = [
  {
    slug: "rentflow",
    name: "RentFlow",
    shortTitle: "Multi-Tenant Property Management & Governed AI Platform",
    tagline:
      "Production property-management SaaS combining double-entry accounting, M-Pesa/KCB auto-receipting, SMS arrears pipelines, and a zero-trust MCP AI assistant.",
    status: "Production",
    category: "Multi-Tenant SaaS & AI",
    timeframe: "2024 – Present",
    audience: "Property managers, landlords, accountants, and operations staff",
    featured: true,
    liveUrl: "https://www.telmacsolutions.co.ke",
    liveLabel: "telmacsolutions.co.ke",
    summaryPlain:
      "RentFlow replaces manual rent spreadsheets, payment-matching errors, and slow receipting with an automated multi-tenant property platform. When a tenant pays via M-Pesa or KCB Bank Till, the system reconciles the ledger automatically and sends an SMS link to a verifiable PDF receipt — while a governed AI assistant answers operational and financial questions grounded strictly in live ledger data.",
    problem:
      "Property managers handling dozens of units, sub-metered utilities, and recurring invoices lose hours each week chasing rent arrears, manually matching mobile-money/bank notifications against tenant balances, and issuing paper or WhatsApp receipts. Spreadsheet tracking also breaks down quickly when reconciling partial payments, arrears recovery, and monthly cashflow statements.",
    constraints: [
      "Strict financial accuracy: every rent charge, utility bill, and payment must reconcile cleanly in a double-entry ledger.",
      "Multi-tenant isolation: landlords and staff must never read or query another tenant's financial records — including through AI prompts.",
      "Low-friction tenant communication: tenants expect instant SMS confirmation and verifiable PDF receipts without installing an app.",
    ],
    myContribution: [
      "Architected and built the multi-tenant Django backend, PostgreSQL schema, double-entry accounting engine, and React web frontend end-to-end.",
      "Engineered cron-scheduled SMS rent/arrears reminder pipelines and API-driven M-Pesa C2B / KCB bank reconciliation with dynamic verifiable PDF receipt generation.",
      "Designed and implemented an in-process Model Context Protocol (MCP) server, React web assistant, and zero-dependency stdio bridge for Claude Desktop.",
      "Built the zero-trust tenant scoping layer (Django ORM scoping, short-lived HMAC actor tokens, live DB role re-verification) and deterministic financial grounding engine.",
    ],
    solution: [
      "Core property operations covering properties, units, tenants, leases, utility sub-metering, recurring invoicing, and arrears tracking backed by double-entry ledger entries.",
      "Automated payment reconciliation from M-Pesa C2B and KCB Bank Till into tenant ledgers, triggering automated SMS delivery of verifiable PDF receipt links.",
      "Scheduled SMS rent and arrears reminders that reduce manual follow-up while maintaining consistent collection cadence.",
      "Governed natural-language querying across operational and financial records through both an embedded React AI assistant and Claude Desktop via MCP.",
    ],
    architectureSummary:
      "Django REST backend + PostgreSQL multi-tenant database serving a React SPA, cron automation jobs, payment webhook/API reconciliation (M-Pesa C2B & KCB), and an in-process MCP server with deterministic financial grounding.",
    technicalDecisions: [
      {
        decision: "In-process MCP server with shared ORM scoping + stdio bridge",
        rationale:
          "Running the MCP tool layer inside the Django domain boundary lets both the React web assistant and external MCP clients (Claude Desktop) reuse the exact same tenant isolation, role checks, and ledger queries without duplicating business logic.",
      },
      {
        decision: "Deterministic financial grounding before model output",
        rationale:
          "LLMs can miscalculate totals or hallucinate currency figures. Validating monetary figures against live ledger snapshots prior to presenting an answer keeps financial reporting trustworthy.",
      },
      {
        decision: "Double-entry ledger instead of mutable balance columns",
        rationale:
          "Immutable ledger entries preserve a full audit trail for partial payments, utility charges, credits, and arrears recovery.",
      },
    ],
    aiAndIntegrations: {
      dataScope:
        "Tenant-scoped operational records (properties, units, leases, occupancy, arrears) and live double-entry financial ledger snapshots.",
      toolsAndApis:
        "In-process Model Context Protocol (MCP) tools exposed to the React web assistant and a zero-dependency stdio bridge for Claude Desktop; M-Pesa C2B, KCB Bank Till, and SMS gateway integrations.",
      accessControl:
        "Strict Django ORM-level tenant isolation, short-lived HMAC actor tokens, and live database role re-verification on every tool invocation.",
      guardrails:
        "Deterministic financial grounding validates monetary figures against live ledger snapshots prior to model output; queries outside authorized scope are rejected.",
      humanInTheLoop:
        "AI assists with operational analysis, financial lookups, and reporting; tenancy compliance, legal escalations, and accounting adjustments remain human-approved.",
    },
    reliabilityAndSecurity: [
      "Zero-trust multi-tenant isolation enforced at the Django ORM query level.",
      "Short-lived HMAC actor tokens paired with live database role re-verification for AI/MCP calls.",
      "Double-entry ledger integrity and verifiable PDF receipts for payment auditability.",
      "Automated cron pipelines and webhook-driven reconciliation to eliminate manual transcription errors.",
    ],
    outcomes: [
      {
        label: "Timely rent collection",
        value: "+35%",
        note: "Observed after rolling out automated SMS reminders & API auto-receipting at Kimangi Enterprises.",
      },
      {
        label: "Manual admin overhead",
        value: ">70% reduction",
        note: "Measured across recurring invoicing, payment matching, and receipt issuance.",
      },
      {
        label: "Occupancy & monthly collection",
        value: ">91% / 112%",
        note: "Maintained >91% occupancy and achieved 112% of expected monthly rent collections (including arrears recovery).",
      },
    ],
    outcomeCaveat:
      "Operational metrics reflect production rollout at Kimangi Enterprises (2024–Present) as documented in my CV; results for other businesses depend on portfolio size, payment channel mix, and operational adoption.",
    reflection: {
      challenge:
        "Ensuring AI-assisted financial answers never leak cross-tenant data or misreport currency figures even when users ask ambiguous questions.",
      lesson:
        "Treating AI as a governed interface over deterministic domain services — rather than giving a model raw database access — makes both security and accuracy testable.",
      nextStep:
        "Continue expanding automated monthly cashflow analytics and multi-property onboarding workflows.",
    },
    stack: [
      "Python",
      "Django",
      "React",
      "PostgreSQL",
      "Model Context Protocol (MCP)",
      "LLM APIs",
      "M-Pesa C2B",
      "KCB Bank Till",
      "Cron Automation",
    ],
    coverImage: {
      src: "/images/projects/rentflow-architecture.jpg",
      alt: "RentFlow multi-tenant system architecture diagram showing Django backend, PostgreSQL, M-Pesa/KCB reconciliation, SMS pipeline, and MCP AI layer",
      caption: "RentFlow production system architecture.",
      kind: "architecture",
    },
    architectureDiagrams: [
      {
        src: "/images/projects/rentflow-architecture.jpg",
        alt: "RentFlow full system architecture diagram",
        caption: "End-to-end RentFlow platform architecture (Django, PostgreSQL, payment APIs, SMS automation, and MCP).",
        kind: "architecture",
      },
      {
        src: "/images/projects/rentflow-mcp-architecture.png",
        alt: "RentFlow MCP integration architecture showing zero-trust tenant scoping, HMAC actor tokens, and deterministic financial grounding",
        caption: "Governed AI & Model Context Protocol (MCP) integration architecture.",
        kind: "architecture",
      },
    ],
    screenshots: [
      {
        src: "/images/projects/rentflow-dashboard.png",
        alt: "RentFlow property management dashboard showing occupancy and collection overview",
        caption: "Operations dashboard with rent collection and unit status overview.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/rentflow-ai-assistant.png",
        alt: "RentFlow governed AI assistant answering financial queries grounded in live ledger data",
        caption: "Embedded React AI assistant backed by the in-process MCP server.",
        kind: "screenshot",
      },
    ],
    relatedSlugs: ["cleahub", "ruiru-titans"],
  },
  {
    slug: "cleahub",
    name: "CleaHub",
    shortTitle: "Multi-Tenant Repairs, Retail/POS & Boda Boda Platform",
    tagline:
      "Modular multi-tenant commerce and operations platform uniting shoe & clothing repairs, retail storefront/POS, Boda Boda dispatch, double-entry accounting, and a Streamable HTTP MCP gateway.",
    status: "Production",
    category: "Commerce & Operations",
    timeframe: "2025 – Present",
    audience: "Local multi-service shops, repair technicians, retail cashiers, dispatchers, and customers",
    featured: true,
    liveUrl: "https://www.cleahub.co.ke",
    liveLabel: "cleahub.co.ke",
    repoUrl: "https://github.com/muiruri3000/cleahub",
    summaryPlain:
      "CleaHub gives local multi-service businesses a single multi-tenant platform where each shop can toggle on the verticals it actually runs — Shoe & Clothing Repairs, Retail Storefront & POS, and Boda Boda Logistics — backed by shared customer records, double-entry accounting, role-based access, and an AI/MCP gateway.",
    problem:
      "Small service and retail businesses often juggle separate notebooks or disconnected apps for repair intake tickets, retail inventory/POS sales, rider delivery hand-offs, and daily cash reconciliation. Without a unified ledger and per-shop configuration, owners struggle to track partner payouts, job statuses, and real profit.",
    constraints: [
      "Each tenant business must be able to enable or disable Repairs, Retail, and Boda Boda modules independently.",
      "Public storefront checkout must resolve the active tenant cleanly via request headers without leaking another shop's catalog or orders.",
      "Must run cleanly on cPanel/Passenger hosting as well as mobile-first PWA browsers.",
    ],
    myContribution: [
      "Designed and implemented the Django REST Framework multi-tenant backend (`core`, `ai_assistant`, `mcp_server`), SimpleJWT authentication, RBAC (`UserRole`), audit logging (`AuditLog`), and double-entry accounting (`core.accounting`).",
      "Built the modular React 18 + Vite + Tailwind CSS PWA frontend with feature-based code splitting, `TenantProvider` (`X-Tenant-Slug` resolution), `AuthProvider`, and light/dark theming.",
      "Implemented the Streamable HTTP MCP server (`/api/mcp/`) with API key management (`McpApiKey`), external audit logging (`McpExternalAuditLog`), and an authenticated Gemini-backed AI assistant orchestrator.",
      "Set up automated cPanel/Truehost deployment scripts (`scripts/deploy_cpanel.py`, `.cpanel.yml`) and backend pytest test suites.",
    ],
    solution: [
      "Tenant-configurable feature flags (`enable_repairs`, `enable_retail`, `enable_boda`) that dynamically gate both frontend routes and operational workflows.",
      "End-to-end Repair Jobs workflow (`Received` → `In Progress` → `Ready` → `Delivered`) with cost estimation and optional Boda Boda pickup/return hand-off.",
      "Public Storefront and internal POS with catalog stock control, checkout validation, and customer inquiry inbox.",
      "Double-entry `LedgerAccount` and `FinancialTransaction` accounting with partner attribution, executive reports, and immutable audit logs.",
    ],
    architectureSummary:
      "React 18 (Vite, Tailwind, PWA) frontend communicating via JWT + `X-Tenant-Slug` headers with a modular Django REST Framework backend (`core`, `ai_assistant`, `mcp_server`) deployed to cPanel/Passenger.",
    technicalDecisions: [
      {
        decision: "Header-driven tenant isolation (`X-Tenant-Slug`) + per-tenant feature flags",
        rationale:
          "Allows one codebase and deployment to serve multiple shops with different active service verticals while keeping tenant resolution explicit on every API call.",
      },
      {
        decision: "Feature-sliced React modules with lazy route loading",
        rationale:
          "Splitting storefront, repairs, retail, boda, finance, reports, and audit views into independent feature folders keeps initial bundle size small for mobile users and makes modules straightforward to maintain.",
      },
      {
        decision: "Separate `ai_assistant` and `mcp_server` Django apps with dedicated audit models",
        rationale:
          "Separating conversational orchestration (`AIConversation`, `AIToolExecution`) from external MCP gateway auth (`McpApiKey`, `McpExternalAuditLog`) creates clean security boundaries.",
      },
    ],
    aiAndIntegrations: {
      dataScope:
        "Tenant-scoped operational entities across enabled verticals (repair jobs, retail products/orders, Boda trips, customers, and finance summaries).",
      toolsAndApis:
        "Authenticated web AI Assistant (`/api/ai/`) using Gemini provider orchestration and a Streamable HTTP MCP gateway (`/api/mcp/`) exposing domain tools (`cleahub_tools.py`).",
      accessControl:
        "JWT + RBAC (`core.UserRole`) for web users; scoped `McpApiKey` credentials and `X-Tenant-Slug` isolation for external MCP clients.",
      guardrails:
        "Input sanitization (`ai_assistant/sanitization.py`), request throttling (`throttling.py`), and tool-execution logging (`AIToolExecution`, `McpExternalAuditLog`).",
      humanInTheLoop:
        "Operational staff approve repair hand-offs, rider pricing, checkout fulfillment, and role changes; AI serves as an analytical and workflow assistant.",
    },
    reliabilityAndSecurity: [
      "SimpleJWT authentication with refresh flow and role-based permissions (`core/permissions.py`).",
      "Tenant scoping enforced via `X-Tenant-Slug` resolution across viewsets.",
      "Audit trail (`core.AuditLog` and `McpExternalAuditLog`) capturing sensitive operational and external tool activity.",
      "Automated backend test suites configured via `pytest` across `core`, `ai_assistant`, and `mcp_server`.",
    ],
    outcomes: [
      {
        label: "Unified verticals",
        value: "3 configurable modules",
        note: "Repairs, Retail/POS, and Boda Boda logistics toggled per tenant from one platform.",
      },
      {
        label: "Accounting & auditability",
        value: "Double-entry ledger",
        note: "Partner-attributed financial transactions and role-scoped audit logs built into core workflows.",
      },
      {
        label: "Deployment",
        value: "Live in production",
        note: "Deployed at cleahub.co.ke with automated SFTP/Passenger release pipeline and PWA support.",
      },
    ],
    outcomeCaveat:
      "Outcomes above describe verified production capabilities and architecture from the CleaHub repository; business-level revenue or user-growth figures are intentionally omitted until formally measured.",
    reflection: {
      challenge:
        "Keeping public storefront checkout fast and resilient while enforcing strict tenant header resolution and clear DRF field validation feedback.",
      lesson:
        "Compiling Tailwind via PostCSS, splitting vendor chunks, gating storefront API calls, and surfacing structured DRF validation errors directly improved both perceived speed and checkout reliability.",
      nextStep:
        "Expand automated end-to-end browser tests across multi-tenant checkout and partner settlement flows.",
    },
    stack: [
      "Python",
      "Django REST Framework",
      "React 18",
      "Vite",
      "Tailwind CSS",
      "SimpleJWT",
      "PWA",
      "Double-Entry Accounting",
      "MCP (Streamable HTTP)",
      "Gemini API",
    ],
    coverImage: {
      src: "/images/projects/cleahub-dashboard.png",
      alt: "CleaHub multi-tenant operations admin dashboard",
      caption: "CleaHub admin dashboard uniting repairs, retail, logistics, and finance.",
      kind: "screenshot",
    },
    architectureDiagrams: [],
    useCustomArchitectureDiagram: "cleahub",
    screenshots: [
      {
        src: "/images/projects/cleahub-storefront.png",
        alt: "CleaHub public storefront view",
        caption: "Public multi-tenant storefront with catalog browsing and checkout.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/cleahub-dashboard.png",
        alt: "CleaHub admin operations dashboard",
        caption: "Admin dashboard with tenant-enabled vertical metrics.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/cleahub-repairs.png",
        alt: "CleaHub shoe and clothing repairs workflow tracker",
        caption: "Repair job intake and status workflow with Boda hand-off.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/cleahub-finance.png",
        alt: "CleaHub double-entry finance and ledger screen",
        caption: "Double-entry ledger accounts, transactions, and partner breakdowns.",
        kind: "screenshot",
      },
    ],
    relatedSlugs: ["rentflow", "ruiru-titans"],
  },
  {
    slug: "ruiru-titans",
    name: "Ruiru Titans",
    shortTitle: "Cloud-Native Football Platform, GitOps & Observability Stack",
    tagline:
      "Production community football platform and multi-app Kubernetes (k3s) cluster running behind Cloudflare Full (strict) TLS, Traefik ingress, Argo CD GitOps auto-sync, and Prometheus/Blackbox/Grafana observability.",
    status: "Production",
    category: "Cloud-Native & DevOps",
    timeframe: "2026 – Present",
    audience: "Club organizers, captains, coaches, and 40–50 active community football players",
    featured: true,
    liveUrl: "https://www.ruirutitans.com",
    liveLabel: "ruirutitans.com",
    summaryPlain:
      "Ruiru Titans turns weekly community football fixtures into an organized competition platform with automated league tables, Golden Boot, assists, and weekly MVP leaderboards, category-based team generation, and an interactive digital pitch — hosted on a self-managed Kubernetes (k3s) cluster that also serves muiruri.top with Argo CD GitOps auto-sync, Cloudflare edge TLS, and Prometheus + Blackbox Exporter + Grafana email alerting.",
    problem:
      "Managing a 40–50 player recreational league across WhatsApp chats leads to disputed standings, unbalanced weekly teams, missing goal/assist stats, and manual table updates after every matchday — while hosting multiple web apps on separate cPanel/VPS plans adds unnecessary cost and operational toil.",
    constraints: [
      "Must host multiple isolated production workloads (ruirutitans.com, muiruri.top, Grafana, Argo CD) reliably on a single Linux VPS without managed cloud Kubernetes control-plane overhead.",
      "Deployments need zero manual SSH rollouts — every GitHub push should test, build, publish to GHCR, bump manifest image tags, and roll out cleanly via GitOps with automatic HTTPS.",
      "End-to-end observability and proactive downtime alerting (external HTTPS + internal service health probes) within a strict VPS RAM/disk budget.",
    ],
    myContribution: [
      "Designed and built the Django + React + MySQL competition and analytics engine (automated standings recalculation, leaderboards, category-based team balancing, interactive pitch).",
      "Engineered the multi-namespace Kubernetes (`k3s`) cluster on a Linux VPS with Cloudflare Full (strict) Origin TLS, Traefik host-based routing, persistent volumes, and nightly database backup CronJobs.",
      "Implemented full GitOps CI/CD: GitHub Actions tests and pushes versioned images to GHCR, bumps `k8s/` manifest tags automatically, and Argo CD (`selfHeal: true`, `prune: false`) syncs both `ruirutitans` and `portfolio` namespaces.",
      "Deployed a tuned Helm observability & centralized logging stack (`kube-prometheus-stack` + `prometheus-blackbox-exporter` + capped `Grafana Loki` & `Promtail` with 7d/3Gi retention), plus a shared multi-app AI Observability platform (`ServiceMonitor` auto-discovery, standardized `ai_*`/`mcp_*` Prometheus metrics, OpenTelemetry GenAI tracing, immutable `AIExecutionLog`, and CI golden eval gates).",
    ],
    solution: [
      "Automated league standings recalculation triggered from match results, eliminating manual spreadsheet updates.",
      "Dedicated Golden Boot, assists, and weekly MVP leaderboards plus category-based team generation for balanced matchdays.",
      "Interactive digital tactical pitch for visual lineup planning.",
      "Cloud-native GitOps pipeline: GitHub push → GitHub Actions CI & GHCR image push → automated manifest tag bump → Argo CD sync onto Kubernetes (`k3s`) behind Cloudflare Edge + Traefik TLS.",
      "Dedicated `monitoring` namespace running Prometheus, Blackbox Exporter, Grafana (`grafana.muiruri.top`) with Gmail SMTP alerting, capped Grafana Loki + Promtail centralized logging (`256Mi`/`96Mi` RAM caps, `7d`/`3Gi` retention), and a shared multi-app AI Observability dashboard & alert pack (`ai_*`/`mcp_*` metrics + OpenTelemetry tracing + CI golden evals).",
    ],
    architectureSummary:
      "Multi-namespace Kubernetes (`k3s`) platform on a single Linux VPS behind Cloudflare Edge (Full Strict Origin TLS) and Traefik host-based Ingress — running `ruirutitans` (Django/React/MySQL 8.0 + PVC), `portfolio` (Next.js static Nginx pods), `argocd` (GitOps auto-sync from GitHub Actions/GHCR), and `monitoring` (Prometheus, Blackbox Exporter, Grafana + Gmail SMTP alerting).",
    technicalDecisions: [
      {
        decision: "Multi-namespace Kubernetes (`k3s`) + Traefik + Cloudflare Origin TLS on a single VPS",
        rationale:
          "Delivers real Kubernetes orchestration, namespace isolation, rolling updates, and 15-year zero-maintenance Origin TLS across multiple domains (`ruirutitans.com`, `muiruri.top`, `grafana.muiruri.top`, `argocd.muiruri.top`) on one VPS IP at a fraction of managed EKS cost.",
      },
      {
        decision: "GitHub Actions CI → GHCR → Argo CD GitOps pull-based deployment",
        rationale:
          "Decouples build compute from the production VPS, keeps Git as the single source of truth for deployed image SHAs, and enables visual drift detection, self-healing, and one-click rollbacks.",
      },
      {
        decision: "Tuned Helm `kube-prometheus-stack` + Blackbox Exporter + Grafana Unified Alerting",
        rationale:
          "Disabling standalone Alertmanager and non-k3s control-plane scrapers while capping Prometheus TSDB retention keeps the full observability stack under ~700 MiB RAM while providing synthetic HTTPS uptime probes, node/cluster metrics, and Gmail SMTP alerts.",
      },
    ],
    reliabilityAndSecurity: [
      "End-to-end HTTPS with Cloudflare Edge proxy + 15-year Cloudflare Origin Certificates (`Full (strict)`) terminated at Traefik.",
      "Namespace isolation across `ruirutitans`, `portfolio`, `monitoring`, and `argocd`, with private GHCR `imagePullSecrets` and Kubernetes Secrets for credentials.",
      "Persistent volume backing for MySQL 8.0 state plus nightly Kubernetes backup CronJobs, and `prune: false` GitOps safety guards.",
      "Continuous 30s Blackbox Exporter HTTPS/health probes and Grafana Gmail SMTP alerts for downtime, disk, and memory thresholds.",
    ],
    outcomes: [
      {
        label: "Active community adoption",
        value: "40–50 active players",
        note: "Used live at ruirutitans.com for fixtures, standings, team generation, and leaderboards.",
      },
      {
        label: "GitOps & observability",
        value: "Argo CD + Prometheus",
        note: "Automated GitHub Actions → GHCR → Argo CD rollouts with Blackbox HTTPS probes and Grafana email alerts.",
      },
      {
        label: "Multi-app VPS efficiency",
        value: "4 namespaces / 1 VPS",
        note: "Hosts ruirutitans.com, muiruri.top, Grafana, and Argo CD behind one Traefik IP with ~2 GB RAM headroom.",
      },
    ],
    outcomeCaveat:
      "Single-VPS `k3s` deployment is intentionally sized for community and personal production workloads (not a multi-region HA cluster), balancing operational discipline, observability, and cost.",
    reflection: {
      challenge:
        "Fitting multi-app workloads, MySQL, Prometheus/Grafana, and Argo CD cleanly onto a single VPS while eliminating Traefik TLS redirect loops, Grafana startup CPU throttling, and placeholder image sync conflicts.",
      lesson:
        "Operating a real multi-namespace `k3s` cluster with GitOps and synthetic probes teaches far more about ingress, resource limits, liveness probes, and safe rollbacks than toy cluster tutorials.",
      nextStep:
        "Add Cloudflare Zero Trust Access in front of internal ops dashboards and automated off-host backup verification.",
    },
    stack: [
      "Python",
      "Django",
      "React",
      "MySQL",
      "Docker",
      "Kubernetes (k3s)",
      "Traefik",
      "Cloudflare",
      "Argo CD (GitOps)",
      "Helm",
      "Prometheus",
      "Blackbox Exporter",
      "Grafana",
      "Grafana Loki & Promtail",
      "OpenTelemetry",
      "GitHub Actions",
      "GHCR",
    ],
    coverImage: {
      src: "/images/projects/ruirutitans-architecture.jpg",
      alt: "Kubernetes (k3s) GitOps and Observability architecture diagram showing GitHub Actions, GHCR, Argo CD, Cloudflare Edge, Traefik, ruirutitans, portfolio, Prometheus, Blackbox Exporter, and Grafana",
      caption: "Multi-app Kubernetes (k3s) GitOps, Cloudflare TLS, and Prometheus/Blackbox/Grafana observability architecture.",
      kind: "architecture",
    },
    architectureDiagrams: [
      {
        src: "/images/projects/ruirutitans-architecture.jpg",
        alt: "Kubernetes (k3s) GitOps and Observability architecture diagram showing GitHub Actions, GHCR, Argo CD, Cloudflare Edge, Traefik, ruirutitans, portfolio, Prometheus, Blackbox Exporter, and Grafana",
        caption: "Production multi-namespace k3s platform powering ruirutitans.com and muiruri.top with Argo CD GitOps and Prometheus/Blackbox/Grafana monitoring.",
        kind: "architecture",
      },
      {
        src: "/images/projects/k3s-ai-observability-logging.jpg",
        alt: "Multi-App AI Observability and Capped Centralized Logging architecture diagram showing cross-namespace Prometheus ServiceMonitor auto-discovery, Promtail DaemonSet, Grafana Loki 7d/3Gi retention, OpenTelemetry tracing, and CI Golden Evals",
        caption: "Shared multi-app Kubernetes (k3s) AI observability & resource-capped Loki/Promtail centralized logging platform.",
        kind: "architecture",
      },
    ],
    screenshots: [
      {
        src: "/images/projects/ruirutitans-home.png",
        alt: "Ruiru Titans club portal homepage",
        caption: "Ruiru Titans public club portal.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/ruirutitans-table.png",
        alt: "Ruiru Titans live league standings and leaderboards",
        caption: "Automated league table and player performance leaderboards.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/k3s-argocd-topology.png",
        alt: "Argo CD live Kubernetes topology graph for Ruiru Titans showing ingress, backend, frontend, MySQL, and completed nightly backup pods",
        caption: "Argo CD GitOps live topology — ingress, backend/frontend services, MySQL, and completed nightly backup pods (edge IP masked).",
        kind: "screenshot",
      },
      {
        src: "/images/projects/k3s-grafana-ai-observability.png",
        alt: "Grafana Platform AI Agents and MCP Observability dashboard showing AI request rates, p50/p95 latency, deterministic grounding checks, tokens, fallbacks, and user feedback",
        caption: "Multi-app Grafana AI & MCP Observability dashboard tracking request rates, p50/p95 latency, deterministic grounding checks, and fallbacks.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/k3s-grafana-k8s-metrics.png",
        alt: "Grafana Kubernetes namespace resource monitoring dashboard for ruirutitans showing CPU utilisation, memory utilisation, and per-pod CPU quota",
        caption: "Live Kubernetes namespace resource monitoring in Grafana (CPU/memory utilisation and per-pod quota tracking).",
        kind: "screenshot",
      },
      {
        src: "/images/projects/k3s-loki-argocd-logs.png",
        alt: "Grafana Loki centralized log explorer streaming structured argocd-server gRPC logs",
        caption: "Centralized Grafana Loki + Promtail log aggregation streaming live Argo CD server events.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/k3s-loki-centralized-logs.png",
        alt: "Grafana Loki centralized log explorer showing structured log volume by severity level and 7-day retention enforcement",
        caption: "Capped Grafana Loki logging (7-day retention / 3Gi PVC / 256Mi RAM limit) with severity histograms and instant log filtering.",
        kind: "screenshot",
      },
    ],
    relatedSlugs: ["aws-cloud-iac-observability", "rentflow"],
  },
  {
    slug: "aws-cloud-iac-observability",
    name: "AWS Cloud Architecture, IaC & Observability",
    shortTitle: "High-Availability Multi-AZ Infrastructure & Monitoring Labs",
    tagline:
      "Focused AWS infrastructure proofs covering segmented VPCs via Terraform & CloudFormation, ALB + Multi-AZ Auto Scaling, Multi-AZ RDS failover, CloudWatch/SNS alerting, and Prometheus/Grafana observability.",
    status: "Infrastructure proof",
    category: "Cloud & IaC",
    timeframe: "2025",
    audience: "Cloud engineering teams, DevOps leads, and hiring managers evaluating AWS & IaC depth",
    featured: true,
    summaryPlain:
      "A suite of hands-on AWS infrastructure implementations built and stress-tested to validate production cloud patterns: reproducible VPC networking in Terraform and CloudFormation, private-subnet Auto Scaling behind an Application Load Balancer, Multi-AZ RDS automatic failover, and real-time CloudWatch/SNS + Prometheus/Grafana alerting.",
    problem:
      "Click-ops cloud setups are fragile, hard to audit, and fail silently under traffic spikes or Availability Zone outages. Production cloud engineering requires repeatable Infrastructure as Code, least-privilege network segmentation, and verified alerting before an incident happens.",
    constraints: [
      "Explicitly classified as Infrastructure Proofs (controlled cloud lab and load-test environments, not a customer-facing SaaS).",
      "Database tier must remain isolated in private subnets with zero public internet exposure.",
      "Scaling and alerting policies must be verified under controlled CPU stress testing rather than assumed to work.",
    ],
    myContribution: [
      "Authored reusable Terraform and AWS CloudFormation templates provisioning segmented VPCs (public/private subnets, Internet Gateway, route tables, least-privilege Security Groups).",
      "Built reusable AMIs, Launch Templates, an Application Load Balancer (ALB), and Multi-AZ Auto Scaling Groups in private subnets driven by CloudWatch CPU alarms.",
      "Integrated a Multi-AZ Amazon RDS MySQL instance with automatic failover and private-only EC2 security group access.",
      "Configured real-time EC2 CloudWatch dashboards, 60% CPU threshold alarms wired to Amazon SNS email notifications, and Prometheus/Grafana containerized observability.",
    ],
    solution: [
      "High-availability compute tier: ALB distributing traffic across private-subnet EC2 instances managed by Multi-AZ Auto Scaling Groups.",
      "Reproducible networking & data tier: Terraform and CloudFormation stacks provisioning isolated public/private subnets and Multi-AZ RDS MySQL.",
      "Verified observability: CloudWatch dashboards + 60% CPU SNS alert pipelines validated under controlled stress testing, alongside Prometheus & Grafana metrics stacks.",
    ],
    architectureSummary:
      "Segmented AWS VPC across multiple Availability Zones with public-subnet ALB, private-subnet EC2 Auto Scaling Groups, private Multi-AZ RDS MySQL, CloudWatch/SNS alerting, and Prometheus/Grafana observability.",
    technicalDecisions: [
      {
        decision: "Private subnets for application & database tiers behind a public ALB",
        rationale:
          "Reduces attack surface by ensuring EC2 compute nodes and RDS databases are unreachable directly from the public internet.",
      },
      {
        decision: "Declarative IaC in both Terraform and AWS CloudFormation",
        rationale:
          "Demonstrates portability between AWS-native stacks and cloud-agnostic Terraform workflows with repeatable teardown to control lab costs.",
      },
      {
        decision: "Controlled stress testing of scaling & SNS alerts",
        rationale:
          "Validates actual alarm thresholds (60% CPU), notification delivery, and Auto Scaling response rather than leaving alarms untested.",
      },
    ],
    reliabilityAndSecurity: [
      "Least-privilege Security Groups chaining ALB → EC2 → RDS without broad CIDR rules.",
      "Multi-AZ RDS MySQL automatic failover configuration.",
      "Validated 60% CPU CloudWatch alarms triggering Amazon SNS notifications under load.",
    ],
    outcomes: [
      {
        label: "High availability validation",
        value: "Verified under load",
        note: "Validated ALB traffic distribution and Multi-AZ Auto Scaling policies during controlled stress tests.",
      },
      {
        label: "Alerting verification",
        value: "60% CPU → SNS",
        note: "Confirmed real-time CloudWatch dashboard telemetry and SNS email alert delivery under stress.",
      },
      {
        label: "Certification alignment",
        value: "AWS SAA (2025)",
        note: "Applied hands-on alongside earning AWS Certified Solutions Architect – Associate.",
      },
    ],
    outcomeCaveat:
      "These are controlled infrastructure proof deployments built for architecture validation and AWS Solutions Architect mastery; they are intentionally labelled 'Infrastructure proof' rather than 'Production'.",
    reflection: {
      challenge:
        "Keeping security group chains, route tables, and NAT/IGW paths minimal while ensuring private EC2 instances can still emit CloudWatch telemetry cleanly.",
      lesson:
        "Testing failure and load paths deliberately exposes misconfigured health checks and alarm evaluation periods immediately.",
      nextStep:
        "Publish sanitized Terraform modules with automated `terraform validate` and policy checks in GitHub Actions.",
    },
    stack: [
      "AWS VPC",
      "EC2 & ALB",
      "Auto Scaling (ASG)",
      "Multi-AZ RDS",
      "Terraform",
      "CloudFormation",
      "CloudWatch & SNS",
      "Prometheus",
      "Grafana",
    ],
    coverImage: {
      src: "/images/badges/aws-saa.png",
      alt: "AWS Certified Solutions Architect Associate badge representing AWS cloud architecture and IaC work",
      caption: "AWS Solutions Architect – Associate & Infrastructure Proof suite.",
      kind: "architecture",
    },
    architectureDiagrams: [],
    screenshots: [],
    relatedSlugs: ["ruiru-titans", "rentflow"],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(slugs: string[]): ProjectCaseStudy[] {
  return slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((item): item is ProjectCaseStudy => Boolean(item));
}
