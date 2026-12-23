import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { capabilityUpsertSchema } from "@/lib/security/validation";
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
  const capabilities = await prisma.capability.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return NextResponse.json({ capabilities });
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

  const parsed = capabilityUpsertSchema.safeParse(body);
  if (!parsed.success) return zodErrorResponse(parsed.error);

  try {
    const capability = await prisma.capability.create({ data: parsed.data });
    await recordAuditLog({
      actorEmail: auth.admin.email,
      action: "CREATE",
      entityType: "Capability",
      entityId: capability.id,
      metadata: { slug: capability.slug },
      ipAddress: getClientIp(request),
    });
    revalidatePortfolioPaths(revalidatePath);
    return NextResponse.json({ capability }, { status: 201 });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return jsonError("A capability with that slug already exists.", 409);
    }
    return jsonError("Failed to create capability.", 500);
  }
}
