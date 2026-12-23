// @vitest-environment node
import { describe, expect, it, vi, beforeEach } from "vitest";
import { resetRateLimits } from "@/lib/security/rate-limit";

// Stateful in-memory Prisma store for deterministic full-CRUD integration tests
const store = {
  articles: [] as Record<string, unknown>[],
  projects: [] as Record<string, unknown>[],
  inquiries: [] as Record<string, unknown>[],
  experience: [] as Record<string, unknown>[],
  certifications: [] as Record<string, unknown>[],
  capabilities: [] as Record<string, unknown>[],
  auditLogs: [] as Record<string, unknown>[],
  profile: null as Record<string, unknown> | null,
};

let mockAdmin: { sub: string; email: string; role: string; name: string } | null = null;

vi.mock("@/lib/security/session", () => ({
  getAuthenticatedAdmin: vi.fn(async () => mockAdmin),
  signSessionToken: vi.fn(async () => "mock-token"),
  setSessionCookie: vi.fn(async () => undefined),
  clearSessionCookie: vi.fn(async () => undefined),
}));

vi.mock("@/lib/prisma", () => ({
  isDatabaseConfigured: () => true,
  prisma: {
    $queryRaw: vi.fn(async () => [{ "?column?": 1 }]),
    auditLog: {
      create: vi.fn(async ({ data }: { data: Record<string, unknown> }) => {
        const row = { id: `log-${store.auditLogs.length + 1}`, createdAt: new Date(), ...data };
        store.auditLogs.push(row);
        return row;
      }),
      findMany: vi.fn(async () => store.auditLogs),
    },
    article: {
      findMany: vi.fn(async () => store.articles),
      findFirst: vi.fn(async ({ where }: { where: { OR: { id?: string; slug?: string }[] } }) =>
        store.articles.find((a) =>
          where.OR.some((cond) => (cond.id && a.id === cond.id) || (cond.slug && a.slug === cond.slug))
        ) ?? null
      ),
      create: vi.fn(async ({ data }: { data: Record<string, unknown> }) => {
        const row = { id: `art-${store.articles.length + 1}`, ...data };
        store.articles.push(row);
        return row;
      }),
      update: vi.fn(async ({ where, data }: { where: { id: string }; data: Record<string, unknown> }) => {
        const idx = store.articles.findIndex((a) => a.id === where.id);
        if (idx === -1) throw new Error("Not found");
        store.articles[idx] = { ...store.articles[idx], ...data };
        return store.articles[idx];
      }),
      delete: vi.fn(async ({ where }: { where: { id: string } }) => {
        const idx = store.articles.findIndex((a) => a.id === where.id);
        if (idx === -1) throw new Error("Not found");
        const [removed] = store.articles.splice(idx, 1);
        return removed;
      }),
    },
    contactInquiry: {
      create: vi.fn(async ({ data }: { data: Record<string, unknown> }) => {
        const row = { id: `inq-${store.inquiries.length + 1}`, createdAt: new Date(), ...data };
        store.inquiries.push(row);
        return row;
      }),
      findMany: vi.fn(async () => store.inquiries),
      update: vi.fn(async ({ where, data }: { where: { id: string }; data: Record<string, unknown> }) => {
        const idx = store.inquiries.findIndex((i) => i.id === where.id);
        if (idx === -1) throw new Error("Not found");
        store.inquiries[idx] = { ...store.inquiries[idx], ...data };
        return store.inquiries[idx];
      }),
      delete: vi.fn(async ({ where }: { where: { id: string } }) => {
        const idx = store.inquiries.findIndex((i) => i.id === where.id);
        if (idx === -1) throw new Error("Not found");
        const [removed] = store.inquiries.splice(idx, 1);
        return removed;
      }),
    },
    experience: {
      findMany: vi.fn(async () => store.experience),
      create: vi.fn(async ({ data }: { data: Record<string, unknown> }) => {
        const row = { id: `exp-${store.experience.length + 1}`, ...data };
        store.experience.push(row);
        return row;
      }),
      update: vi.fn(async ({ where, data }: { where: { id: string }; data: Record<string, unknown> }) => {
        const idx = store.experience.findIndex((e) => e.id === where.id);
        if (idx === -1) throw new Error("Not found");
        store.experience[idx] = { ...store.experience[idx], ...data };
        return store.experience[idx];
      }),
      delete: vi.fn(async ({ where }: { where: { id: string } }) => {
        const idx = store.experience.findIndex((e) => e.id === where.id);
        if (idx === -1) throw new Error("Not found");
        const [removed] = store.experience.splice(idx, 1);
        return removed;
      }),
    },
    profileSettings: {
      findUnique: vi.fn(async () => store.profile),
      upsert: vi.fn(async ({ create, update }: { create: Record<string, unknown>; update: Record<string, unknown> }) => {
        store.profile = store.profile ? { ...store.profile, ...update } : create;
        return store.profile;
      }),
    },
  },
}));

