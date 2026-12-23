import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getProfileData } from "@/lib/content";
import { profileUpdateSchema } from "@/lib/security/validation";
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
  const profile = await getProfileData();
  return NextResponse.json({ profile });
}

export async function PUT(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid JSON body.", 400);
  }

  const parsed = profileUpdateSchema.safeParse(body);
  if (!parsed.success) return zodErrorResponse(parsed.error);

  const profile = await prisma.profileSettings.upsert({
    where: { id: "default" },
    update: parsed.data,
    create: { id: "default", ...parsed.data },
  });

  await recordAuditLog({
    actorEmail: auth.admin.email,
    action: "UPDATE",
    entityType: "ProfileSettings",
    entityId: "default",
    ipAddress: getClientIp(request),
  });

  revalidatePortfolioPaths(revalidatePath);
  return NextResponse.json({ profile });
}
