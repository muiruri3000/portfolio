import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import type { ZodError } from "zod";
import { getAuthenticatedAdmin, type SessionPayload } from "./session";

export function jsonError(message: string, status = 400, details?: unknown) {
  return NextResponse.json(
    details ? { error: message, details } : { error: message },
    { status }
  );
}

export function zodErrorResponse(error: ZodError) {
  return NextResponse.json(
    {
      error: "Validation failed",
      details: error.flatten().fieldErrors,
    },
    { status: 400 }
  );
}

export async function requireAdmin(): Promise<
  { admin: SessionPayload; error?: never } | { admin?: never; error: NextResponse }
> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return {
      error: NextResponse.json(
        { error: "Unauthorized — admin authentication required." },
        { status: 401 }
      ),
    };
  }
  return { admin };
}

export function revalidatePortfolioPaths(
  revalidatePath: (path: string) => void,
  extraPaths: string[] = []
) {
  try {
    revalidateTag("portfolio-content");
  } catch {
    // Safe no-op outside Next request context
  }
  for (const path of [
    "/",
    "/projects",
    "/projects/",
    "/articles",
    "/articles/",
    "/capabilities",
    "/capabilities/",
    "/about",
    "/about/",
    "/contact",
    "/contact/",
    "/sitemap.xml",
    ...extraPaths,
  ]) {
    try {
      revalidatePath(path);
    } catch {
      // Safe no-op in isolated test environments without Next request context
    }
  }
}
