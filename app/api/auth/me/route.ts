import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(): Promise<NextResponse> {
  const user = await getSessionUser();
  return NextResponse.json(
    { user: user ? { email: user.email } : null },
    { headers: { "Cache-Control": "no-store" } },
  );
}
