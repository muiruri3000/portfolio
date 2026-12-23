import { NextResponse } from "next/server";
import { clearSessionCookie, getAuthenticatedAdmin } from "@/lib/security/session";
import { getClientIp } from "@/lib/security/rate-limit";
import { recordAuditLog } from "@/lib/security/audit";

export async function POST(request: Request) {
  const admin = await getAuthenticatedAdmin();
  await clearSessionCookie();

  if (admin) {
    await recordAuditLog({
      actorEmail: admin.email,
      action: "LOGOUT",
      entityType: "AdminUser",
      entityId: admin.sub,
      ipAddress: getClientIp(request),
    });
  }

  return NextResponse.json({ ok: true });
}
