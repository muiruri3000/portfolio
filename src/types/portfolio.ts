export type ProjectStatus =
  | "Production"
  | "Pilot"
  | "Prototype"
  | "Learning project"
  | "Infrastructure proof"
  | "Planned";

export type ProjectCategory =
  | "Multi-Tenant SaaS & AI"
  | "Commerce & Operations"
  | "Cloud-Native & DevOps"
  | "Cloud & IaC";

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  kind: "architecture" | "screenshot";
}

export interface ProjectOutcome {
  label: string;
  value: string;
  note?: string;
}

export interface ProjectCaseStudy {
  slug: string;
  name: string;
  shortTitle: string;
  tagline: string;
  status: ProjectStatus;
  category: ProjectCategory;
  timeframe: string;
  audience: string;
  featured: boolean;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  summaryPlain: string;
  problem: string;
  constraints: string[];
  myContribution: string[];
  solution: string[];
  architectureSummary: string;
  technicalDecisions: {
    decision: string;
    rationale: string;
  }[];
  aiAndIntegrations?: {
    dataScope: string;
    toolsAndApis: string;
    accessControl: string;
    guardrails: string;
    humanInTheLoop: string;
  };
  reliabilityAndSecurity: string[];
  outcomes: ProjectOutcome[];
  outcomeCaveat: string;
  reflection: {
    challenge: string;
    lesson: string;
    nextStep: string;
  };
  stack: string[];
  coverImage: ProjectImage;
  architectureDiagrams: ProjectImage[];
  screenshots: ProjectImage[];
  useCustomArchitectureDiagram?: "cleahub";
  relatedSlugs: string[];
}

export interface CapabilityItem {
  id: string;
  title: string;
  summary: string;
  businessValue: string;
  evidenceProjects: {
    name: string;
    slug: string;
    proof: string;
  }[];
  technologies: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
  badgeSrc?: string;
  focus: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface AudiencePathway {
  id: "hire" | "partner" | "build";
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
}

export type ArticlePlatform =
  | "Engineering Note"
  | "LinkedIn"
  | "Medium"
  | "Dev.to"
  | "Substack"
  | "Hashnode"
  | "External";

export interface ArticleImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs?: string[];
  bullets?: { label?: string; text: string }[];
  code?: {
    filename?: string;
    content: string;
  };
  images?: ArticleImage[];
  callout?: string;
  links?: { label: string; href: string; note?: string }[];
}

export interface ExternalArticle {
  id: string;
  title: string;
  platform: ArticlePlatform;
  url: string;
  publishedDate: string;
  readTime?: string;
  summary?: string;
  tags?: string[];
  sections?: ArticleSection[];
  paginated?: boolean;
}
