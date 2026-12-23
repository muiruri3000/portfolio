import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { experienceUpsertSchema } from "@/lib/security/validation";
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

  const parsed = experienceUpsertSchema.safeParse(body);
  if (!parsed.success) return zodErrorResponse(parsed.error);

  try {
    const item = await prisma.experience.update({
      where: { id },
      data: parsed.data,
    });
    await recordAuditLog({
      actorEmail: auth.admin.email,
      action: "UPDATE",
      entityType: "Experience",
      entityId: item.id,
      ipAddress: getClientIp(request),
    });
    revalidatePortfolioPaths(revalidatePath);
    return NextResponse.json({ experience: item });
  } catch {
    return jsonError("Experience entry not found.", 404);
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  try {
    await prisma.experience.delete({ where: { id } });
    await recordAuditLog({
      actorEmail: auth.admin.email,
      action: "DELETE",
      entityType: "Experience",
      entityId: id,
      ipAddress: getClientIp(request),
    });
    revalidatePortfolioPaths(revalidatePath);
    return NextResponse.json({ deleted: true });
  } catch {
    return jsonError("Experience entry not found.", 404);
  }
}
