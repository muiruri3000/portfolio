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

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const project = await prisma.project.findFirst({
    where: { OR: [{ id }, { slug: id }] },
  });
  if (!project) return jsonError("Project not found.", 404);
  return NextResponse.json({ project });
}

export async function PUT(request: Request, context: RouteContext) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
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
    const project = await prisma.project.update({
      where: { id },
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
      action: "UPDATE",
      entityType: "Project",
      entityId: project.id,
      metadata: { slug: project.slug },
      ipAddress: getClientIp(request),
    });

    revalidatePortfolioPaths(revalidatePath, [
      `/projects/${project.slug}`,
      `/projects/${project.slug}/`,
    ]);
    return NextResponse.json({ project });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2025") return jsonError("Project not found.", 404);
      if (err.code === "P2002") return jsonError("Slug already in use.", 409);
    }
    return jsonError("Failed to update project.", 500);
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  try {
    const deleted = await prisma.project.delete({ where: { id } });
    await recordAuditLog({
      actorEmail: auth.admin.email,
      action: "DELETE",
      entityType: "Project",
      entityId: id,
      metadata: { slug: deleted.slug },
      ipAddress: getClientIp(request),
    });
    revalidatePortfolioPaths(revalidatePath, [
      `/projects/${deleted.slug}`,
      `/projects/${deleted.slug}/`,
    ]);
    return NextResponse.json({ deleted: true });
  } catch {
    return jsonError("Project not found.", 404);
  }
}
