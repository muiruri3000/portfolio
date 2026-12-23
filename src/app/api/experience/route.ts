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

export const dynamic = "force-dynamic";

export async function GET() {
  const experience = await prisma.experience.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return NextResponse.json({ experience });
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

  const parsed = experienceUpsertSchema.safeParse(body);
  if (!parsed.success) return zodErrorResponse(parsed.error);

  const item = await prisma.experience.create({ data: parsed.data });
  await recordAuditLog({
    actorEmail: auth.admin.email,
    action: "CREATE",
    entityType: "Experience",
    entityId: item.id,
    metadata: { role: item.role, organization: item.organization },
    ipAddress: getClientIp(request),
  });
  revalidatePortfolioPaths(revalidatePath);
  return NextResponse.json({ experience: item }, { status: 201 });
}
