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
import { recordAuditLog } from "@/lib/security/audit";
import { getClientIp } from "@/lib/security/rate-limit";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const article = await prisma.article.findFirst({
    where: { OR: [{ id }, { slug: id }] },
  });
  if (!article) return jsonError("Article not found.", 404);
  return NextResponse.json({ article });
}

export async function PUT(request: Request, context: RouteContext) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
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
    const article = await prisma.article.update({
      where: { id },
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
      action: "UPDATE",
      entityType: "Article",
      entityId: article.id,
      metadata: { slug: article.slug },
      ipAddress: getClientIp(request),
    });

    revalidatePortfolioPaths(revalidatePath, [
      `/articles/${article.slug}`,
      `/articles/${article.slug}/`,
    ]);
    return NextResponse.json({ article });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2025") return jsonError("Article not found.", 404);
      if (err.code === "P2002") return jsonError("Slug already in use.", 409);
    }
    return jsonError("Failed to update article.", 500);
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  try {
    const deleted = await prisma.article.delete({ where: { id } });
    await recordAuditLog({
      actorEmail: auth.admin.email,
      action: "DELETE",
      entityType: "Article",
      entityId: id,
      metadata: { slug: deleted.slug },
      ipAddress: getClientIp(request),
    });
    revalidatePortfolioPaths(revalidatePath, [
      `/articles/${deleted.slug}`,
      `/articles/${deleted.slug}/`,
    ]);
    return NextResponse.json({ deleted: true });
  } catch {
    return jsonError("Article not found.", 404);
  }
}
