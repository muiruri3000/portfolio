import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactInquiryUpdateSchema } from "@/lib/security/validation";
import {
  jsonError,
  requireAdmin,
  zodErrorResponse,
} from "@/lib/security/api-helpers";
import { recordAuditLog } from "@/lib/security/audit";
import { getClientIp } from "@/lib/security/rate-limit";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid JSON body.", 400);
  }

  const parsed = contactInquiryUpdateSchema.safeParse(body);
  if (!parsed.success) return zodErrorResponse(parsed.error);

  try {
    const inquiry = await prisma.contactInquiry.update({
      where: { id },
      data: {
        ...(parsed.data.status !== undefined ? { status: parsed.data.status } : {}),
        ...(parsed.data.notes !== undefined ? { notes: parsed.data.notes } : {}),
      },
    });

    await recordAuditLog({
      actorEmail: auth.admin.email,
      action: "UPDATE",
      entityType: "ContactInquiry",
      entityId: inquiry.id,
      metadata: { status: inquiry.status },
      ipAddress: getClientIp(request),
    });

    return NextResponse.json({ inquiry });
  } catch {
    return jsonError("Inquiry not found.", 404);
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  try {
    await prisma.contactInquiry.delete({ where: { id } });
    await recordAuditLog({
      actorEmail: auth.admin.email,
      action: "DELETE",
      entityType: "ContactInquiry",
      entityId: id,
      ipAddress: getClientIp(request),
    });
    return NextResponse.json({ deleted: true });
  } catch {
    return jsonError("Inquiry not found.", 404);
  }
}
