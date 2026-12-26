// @vitest-environment node
import { describe, expect, it, beforeEach } from "vitest";
import { hashPassword, verifyPassword } from "@/lib/security/password";
import { signSessionToken, verifySessionToken } from "@/lib/security/session";
import { checkRateLimit, resetRateLimits } from "@/lib/security/rate-limit";
import {
  articleUpsertSchema,
  contactInquiryCreateSchema,
  loginSchema,
  projectUpsertSchema,
} from "@/lib/security/validation";
import { NextRequest } from "next/server";
import { middleware } from "@/middleware";

describe("Security: Password Hashing (scrypt + timingSafeEqual)", () => {
  it("hashes passwords with unique salts and verifies correctly", () => {
    const h1 = hashPassword("StrongPass123!");
    const h2 = hashPassword("StrongPass123!");
    expect(h1).not.toBe(h2);
    expect(h1.startsWith("scrypt:")).toBe(true);
    expect(verifyPassword("StrongPass123!", h1)).toBe(true);
    expect(verifyPassword("WrongPass123!", h1)).toBe(false);
  });

  it("rejects passwords shorter than 8 characters", () => {
    expect(() => hashPassword("short")).toThrow();
  });

  it("rejects malformed hashes cleanly", () => {
    expect(verifyPassword("StrongPass123!", "invalid-hash")).toBe(false);
  });
});

describe("Security: Signed JWT Sessions (jose HS256)", () => {
  it("signs and verifies a valid admin session payload", async () => {
    const token = await signSessionToken({
      sub: "admin-1",
      email: "admin@muiruri.top",
      role: "ADMIN",
      name: "Joseph Muiruri",
    });
    const decoded = await verifySessionToken(token);
    expect(decoded).toEqual({
      sub: "admin-1",
      email: "admin@muiruri.top",
      role: "ADMIN",
      name: "Joseph Muiruri",
    });
  });

  it("rejects tampered JWT tokens", async () => {
    const token = await signSessionToken({
      sub: "admin-1",
      email: "admin@muiruri.top",
      role: "ADMIN",
      name: "Joseph Muiruri",
    });
    const tampered = `${token.slice(0, -4)}xxxx`;
    expect(await verifySessionToken(tampered)).toBeNull();
  });
});

describe("Security: Sliding-Window Rate Limiter", () => {
  beforeEach(() => resetRateLimits());

  it("allows up to the configured limit and blocks subsequent attempts", () => {
    const now = 1_700_000_000_000;
    expect(checkRateLimit("login:1.2.3.4", 2, 60_000, now).allowed).toBe(true);
    expect(checkRateLimit("login:1.2.3.4", 2, 60_000, now + 1000).allowed).toBe(true);
    const blocked = checkRateLimit("login:1.2.3.4", 2, 60_000, now + 2000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);

    // After window passes, requests are allowed again
    expect(checkRateLimit("login:1.2.3.4", 2, 60_000, now + 61_000).allowed).toBe(true);
  });
});

describe("Security: Zod Input Validation & XSS URL Guards", () => {
  it("rejects javascript: URLs in articles and projects", () => {
    const badArticle = articleUpsertSchema.safeParse({
      slug: "xss-test",
      title: "XSS Test Article",
      url: "javascript:alert(1)",
      publishedDate: "Dec 2026",
    });
    expect(badArticle.success).toBe(false);
  });

  it("rejects uppercase or space-containing project slugs", () => {
    const badProject = projectUpsertSchema.safeParse({
      slug: "Bad Slug!",
      name: "Test",
    });
    expect(badProject.success).toBe(false);
  });

  it("validates login and contact inquiry schemas", () => {
    expect(loginSchema.safeParse({ email: "bad", password: "123" }).success).toBe(false);
    expect(
      contactInquiryCreateSchema.safeParse({
        name: "Jane Doe",
        email: "jane@example.com",
        intent: "hire",
        message: "We would love to discuss a Senior Cloud Engineer role.",
      }).success
    ).toBe(true);
  });
});

describe("Security: CSP Nonce, Trusted Types & COOP Origin Isolation Middleware", () => {
  it("sets per-request CSP nonce without unsafe-inline in script-src, enables Trusted Types, and sets COOP", () => {
    const req = new NextRequest("https://muiruri.top/");
    const res = middleware(req);

    expect(res.headers.get("Cross-Origin-Opener-Policy")).toBe("same-origin");
    expect(res.headers.get("Cross-Origin-Resource-Policy")).toBe("same-origin");

    const csp = res.headers.get("Content-Security-Policy") ?? "";
    expect(csp).toContain("require-trusted-types-for 'script'");
    expect(csp).toContain("trusted-types default nextjs nextjs#bundler");

    const scriptSrc =
      csp
        .split(";")
        .map((d) => d.trim())
        .find((d) => d.startsWith("script-src ")) ?? "";
    expect(scriptSrc).toMatch(/'nonce-[A-Za-z0-9+/=]+'/);
    expect(scriptSrc).toContain("'strict-dynamic'");
    expect(scriptSrc).not.toContain("'unsafe-inline'");
  });
});