import { GET as getHealth } from "@/app/api/health/route";
import { POST as postContact } from "@/app/api/contact/route";
import { GET as getInquiries } from "@/app/api/inquiries/route";
import { PATCH as patchInquiry, DELETE as deleteInquiry } from "@/app/api/inquiries/[id]/route";
import { GET as getArticles, POST as postArticle } from "@/app/api/articles/route";
import { PUT as putArticle, DELETE as deleteArticle } from "@/app/api/articles/[id]/route";
import { POST as postExperience } from "@/app/api/experience/route";
import { PUT as putProfile } from "@/app/api/profile/route";
import { GET as getAuditLogs } from "@/app/api/audit-logs/route";

describe("Integration Tests: Full-Stack CRUD, Auth Guards & Rate Limiting", () => {
  beforeEach(() => {
    mockAdmin = null;
    resetRateLimits();
    store.articles = [];
    store.projects = [];
    store.inquiries = [];
    store.experience = [];
    store.auditLogs = [];
    store.profile = null;
  });

  it("GET /api/health reports connected database", async () => {
    const res = await getHealth();
    expect(res.status).toBe(200);
    const body = (await res.json()) as { status: string; database: string };
    expect(body.status).toBe("ok");
    expect(body.database).toBe("connected");
  });

  it("blocks unauthenticated requests (401) across all admin CRUD routes", async () => {
    const req = (body: unknown) =>
      new Request("http://localhost:3000/api/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

    expect((await postArticle(req({}))).status).toBe(401);
    expect((await postExperience(req({}))).status).toBe(401);
    expect((await putProfile(req({}))).status).toBe(401);
    expect((await getInquiries()).status).toBe(401);
    expect((await getAuditLogs()).status).toBe(401);
  });

  it("executes full CRUD lifecycle on Articles and records AuditLogs", async () => {
    mockAdmin = { sub: "adm-1", email: "admin@muiruri.top", role: "ADMIN", name: "Joseph" };

    // CREATE
    const createRes = await postArticle(
      new Request("http://localhost:3000/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: "k8s-gitops-test",
          title: "Testing Full CRUD in Next.js",
          platform: "Engineering Note",
          url: "/articles/k8s-gitops-test",
          publishedDate: "Dec 2026",
          summary: "Integration test article",
          tags: ["Kubernetes", "Next.js"],
          published: true,
        }),
      })
    );
    expect(createRes.status).toBe(201);
    const { article } = (await createRes.json()) as { article: { id: string; title: string } };
    expect(article.id).toBe("art-1");

    // READ
    const listRes = await getArticles();
    expect(listRes.status).toBe(200);
    const listBody = (await listRes.json()) as { articles: unknown[] };
    expect(listBody.articles).toHaveLength(1);

    // UPDATE
    const updateRes = await putArticle(
      new Request("http://localhost:3000/api/articles/art-1", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: "k8s-gitops-test",
          title: "Updated Full CRUD Article",
          platform: "Engineering Note",
          url: "/articles/k8s-gitops-test",
          publishedDate: "Dec 2026",
          tags: ["Kubernetes"],
          published: true,
        }),
      }),
      { params: Promise.resolve({ id: "art-1" }) }
    );
    expect(updateRes.status).toBe(200);
    expect(((await updateRes.json()) as { article: { title: string } }).article.title).toBe(
      "Updated Full CRUD Article"
    );

    // DELETE
    const delRes = await deleteArticle(
      new Request("http://localhost:3000/api/articles/art-1", { method: "DELETE" }),
      { params: Promise.resolve({ id: "art-1" }) }
    );
    expect(delRes.status).toBe(200);
    expect(store.articles).toHaveLength(0);

    // AUDIT LOGS
    const logsRes = await getAuditLogs();
    const { logs } = (await logsRes.json()) as { logs: { action: string }[] };
    expect(logs.map((l) => l.action)).toEqual(["CREATE", "UPDATE", "DELETE"]);
  });

  it("handles public Contact Inquiry submission, rate limiting (429), and admin inbox CRUD", async () => {
    const makeContactReq = () =>
      new Request("http://localhost:3000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-forwarded-for": "203.0.113.10",
        },
        body: JSON.stringify({
          name: "Peter Kamau",
          email: "peter@example.com",
          intent: "client",
          message: "We need a production multi-tenant Django and Kubernetes system.",
        }),
      });

    // 5 allowed submissions
    for (let i = 0; i < 5; i++) {
      const res = await postContact(makeContactReq());
      expect(res.status).toBe(201);
    }

    // 6th submission blocked with 429
    const blocked = await postContact(makeContactReq());
    expect(blocked.status).toBe(429);

    // Admin reads, updates status to REPLIED, and deletes an inquiry
    mockAdmin = { sub: "adm-1", email: "admin@muiruri.top", role: "ADMIN", name: "Joseph" };
    const inboxRes = await getInquiries();
    expect(inboxRes.status).toBe(200);
    expect(((await inboxRes.json()) as { inquiries: unknown[] }).inquiries).toHaveLength(5);

    const patchRes = await patchInquiry(
      new Request("http://localhost:3000/api/inquiries/inq-1", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "REPLIED", notes: "Sent architecture proposal" }),
      }),
      { params: Promise.resolve({ id: "inq-1" }) }
    );
    expect(patchRes.status).toBe(200);

    const delRes = await deleteInquiry(
      new Request("http://localhost:3000/api/inquiries/inq-1", { method: "DELETE" }),
      { params: Promise.resolve({ id: "inq-1" }) }
    );
    expect(delRes.status).toBe(200);
  });
});
