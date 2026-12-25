import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { articleUpsertSchema } from "@/lib/security/validation";
import {
  jsonError,
  requireAdmin,
  revalidatePortfolioPaths,
  zodErrorResponse,
} from "@/lib/security/api-helpers";
import { getAuthenticatedAdmin } from "@/lib/security/session";
import { recordAuditLog } from "@/lib/security/audit";
import { getClientIp } from "@/lib/security/rate-limit";

export const dynamic = "force-dynamic";

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  const articles = await prisma.article.findMany({
    where: admin ? undefined : { published: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json({ articles });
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

  const parsed = articleUpsertSchema.safeParse(body);
  if (!parsed.success) return zodErrorResponse(parsed.error);

  try {
    const data = parsed.data;
    const article = await prisma.article.create({
      data: {
        slug: data.slug,
        title: data.title,
        platform: data.platform,
        url: data.url || `/articles/${data.slug}`,
        publishedDate: data.publishedDate,
        readTime: data.readTime || null,
        summary: data.summary || null,
        tags: data.tags,
        sections: data.sections
          ? (data.sections as Prisma.InputJsonValue)
          : Prisma.JsonNull,
        published: data.published,
        sortOrder: data.sortOrder,
      },
    });

    await recordAuditLog({
      actorEmail: auth.admin.email,
      action: "CREATE",
      entityType: "Article",
      entityId: article.id,
      metadata: { slug: article.slug, title: article.title },
      ipAddress: getClientIp(request),
    });

    revalidatePortfolioPaths(revalidatePath, [
      `/articles/${article.slug}`,
      `/articles/${article.slug}/`,
    ]);
    return NextResponse.json({ article }, { status: 201 });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return jsonError("An article with that slug already exists.", 409);
    }
    return jsonError("Failed to create article.", 500);
  }
}
