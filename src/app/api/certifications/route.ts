import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { certificationUpsertSchema } from "@/lib/security/validation";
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
  const certifications = await prisma.certification.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return NextResponse.json({ certifications });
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

  const parsed = certificationUpsertSchema.safeParse(body);
  if (!parsed.success) return zodErrorResponse(parsed.error);

  const item = await prisma.certification.create({
    data: {
      ...parsed.data,
      badgeSrc: parsed.data.badgeSrc || null,
    },
  });
  await recordAuditLog({
    actorEmail: auth.admin.email,
    action: "CREATE",
    entityType: "Certification",
    entityId: item.id,
    metadata: { name: item.name },
    ipAddress: getClientIp(request),
  });
  revalidatePortfolioPaths(revalidatePath);
  return NextResponse.json({ certification: item }, { status: 201 });
}
