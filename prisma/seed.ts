import { PrismaClient, Prisma } from "@prisma/client";
import { profile, experience, certifications } from "../src/data/profile";
import { projects } from "../src/data/projects";
import { articles } from "../src/data/articles";
import { capabilities } from "../src/data/capabilities";
import { hashPassword } from "../src/lib/security/password";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding portfolio PostgreSQL database...");

  // 1. Seed initial AdminUser from environment variables (never hardcoded)
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (adminEmail && adminPassword) {
    await prisma.adminUser.upsert({
      where: { email: adminEmail },
      update: {
        name: profile.fullName,
        passwordHash: hashPassword(adminPassword),
        active: true,
      },
      create: {
        email: adminEmail,
        name: profile.fullName,
        passwordHash: hashPassword(adminPassword),
        role: "ADMIN",
        active: true,
      },
    });
    console.log(`Admin user ensured: ${adminEmail}`);
  } else {
    console.log("Skipping AdminUser seed (ADMIN_EMAIL / ADMIN_PASSWORD not set).");
  }

  // 2. ProfileSettings (singleton)
  await prisma.profileSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      name: profile.name,
      fullName: profile.fullName,
      headline: profile.headline,
      subheadline: profile.subheadline,
      location: profile.location,
      availability: profile.availability,
      email: profile.email,
      githubUrl: profile.githubUrl,
      linkedinUrl: profile.linkedinUrl,
      cvPath: profile.cvPath,
      targetRoles: profile.targetRoles,
      bioParagraphs: profile.bioParagraphs,
      workingPrinciples: profile.workingPrinciples,
    },
  });

  // 3. Projects
  for (let i = 0; i < projects.length; i++) {
    const p = projects[i];
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        name: p.name,
        shortTitle: p.shortTitle,
        tagline: p.tagline,
        status: p.status,
        category: p.category,
        timeframe: p.timeframe,
        audience: p.audience,
        featured: p.featured,
        liveUrl: p.liveUrl ?? null,
        liveLabel: p.liveLabel ?? null,
        repoUrl: p.repoUrl ?? null,
        summaryPlain: p.summaryPlain,
        problem: p.problem,
        constraints: p.constraints,
        myContribution: p.myContribution,
        solution: p.solution,
        architectureSummary: p.architectureSummary,
        technicalDecisions: p.technicalDecisions,
        aiAndIntegrations: p.aiAndIntegrations
          ? (p.aiAndIntegrations as unknown as Prisma.InputJsonValue)
          : Prisma.JsonNull,
        reliabilityAndSecurity: p.reliabilityAndSecurity,
        outcomes: p.outcomes as unknown as Prisma.InputJsonValue,
        outcomeCaveat: p.outcomeCaveat ?? null,
        reflection: p.reflection,
        stack: p.stack,
        coverImage: p.coverImage as unknown as Prisma.InputJsonValue,
        architectureDiagrams: p.architectureDiagrams as unknown as Prisma.InputJsonValue,
        screenshots: p.screenshots as unknown as Prisma.InputJsonValue,
        useCustomArchitectureDiagram: p.useCustomArchitectureDiagram ?? null,
        relatedSlugs: p.relatedSlugs,
        sortOrder: i,
      },
    });
  }

  // 4. Articles
  for (let i = 0; i < articles.length; i++) {
    const a = articles[i];
    await prisma.article.upsert({
      where: { slug: a.id },
      update: {},
      create: {
        slug: a.id,
        title: a.title,
        platform: a.platform,
        url: a.url,
        publishedDate: a.publishedDate,
        readTime: a.readTime ?? null,
        summary: a.summary ?? null,
        tags: a.tags ?? [],
        sections: a.sections
          ? (a.sections as unknown as Prisma.InputJsonValue)
          : Prisma.JsonNull,
        published: true,
        sortOrder: i,
      },
    });
  }

  // 5. Capabilities
  for (let i = 0; i < capabilities.length; i++) {
    const c = capabilities[i];
    await prisma.capability.upsert({
      where: { slug: c.id },
      update: {},
      create: {
        slug: c.id,
        title: c.title,
        summary: c.summary,
        businessValue: c.businessValue,
        evidenceProjects: c.evidenceProjects,
        technologies: c.technologies,
        sortOrder: i,
      },
    });
  }

  // 6. Experience (only seed if empty to keep idempotent)
  const expCount = await prisma.experience.count();
  if (expCount === 0) {
    for (let i = 0; i < experience.length; i++) {
      const e = experience[i];
      await prisma.experience.create({
        data: {
          role: e.role,
          organization: e.organization,
          period: e.period,
          summary: e.summary,
          highlights: e.highlights,
          sortOrder: i,
        },
      });
    }
  }

  // 7. Certifications (only seed if empty)
  const certCount = await prisma.certification.count();
  if (certCount === 0) {
    for (let i = 0; i < certifications.length; i++) {
      const cert = certifications[i];
      await prisma.certification.create({
        data: {
          name: cert.name,
          issuer: cert.issuer,
          year: cert.year,
          badgeSrc: cert.badgeSrc ?? null,
          focus: cert.focus,
          sortOrder: i,
        },
      });
    }
  }

  console.log("Portfolio database seeding complete.");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
