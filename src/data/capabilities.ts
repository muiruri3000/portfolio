import type { CapabilityItem } from "@/types/portfolio";

export const capabilities: CapabilityItem[] = [
  {
    id: "fullstack-backend",
    title: "Multi-Tenant Backend & Full-Stack Engineering",
    summary:
      "Designing maintainable Python/Django REST APIs, PostgreSQL data models, double-entry accounting ledgers, and modular React/TypeScript frontends.",
    businessValue:
      "Turns messy manual operations into auditable, role-controlled web applications that teams can use on desktop or mobile.",
    evidenceProjects: [
      {
        name: "RentFlow",
        slug: "rentflow",
        proof: "Multi-tenant property operations, double-entry ledger, and React SPA in production.",
      },
      {
        name: "CleaHub",
        slug: "cleahub",
        proof: "Configurable Repairs, Retail/POS, and Boda Boda platform with SimpleJWT, RBAC, and PWA.",
      },
    ],
    technologies: ["Python", "Django", "Django REST Framework", "React", "TypeScript", "PostgreSQL", "MySQL"],
  },
  {
    id: "governed-ai-mcp",
    title: "Governed AI Integration & Model Context Protocol (MCP)",
    summary:
      "Building tool-enabled AI assistants over real business data using MCP servers, tenant-scoped authorization, and deterministic financial grounding.",
    businessValue:
      "Lets decision-makers ask natural-language questions about operations and finances without risking cross-tenant leaks or hallucinated numbers.",
    evidenceProjects: [
      {
        name: "RentFlow",
        slug: "rentflow",
        proof: "In-process MCP server, HMAC actor tokens, Claude Desktop stdio bridge, and ledger grounding.",
      },
      {
        name: "CleaHub",
        slug: "cleahub",
        proof: "Streamable HTTP MCP gateway (`/api/mcp/`), scoped API keys, and Gemini assistant orchestration.",
      },
    ],
    technologies: ["Model Context Protocol (MCP)", "LLM APIs", "Gemini API", "Deterministic Grounding", "HMAC Auth", "OpenTelemetry GenAI", "AI Golden Evals"],
  },
  {
    id: "payments-automation",
    title: "Payment APIs & Operational Workflow Automation",
    summary:
      "Integrating local payment rails (M-Pesa C2B, KCB Bank Till), cron-scheduled SMS pipelines, and verifiable PDF receipt generation.",
    businessValue:
      "Eliminates manual payment matching, speeds up cash collection, and gives customers immediate proof of payment.",
    evidenceProjects: [
      {
        name: "RentFlow",
        slug: "rentflow",
        proof: "Automated M-Pesa/KCB reconciliation + SMS PDF receipt links (+35% timely collection, >70% admin reduction).",
      },
    ],
    technologies: ["M-Pesa C2B", "KCB Bank Till", "Cron Automation", "SMS Gateways", "PDF Generation"],
  },
  {
    id: "cloud-devops-k8s",
    title: "AWS Cloud Architecture, Kubernetes GitOps & Observability",
    summary:
      "Provisioning secure AWS environments with Terraform and CloudFormation, operating multi-app Kubernetes (`k3s`) clusters with Argo CD GitOps, Helm, Traefik, Cloudflare TLS, and full-pillar observability (Prometheus, Grafana, Blackbox Exporter, capped Loki/Promtail logging, and OpenTelemetry).",
    businessValue:
      "Provides predictable zero-downtime deployments, namespace isolation, instant rollbacks, centralized log/metric/trace visibility, and proactive downtime and AI-grounding alerts.",
    evidenceProjects: [
      {
        name: "Ruiru Titans",
        slug: "ruiru-titans",
        proof: "Multi-namespace k3s cluster (`ruirutitans.com` + `muiruri.top`) with Argo CD GitOps, Cloudflare Full (strict) TLS, Prometheus/Blackbox/Loki/Grafana alerting, and plug-and-play multi-app AI observability.",
      },
      {
        name: "AWS Cloud, IaC & Observability",
        slug: "aws-cloud-iac-observability",
        proof: "Multi-AZ VPC/ALB/ASG/RDS in Terraform & CloudFormation with CloudWatch/SNS and Prometheus/Grafana.",
      },
    ],
    technologies: ["AWS (EC2, RDS, VPC, ALB, ASG)", "Terraform", "CloudFormation", "Docker", "Kubernetes (k3s)", "Helm", "Argo CD (GitOps)", "GitHub Actions", "Traefik & Cloudflare", "Prometheus, Loki & Grafana", "OpenTelemetry"],
  },
];

export const engagementProcess = [
  {
    step: "01",
    title: "Discovery & Workflow Mapping",
    description:
      "Map your actual business rules, edge cases, user roles, and accounting or integration requirements in plain language.",
  },
  {
    step: "02",
    title: "Architecture & Scoped Prototype",
    description:
      "Define clean system boundaries, data models, and a working clickable or functional slice so we validate assumptions early.",
  },
  {
    step: "03",
    title: "Iterative Engineering & Verification",
    description:
      "Build modular backend, frontend, and integration layers with automated tests, clear security boundaries, and staging reviews.",
  },
  {
    step: "04",
    title: "Production Rollout & Handover",
    description:
      "Deploy with reproducible CI/CD, operational documentation, and practical handover so your team can run the system confidently.",
  },
];
