import { NextResponse } from "next/server";
import {
  OAUTH_COOKIE_MAX_AGE,
  OAUTH_STATE_COOKIE,
  OAUTH_VERIFIER_COOKIE,
  buildGoogleAuthorizeUrl,
  generateOAuthState,
  generatePkcePair,
  getGoogleCallbackUrl,
  getPublicOrigin,
  isGoogleOAuthConfigured,
} from "@/lib/security/oauth";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";

export async function GET(request: Request) {
  const loginBase = new URL("/admin/login/", getPublicOrigin(request.url));
  const ip = getClientIp(request);
  const rate = checkRateLimit(`oauth-start:${ip}`, 20, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many sign-in attempts. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  if (!isGoogleOAuthConfigured()) {
    loginBase.searchParams.set("error", "oauth_not_configured");
    return NextResponse.redirect(loginBase);
  }

  const state = generateOAuthState();
  const { codeVerifier, codeChallenge } = generatePkcePair();
  const redirectUri = getGoogleCallbackUrl(request.url);
  const authorizeUrl = buildGoogleAuthorizeUrl({
    state,
    codeChallenge,
    redirectUri,
  });

  const secure = process.env.NODE_ENV === "production";
  const response = NextResponse.redirect(authorizeUrl);
  response.cookies.set(OAUTH_STATE_COOKIE, state, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: OAUTH_COOKIE_MAX_AGE,
  });
  response.cookies.set(OAUTH_VERIFIER_COOKIE, codeVerifier, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: OAUTH_COOKIE_MAX_AGE,
  });

  return response;
}
