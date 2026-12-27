import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import {
  OAUTH_STATE_COOKIE,
  OAUTH_VERIFIER_COOKIE,
  exchangeGoogleCode,
  fetchGoogleUserInfo,
  getGoogleCallbackUrl,
  getPublicOrigin,
  isGoogleOAuthConfigured,
  statesMatch,
} from "@/lib/security/oauth";
import { signSessionToken, setSessionCookie } from "@/lib/security/session";
import { recordAuditLog } from "@/lib/security/audit";
import { getClientIp } from "@/lib/security/rate-limit";

function redirectWithError(requestUrl: string, errorCode: string) {
  const loginUrl = new URL("/admin/login/", getPublicOrigin(requestUrl));
  loginUrl.searchParams.set("error", errorCode);
  const response = NextResponse.redirect(loginUrl);
  clearOAuthCookies(response);
  return response;
}

function clearOAuthCookies(response: NextResponse) {
  const secure = process.env.NODE_ENV === "production";
  const opts = {
    httpOnly: true,
    secure,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 0,
  };
  response.cookies.set(OAUTH_STATE_COOKIE, "", opts);
  response.cookies.set(OAUTH_VERIFIER_COOKIE, "", opts);
}

export async function GET(request: Request) {
  const ip = getClientIp(request);

  if (!isGoogleOAuthConfigured()) {
    return redirectWithError(request.url, "oauth_not_configured");
  }

  if (!isDatabaseConfigured()) {
    return redirectWithError(request.url, "db_unavailable");
  }

  const url = new URL(request.url);
  if (url.searchParams.get("error")) {
    return redirectWithError(request.url, "oauth_denied");
  }

  const code = url.searchParams.get("code");
  const receivedState = url.searchParams.get("state");

  const cookieStore = await cookies();
  const expectedState = cookieStore.get(OAUTH_STATE_COOKIE)?.value;
  const codeVerifier = cookieStore.get(OAUTH_VERIFIER_COOKIE)?.value;

  if (!code || !codeVerifier || !statesMatch(receivedState, expectedState)) {
    const reason = !code
      ? "missing_code"
      : !codeVerifier || !expectedState
        ? "missing_oauth_cookie"
        : "state_mismatch";
    await recordAuditLog({
      actorEmail: "unknown",
      action: "LOGIN_FAILED",
      entityType: "AdminUser",
      entityId: "oauth-google-state",
      ipAddress: ip,
      metadata: { provider: "google", reason },
    });
    return redirectWithError(request.url, "oauth_invalid_state");
  }

  let profile;
  try {
    const redirectUri = getGoogleCallbackUrl(request.url);
    const accessToken = await exchangeGoogleCode({
      code,
      codeVerifier,
      redirectUri,
    });
    profile = await fetchGoogleUserInfo(accessToken);
  } catch {
    return redirectWithError(request.url, "oauth_token_failed");
  }

  if (!profile.emailVerified) {
    await recordAuditLog({
      actorEmail: profile.email,
      action: "LOGIN_FAILED",
      entityType: "AdminUser",
      entityId: "oauth-google-unverified",
      ipAddress: ip,
      metadata: { provider: "google", reason: "email_not_verified" },
    });
    return redirectWithError(request.url, "oauth_unverified_email");
  }

  // 1. Check for an existing linked Google account by immutable `sub` claim
  const existingLink = await prisma.oAuthAccount.findUnique({
    where: {
      provider_providerUserId: {
        provider: "google",
        providerUserId: profile.sub,
      },
    },
    include: { user: true },
  });

  let adminUser = existingLink?.user ?? null;

  // 2. If not linked yet, allow linking ONLY to an existing active ADMIN email
  if (!adminUser) {
    const byEmail = await prisma.adminUser.findUnique({
      where: { email: profile.email },
    });

    if (byEmail && byEmail.active && byEmail.role === "ADMIN") {
      await prisma.oAuthAccount.create({
        data: {
          userId: byEmail.id,
          provider: "google",
          providerUserId: profile.sub,
          email: profile.email,
        },
      });
      adminUser = byEmail;
    }
  }

  if (!adminUser || !adminUser.active || adminUser.role !== "ADMIN") {
    await recordAuditLog({
      actorEmail: profile.email,
      action: "LOGIN_FAILED",
      entityType: "AdminUser",
      entityId: adminUser?.id ?? "unknown",
      ipAddress: ip,
      metadata: { provider: "google", reason: "not_authorized" },
    });
    return redirectWithError(request.url, "not_authorized");
  }

  const token = await signSessionToken({
    sub: adminUser.id,
    email: adminUser.email,
    role: adminUser.role,
    name: adminUser.name,
  });

  await setSessionCookie(token);

  await recordAuditLog({
    actorEmail: adminUser.email,
    action: "LOGIN_SUCCESS",
    entityType: "AdminUser",
    entityId: adminUser.id,
    ipAddress: ip,
    metadata: { provider: "google" },
  });

  const response = NextResponse.redirect(
    new URL("/admin/", getPublicOrigin(request.url))
  );
  clearOAuthCookies(response);
  return response;
}
