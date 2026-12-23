import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  return new NextResponse("ok\n", {
    status: 200,
    headers: { "Content-Type": "text/plain" },
  });
}
