import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { loginSchema } from "@/lib/security/validation";
import { verifyPassword } from "@/lib/security/password";
import { signSessionToken, setSessionCookie } from "@/lib/security/session";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { recordAuditLog } from "@/lib/security/audit";
import { jsonError, zodErrorResponse } from "@/lib/security/api-helpers";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`login:${ip}`, 10, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many login attempts. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  if (!isDatabaseConfigured()) {
    return jsonError("Database is not configured.", 503);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid JSON body.", 400);
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return zodErrorResponse(parsed.error);
  }

  const email = parsed.data.email.toLowerCase();
  const user = await prisma.adminUser.findUnique({ where: { email } });

  if (!user || !user.active || !user.passwordHash || !verifyPassword(parsed.data.password, user.passwordHash)) {
    await recordAuditLog({
      actorEmail: email,
      action: "LOGIN_FAILED",
      entityType: "AdminUser",
      entityId: user?.id ?? "unknown",
      ipAddress: ip,
    });
    return jsonError("Invalid email or password.", 401);
  }

  const token = await signSessionToken({
    sub: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
  });

  await setSessionCookie(token);

  await recordAuditLog({
    actorEmail: user.email,
    action: "LOGIN_SUCCESS",
    entityType: "AdminUser",
    entityId: user.id,
    ipAddress: ip,
  });

  return NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
  });
}
