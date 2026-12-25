import { randomBytes, scryptSync } from "crypto";
import { existsSync, readFileSync } from "fs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function hashPassword(password) {
  if (!password || password.length < 8) {
    throw new Error("ADMIN_PASSWORD must be at least 8 characters long.");
  }
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

async function main() {
  // 1. Apply idempotent schema DDL from prisma/init.sql if present in container
  if (existsSync("./prisma/init.sql")) {
    const sql = readFileSync("./prisma/init.sql", "utf8");
    const statements = sql
      .split(";")
      .map((s) => s.trim())
      .filter((s) => (s.length > 0 && !s.startsWith("--")) || s.includes("CREATE "));

    for (const stmt of statements) {
      const cleaned = stmt
        .split("\n")
        .filter((line) => !line.trim().startsWith("--"))
        .join("\n")
        .trim();
      if (!cleaned) continue;
      await prisma.$executeRawUnsafe(cleaned);
    }
    console.log("Schema tables ensured via prisma/init.sql.");
  }

  // 2. Ensure AdminUser from environment variables
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD environment variables must be set.");
  }

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {
      name: "Joseph Mwangi Muiruri",
      passwordHash: hashPassword(adminPassword),
      role: "ADMIN",
      active: true,
    },
    create: {
      email: adminEmail,
      name: "Joseph Mwangi Muiruri",
      passwordHash: hashPassword(adminPassword),
      role: "ADMIN",
      active: true,
    },
  });
  console.log(`Admin user ready: ${adminEmail}`);

  // 3. Ensure default ProfileSettings row
  await prisma.profileSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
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
      ],
      workingPrinciples: [
        {
          title: "Operational reality first",
          detail: "Design around actual workflows, accounting rules, and failure modes.",
        },
      ],
    },
  });

  console.log("Portfolio database initialization & admin seeding complete.");
}

main()
  .catch((err) => {
    console.error("Init/seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
