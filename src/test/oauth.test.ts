import { describe, expect, it, afterEach } from "vitest";
import { createHash } from "crypto";
import {
  buildGoogleAuthorizeUrl,
  generateOAuthState,
  generatePkcePair,
  getGoogleCallbackUrl,
  isGoogleOAuthConfigured,
  statesMatch,
} from "@/lib/security/oauth";

describe("Google OAuth helpers", () => {
  const originalClientId = process.env.GOOGLE_CLIENT_ID;
  const originalClientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const originalRedirectUri = process.env.GOOGLE_REDIRECT_URI;

  afterEach(() => {
    if (originalClientId === undefined) delete process.env.GOOGLE_CLIENT_ID;
    else process.env.GOOGLE_CLIENT_ID = originalClientId;

    if (originalClientSecret === undefined) delete process.env.GOOGLE_CLIENT_SECRET;
    else process.env.GOOGLE_CLIENT_SECRET = originalClientSecret;

    if (originalRedirectUri === undefined) delete process.env.GOOGLE_REDIRECT_URI;
    else process.env.GOOGLE_REDIRECT_URI = originalRedirectUri;
  });

  it("reports configured only when both client id and secret are set", () => {
    delete process.env.GOOGLE_CLIENT_ID;
    delete process.env.GOOGLE_CLIENT_SECRET;
    expect(isGoogleOAuthConfigured()).toBe(false);

    process.env.GOOGLE_CLIENT_ID = "test-id";
    expect(isGoogleOAuthConfigured()).toBe(false);

    process.env.GOOGLE_CLIENT_SECRET = "test-secret";
    expect(isGoogleOAuthConfigured()).toBe(true);
  });

  it("generates a valid S256 PKCE verifier and challenge pair", () => {
    const { codeVerifier, codeChallenge } = generatePkcePair();
    expect(codeVerifier.length).toBeGreaterThanOrEqual(40);
    const expected = createHash("sha256")
      .update(codeVerifier)
      .digest("base64url");
    expect(codeChallenge).toBe(expected);
  });

  it("validates OAuth state tokens in constant time", () => {
    const state = generateOAuthState();
    expect(statesMatch(state, state)).toBe(true);
    expect(statesMatch(state, `${state}x`)).toBe(false);
    expect(statesMatch(state, undefined)).toBe(false);
    expect(statesMatch(null, state)).toBe(false);
  });

  it("builds a Google authorize URL with PKCE and basic OIDC scopes", () => {
    process.env.GOOGLE_CLIENT_ID = "client-123.apps.googleusercontent.com";
    const url = new URL(
      buildGoogleAuthorizeUrl({
        state: "state-abc",
        codeChallenge: "challenge-xyz",
        redirectUri: "https://muiruri.top/api/auth/oauth/google/callback",
      })
    );
    expect(url.origin).toBe("https://accounts.google.com");
    expect(url.pathname).toBe("/o/oauth2/v2/auth");
    expect(url.searchParams.get("scope")).toBe("openid email profile");
    expect(url.searchParams.get("code_challenge_method")).toBe("S256");
    expect(url.searchParams.get("state")).toBe("state-abc");
    expect(url.searchParams.get("code_challenge")).toBe("challenge-xyz");
    expect(url.searchParams.get("prompt")).toBe("select_account");
  });

  it("uses localhost callback in local dev and canonical domain in production", () => {
    delete process.env.GOOGLE_REDIRECT_URI;
    expect(
      getGoogleCallbackUrl("http://localhost:3000/api/auth/oauth/google")
    ).toBe("http://localhost:3000/api/auth/oauth/google/callback");
    expect(
      getGoogleCallbackUrl("https://muiruri.top/api/auth/oauth/google")
    ).toContain("/api/auth/oauth/google/callback");
  });
});
