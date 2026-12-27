import { createHash, randomBytes, timingSafeEqual } from "crypto";
import { getSiteUrl } from "@/lib/utils";

export const OAUTH_STATE_COOKIE = "portfolio_oauth_state";
export const OAUTH_VERIFIER_COOKIE = "portfolio_oauth_verifier";
export const OAUTH_COOKIE_MAX_AGE = 60 * 10; // 10 minutes

export const OAUTH_ERROR_MESSAGES: Record<string, string> = {
  oauth_not_configured:
    "Google sign-in is not configured yet on this server. Use your email and password.",
  oauth_denied: "Google sign-in was cancelled.",
  oauth_invalid_state:
    "Your sign-in session expired or did not match. Please try again.",
  oauth_token_failed:
    "Could not verify your sign-in with Google. Please try again.",
  oauth_unverified_email:
    "Your Google account email must be verified before signing in.",
  not_authorized:
    "This Google account is not authorized to access the admin panel.",
  db_unavailable: "Database is temporarily unavailable. Please try again later.",
};

export interface GoogleUserProfile {
  sub: string;
  email: string;
  emailVerified: boolean;
  name: string;
}

export function isGoogleOAuthConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() &&
      process.env.GOOGLE_CLIENT_SECRET?.trim()
  );
}

export function getPublicOrigin(requestUrl: string): string {
  try {
    const parsed = new URL(requestUrl);
    if (
      parsed.hostname === "localhost" ||
      parsed.hostname === "127.0.0.1"
    ) {
      return parsed.origin;
    }
  } catch {
    // Fall through to canonical site URL
  }
  return getSiteUrl();
}

export function getGoogleCallbackUrl(requestUrl: string): string {
  const configured = process.env.GOOGLE_REDIRECT_URI?.trim();
  if (configured) return configured;
  return `${getPublicOrigin(requestUrl)}/api/auth/oauth/google/callback`;
}

export function generateOAuthState(): string {
  return randomBytes(24).toString("base64url");
}

export function generatePkcePair(): {
  codeVerifier: string;
  codeChallenge: string;
} {
  const codeVerifier = randomBytes(32).toString("base64url");
  const codeChallenge = createHash("sha256")
    .update(codeVerifier)
    .digest("base64url");
  return { codeVerifier, codeChallenge };
}

export function statesMatch(
  received: string | null | undefined,
  expected: string | null | undefined
): boolean {
  if (!received || !expected) return false;
  const a = Buffer.from(received, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function buildGoogleAuthorizeUrl(params: {
  state: string;
  codeChallenge: string;
  redirectUri: string;
}): string {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  if (!clientId) {
    throw new Error("GOOGLE_CLIENT_ID is not configured.");
  }

  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", params.redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "openid email profile");
  url.searchParams.set("state", params.state);
  url.searchParams.set("code_challenge", params.codeChallenge);
  url.searchParams.set("code_challenge_method", "S256");
  url.searchParams.set("prompt", "select_account");
  return url.toString();
}

export async function exchangeGoogleCode(params: {
  code: string;
  codeVerifier: string;
  redirectUri: string;
}): Promise<string> {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) {
    throw new Error("Google OAuth credentials are not configured.");
  }

  const body = new URLSearchParams({
    code: params.code,
    client_id: clientId,
    client_secret: clientSecret,
    redirect_uri: params.redirectUri,
    grant_type: "authorization_code",
    code_verifier: params.codeVerifier,
  });

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Google token exchange failed (${res.status})`);
  }

  const data = (await res.json()) as { access_token?: unknown };
  if (typeof data.access_token !== "string" || !data.access_token) {
    throw new Error("Google token response missing access_token.");
  }
  return data.access_token;
}

export async function fetchGoogleUserInfo(
  accessToken: string
): Promise<GoogleUserProfile> {
  const res = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Google userinfo fetch failed (${res.status})`);
  }

  const data = (await res.json()) as {
    sub?: unknown;
    email?: unknown;
    email_verified?: unknown;
    name?: unknown;
  };

  if (typeof data.sub !== "string" || !data.sub) {
    throw new Error("Google profile missing sub claim.");
  }
  if (typeof data.email !== "string" || !data.email) {
    throw new Error("Google profile missing email.");
  }

  return {
    sub: data.sub,
    email: data.email.toLowerCase().trim(),
    emailVerified: data.email_verified === true,
    name:
      typeof data.name === "string" && data.name.trim()
        ? data.name.trim()
        : data.email,
  };
}
