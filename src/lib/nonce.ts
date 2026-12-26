import { headers } from "next/headers";

export async function getRequestNonce(): Promise<string | undefined> {
  if (process.env.NEXT_OUTPUT === "export" || process.env.VITEST) {
    return undefined;
  }
  const hdrs = await headers();
  return hdrs.get("x-nonce") ?? undefined;
}
