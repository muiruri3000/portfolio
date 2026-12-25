import type {
  AudiencePathway,
  CertificationItem,
  EducationItem,
  ExperienceItem,
} from "@/types/portfolio";

export const profile = {
  name: "Joseph Muiruri",
  fullName: "Joseph Mwangi Muiruri",
  headline: "Backend, Cloud & AI Systems Engineer",
  subheadline:
    "I design, containerize, and operate production business systems — combining Python/Django engineering, governed AI (MCP), payment automation, AWS cloud architecture, and Kubernetes to solve real operational problems.",
  location: "Nairobi, Kenya",
  availability: "Available for Full-Time Roles (On-Site, Hybrid & Remote) & Technical Consulting",
  email: "joseph.m.muiruri094@gmail.com",
  githubUrl: "https://github.com/muiruri3000",
  linkedinUrl: "https://www.linkedin.com/in/muiruri-joseph-a7190b60",
  cvPath: "/docs/Joseph_Muiruri_CV.pdf",
  targetRoles: [
    "Backend Engineer (Python / Django)",
    "Cloud & Solutions Architect (AWS)",
    "DevOps / Platform Engineer (Docker / Kubernetes)",
    "AI Systems & MCP Integration Engineer",
  ],
  bioParagraphs: [
    "I am an AWS Certified Solutions Architect and Backend/Cloud Engineer with a BSc in Computer Science and hands-on experience designing, containerizing, and operating production web, financial, and AI-assisted systems.",
    "Most of the software I build starts from real operational bottlenecks: reconciling mobile money and bank payments into double-entry ledgers, automating arrears reminders and verifiable PDF receipts, enforcing strict multi-tenant data isolation, and wiring governed AI assistants that check live ledger snapshots before answering.",
    "Across both product engineering and infrastructure delivery, I focus on systems that are straightforward to operate, inspectable in production, and maintainable by the next engineer.",
  ],
  workingPrinciples: [
    {
      title: "Operational reality first",
      detail:
        "Design around actual workflows, accounting rules, and failure modes rather than generic software abstractions.",
    },
    {
      title: "Governed AI, never blind automation",
      detail:
        "Scope AI tool calls to verified tenant permissions, ground financial numbers against deterministic ledger queries, and keep humans in control of state-changing decisions.",
    },
    {
      title: "Boring, observable infrastructure",
      detail:
        "Prefer reproducible Infrastructure as Code, automated CI/CD, least-privilege access, and clear metrics/alerting over ad-hoc server setup.",
    },
  ],
};

export const audiencePathways: AudiencePathway[] = [
  {
    id: "hire",
    eyebrow: "For Employers & Recruiters",
    title: "Hire me for backend, cloud, or DevOps roles",
    description:
      "Production Python/Django engineering, AWS Solutions Architecture, Kubernetes deployments, CI/CD pipelines, and governed AI integrations — delivered end-to-end with clear operational ownership.",
    highlights: [
      "3 production platforms + AWS IaC & observability portfolio",
      "AWS Certified Solutions Architect – Associate & LFS158",
      "Clear ownership from data model to production operations",
    ],
    ctaLabel: "View profile & CV",
    ctaHref: "/about/",
  },
  {
    id: "partner",
    eyebrow: "For Technology Partners",
    title: "Collaborate on architecture & AI integrations",
    description:
      "Looking for a reliable technical partner on multi-tenant Django backends, Model Context Protocol (MCP) tool gateways, payment APIs (M-Pesa / bank reconciliation), or AWS/Kubernetes delivery.",
    highlights: [
      "Zero-trust multi-tenant scoping & audit-logged MCP servers",
      "Clean REST API contracts and modular frontend handoffs",
      "Documented architecture diagrams and reproducible deployments",
    ],
    ctaLabel: "Inspect architecture & capabilities",
    ctaHref: "/capabilities/",
  },
  {
    id: "build",
    eyebrow: "For Business Owners & Clients",
    title: "Build a practical system for your operations",
    description:
      "Replace scattered spreadsheets and manual reconciliation with tailored web applications for property management, retail/POS, service operations, automated SMS/PDF receipting, and reporting.",
    highlights: [
      "Proven double-entry ledger and payment reconciliation workflows",
      "Plain-language discovery, staged prototypes, and handover",
      "Built for mobile-first teams and low-friction daily operations",
    ],
    ctaLabel: "Discuss your project",
    ctaHref: "/contact/?intent=client",
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Operations Manager & Systems Builder",
    organization: "Kimangi Enterprises",
    period: "2020 – Present",
    summary:
      "Led property-management operations and engineered RentFlow in production to digitise billing, payment reconciliation, arrears follow-up, and stakeholder reporting.",
    highlights: [
      "Designed, built, and rolled out RentFlow in production, improving timely rent collection by 35% and reducing manual administrative overhead by >70%.",
      "Maintained rental occupancy above 91% and achieved 112% of expected monthly rent collections (including arrears recovery) through automated tracking, escalation workflows, and structured stakeholder reporting.",
      "Executed debt recovery and tenancy compliance procedures in full alignment with legal frameworks and due process.",
    ],
  },
  {
    role: "Founder, Network Admin & Desktop Support",
    organization: "Telmac Solutions",
    period: "2020 – 2023",
    summary:
      "Founded and operated a local networking and IT services business serving commercial and residential clients.",
    highlights: [
      "Designed, deployed, and maintained secure LAN infrastructure and internet distribution for local business and residential clients, growing operations to KES 50,000+ monthly net profit.",
      "Delivered Linux and Windows troubleshooting, hardware/software configuration, and technical support for high-volume digital government services.",
    ],
  },
  {
    role: "IT Intern",
    organization: "KASNEB",
    period: "2018",
    summary:
      "Supported enterprise IT operations, relational database maintenance, and end-user technical support.",
    highlights: [
      "Supported relational database design and maintenance, network optimization and troubleshooting, hardware/software rollouts, and multi-channel end-user IT support.",
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    name: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    year: "2025",
    badgeSrc: "/images/badges/aws-saa.png",
    focus: "High-availability VPC design, Multi-AZ RDS, IAM, ALB/ASG, and cost-aware AWS architecture.",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2025",
    badgeSrc: "/images/badges/aws-ccp.png",
    focus: "Core AWS services, cloud security shared responsibility model, and billing/governance fundamentals.",
  },
  {
    name: "Agentic AI: POC to Production on AWS",
    issuer: "BeSA",
    year: "2026",
    focus: "Designing, governing, and operationalizing agentic AI workflows and tool integrations on AWS.",
  },
  {
    name: "Introduction to Kubernetes (LFS158)",
    issuer: "The Linux Foundation",
    year: "2025",
    badgeSrc: "/images/badges/lfs158-kubernetes.png",
    focus: "Container orchestration, cluster architecture, workloads, networking, ingress, and persistent storage.",
  },
  {
    name: "Huawei Certified Network Associate (HCNA)",
    issuer: "Huawei",
    year: "2019",
    focus: "IP routing, switching, LAN/WAN fundamentals, and network security troubleshooting.",
  },
];

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "Africa Nazarene University",
    period: "2014 – 2018",
  },
  {
    degree: "Diploma in Information Communication Technology",
    institution: "KASNEB",
    period: "2012 – 2014",
  },
];
