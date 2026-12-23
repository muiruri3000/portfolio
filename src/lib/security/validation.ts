import { z } from "zod";

const safeUrlSchema = z
  .string()
  .trim()
  .refine(
    (val) =>
      val === "" ||
      val.startsWith("/") ||
      val.startsWith("https://") ||
      val.startsWith("http://"),
    { message: "URL must start with https://, http://, or /" }
  );

export const loginSchema = z.object({
  email: z.string().trim().email("Valid email is required").max(160),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
});

export const contactInquiryCreateSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(120),
  email: z.string().trim().email("Valid email is required").max(160),
  organization: z.string().trim().max(160).optional().default(""),
  intent: z.enum(["hire", "partner", "client", "general"]).default("general"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(4000),
});

export const contactInquiryUpdateSchema = z.object({
  status: z.enum(["NEW", "READ", "REPLIED", "ARCHIVED"]).optional(),
  notes: z.string().trim().max(2000).optional(),
});

export const profileUpdateSchema = z.object({
  name: z.string().trim().min(2).max(120),
  fullName: z.string().trim().min(2).max(160),
  headline: z.string().trim().min(4).max(200),
  subheadline: z.string().trim().min(10).max(600),
  location: z.string().trim().min(2).max(120),
  availability: z.string().trim().min(2).max(240),
  email: z.string().trim().email().max(160),
  githubUrl: safeUrlSchema,
  linkedinUrl: safeUrlSchema,
  cvPath: safeUrlSchema,
  targetRoles: z.array(z.string().trim().min(1).max(120)).max(12),
  bioParagraphs: z.array(z.string().trim().min(1).max(1000)).max(10),
  workingPrinciples: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(120),
        detail: z.string().trim().min(1).max(500),
      })
    )
    .max(10),
});

export const projectUpsertSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with hyphens"),
  name: z.string().trim().min(2).max(140),
  shortTitle: z.string().trim().min(2).max(200),
  tagline: z.string().trim().min(5).max(400),
  status: z.enum(["Production", "Infrastructure Proof"]),
  category: z.enum([
    "Multi-Tenant SaaS & AI",
    "Cloud-Native & DevOps",
    "AWS Infrastructure & IaC",
  ]),
  timeframe: z.string().trim().min(2).max(80),
  audience: z.string().trim().min(2).max(240),
  featured: z.boolean().default(false),
  liveUrl: safeUrlSchema.optional().nullable(),
  liveLabel: z.string().trim().max(120).optional().nullable(),
  repoUrl: safeUrlSchema.optional().nullable(),
  summaryPlain: z.string().trim().min(10).max(2000),
  problem: z.string().trim().min(10).max(2000),
  constraints: z.array(z.string().trim().min(1).max(500)).default([]),
  myContribution: z.array(z.string().trim().min(1).max(600)).default([]),
  solution: z.array(z.string().trim().min(1).max(600)).default([]),
  architectureSummary: z.string().trim().min(10).max(1500),
  technicalDecisions: z
    .array(
      z.object({
        decision: z.string().trim().min(1).max(240),
        rationale: z.string().trim().min(1).max(800),
      })
    )
    .default([]),
  aiAndIntegrations: z
    .object({
      dataScope: z.string().trim().max(600),
      toolsAndApis: z.string().trim().max(600),
      accessControl: z.string().trim().max(600),
      guardrails: z.string().trim().max(600),
      humanInTheLoop: z.string().trim().max(600),
    })
    .optional()
    .nullable(),
  reliabilityAndSecurity: z.array(z.string().trim().min(1).max(500)).default([]),
  outcomes: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(120),
        value: z.string().trim().min(1).max(80),
        note: z.string().trim().min(1).max(400),
      })
    )
    .default([]),
  outcomeCaveat: z.string().trim().max(500).optional().nullable(),
  reflection: z.object({
    challenge: z.string().trim().min(1).max(600),
    lesson: z.string().trim().min(1).max(600),
    nextStep: z.string().trim().min(1).max(600),
  }),
  stack: z.array(z.string().trim().min(1).max(80)).default([]),
  coverImage: z.object({
    src: safeUrlSchema,
    alt: z.string().trim().min(1).max(300),
    caption: z.string().trim().min(1).max(300),
    kind: z.enum(["architecture", "screenshot"]),
  }),
  architectureDiagrams: z
    .array(
      z.object({
        src: safeUrlSchema,
        alt: z.string().trim().min(1).max(300),
        caption: z.string().trim().min(1).max(300),
        kind: z.enum(["architecture", "screenshot"]),
      })
    )
    .default([]),
  screenshots: z
    .array(
      z.object({
        src: safeUrlSchema,
        alt: z.string().trim().min(1).max(300),
        caption: z.string().trim().min(1).max(300),
        kind: z.enum(["architecture", "screenshot"]),
      })
    )
    .default([]),
  useCustomArchitectureDiagram: z.enum(["cleahub"]).optional().nullable(),
  relatedSlugs: z.array(z.string().trim().min(1).max(100)).default([]),
  sortOrder: z.number().int().min(0).max(999).default(0),
});

