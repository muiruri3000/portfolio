import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { contactInquiryCreateSchema } from "@/lib/security/validation";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { jsonError, zodErrorResponse } from "@/lib/security/api-helpers";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many messages submitted. Please wait a few minutes." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid JSON body.", 400);
  }

  const parsed = contactInquiryCreateSchema.safeParse(body);
  if (!parsed.success) {
    return zodErrorResponse(parsed.error);
  }

  if (!isDatabaseConfigured()) {
    return jsonError("Database is not configured.", 503);
  }

  const inquiry = await prisma.contactInquiry.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      organization: parsed.data.organization || null,
      intent: parsed.data.intent,
      message: parsed.data.message,
      status: "NEW",
      ipAddress: ip,
    },
    select: {
      id: true,
      status: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ inquiry }, { status: 201 });
}
