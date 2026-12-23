import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/security/api-helpers";

export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  return NextResponse.json({
    user: {
      id: auth.admin.sub,
      email: auth.admin.email,
      name: auth.admin.name,
      role: auth.admin.role,
    },
  });
}
