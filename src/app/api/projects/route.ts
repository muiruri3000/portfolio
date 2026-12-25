import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { projectUpsertSchema } from "@/lib/security/validation";
import {
  jsonError,
  requireAdmin,
  revalidatePortfolioPaths,
  zodErrorResponse,
} from "@/lib/security/api-helpers";
import { recordAuditLog } from "@/lib/security/audit";
import { getClientIp } from "@/lib/security/rate-limit";

export const dynamic = "force-dynamic";

export async function GET() {
  const projects = await prisma.project.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid JSON body.", 400);
  }

  const parsed = projectUpsertSchema.safeParse(body);
  if (!parsed.success) return zodErrorResponse(parsed.error);

  try {
    const data = parsed.data;
    const project = await prisma.project.create({
      data: {
        slug: data.slug,
        name: data.name,
        shortTitle: data.shortTitle,
        tagline: data.tagline,
        status: data.status,
        category: data.category,
        timeframe: data.timeframe,
        audience: data.audience,
        featured: data.featured,
        liveUrl: data.liveUrl || null,
        liveLabel: data.liveLabel || null,
        repoUrl: data.repoUrl || null,
        summaryPlain: data.summaryPlain,
        problem: data.problem,
        constraints: data.constraints,
        myContribution: data.myContribution,
        solution: data.solution,
        architectureSummary: data.architectureSummary,
        technicalDecisions: data.technicalDecisions,
        aiAndIntegrations: data.aiAndIntegrations
          ? (data.aiAndIntegrations as Prisma.InputJsonValue)
          : Prisma.JsonNull,
        reliabilityAndSecurity: data.reliabilityAndSecurity,
        outcomes: data.outcomes,
        outcomeCaveat: data.outcomeCaveat || null,
        reflection: data.reflection,
        stack: data.stack,
        coverImage: data.coverImage,
        architectureDiagrams: data.architectureDiagrams,
        screenshots: data.screenshots,
        useCustomArchitectureDiagram: data.useCustomArchitectureDiagram || null,
        relatedSlugs: data.relatedSlugs,
        sortOrder: data.sortOrder,
      },
    });

    await recordAuditLog({
      actorEmail: auth.admin.email,
      action: "CREATE",
      entityType: "Project",
      entityId: project.id,
      metadata: { slug: project.slug, name: project.name },
      ipAddress: getClientIp(request),
    });

    revalidatePortfolioPaths(revalidatePath, [
      `/projects/${project.slug}`,
      `/projects/${project.slug}/`,
    ]);
    return NextResponse.json({ project }, { status: 201 });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return jsonError("A project with that slug already exists.", 409);
    }
    return jsonError("Failed to create project.", 500);
  }
}