export const articleSectionSchema = z.object({
  heading: z.string().trim().min(1).max(200),
  paragraphs: z.array(z.string().trim().min(1).max(3000)).optional(),
  bullets: z
    .array(
      z.object({
        label: z.string().trim().max(200).optional(),
        text: z.string().trim().min(1).max(1500),
      })
    )
    .optional(),
  code: z
    .object({
      filename: z.string().trim().max(120).optional(),
      content: z.string().min(1).max(10000),
    })
    .optional(),
  images: z
    .array(
      z.object({
        src: safeUrlSchema,
        alt: z.string().trim().min(1).max(300),
        caption: z.string().trim().max(400).optional(),
      })
    )
    .optional(),
  callout: z.string().trim().max(1000).optional(),
});

export const articleUpsertSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with hyphens"),
  title: z.string().trim().min(3).max(240),
  platform: z
    .enum([
      "Engineering Note",
      "LinkedIn",
      "Medium",
      "Dev.to",
      "Substack",
      "Hashnode",
      "External",
    ])
    .default("Engineering Note"),
  url: safeUrlSchema,
  publishedDate: z.string().trim().min(2).max(40),
  readTime: z.string().trim().max(40).optional().nullable(),
  summary: z.string().trim().max(1000).optional().nullable(),
  tags: z.array(z.string().trim().min(1).max(60)).default([]),
  sections: z.array(articleSectionSchema).optional().nullable(),
  published: z.boolean().default(true),
  sortOrder: z.number().int().min(0).max(999).default(0),
});

export const capabilityUpsertSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with hyphens"),
  title: z.string().trim().min(2).max(160),
  summary: z.string().trim().min(10).max(1000),
  businessValue: z.string().trim().min(10).max(1000),
  evidenceProjects: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(120),
        slug: z.string().trim().min(1).max(100),
        proof: z.string().trim().min(1).max(400),
      })
    )
    .default([]),
  technologies: z.array(z.string().trim().min(1).max(80)).default([]),
  sortOrder: z.number().int().min(0).max(999).default(0),
});

export const experienceUpsertSchema = z.object({
  role: z.string().trim().min(2).max(160),
  organization: z.string().trim().min(2).max(160),
  period: z.string().trim().min(2).max(80),
  summary: z.string().trim().min(5).max(1000),
  highlights: z.array(z.string().trim().min(1).max(600)).default([]),
  sortOrder: z.number().int().min(0).max(999).default(0),
});

export const certificationUpsertSchema = z.object({
  name: z.string().trim().min(2).max(180),
  issuer: z.string().trim().min(2).max(140),
  year: z.string().trim().min(4).max(20),
  badgeSrc: safeUrlSchema.optional().nullable(),
  focus: z.string().trim().min(5).max(500),
  sortOrder: z.number().int().min(0).max(999).default(0),
});
