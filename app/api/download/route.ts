import { NextResponse } from "next/server";
import { consumeDownloadToken } from "@/lib/entitlements";
import { skillIdSchema } from "@/lib/payment";
import { rateLimit } from "@/lib/security";
import { createSignedDownloadUrl } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request): Promise<NextResponse> {
  if (!rateLimit(request, "download", 30)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const url = new URL(request.url);
  const skillId = skillIdSchema.safeParse(url.searchParams.get("skillId"));
  const token = request.headers.get("x-download-token");

  if (!skillId.success || token === null || token === "") {
    return NextResponse.json({ error: "Invalid download request" }, { status: 400 });
  }

  const email = await consumeDownloadToken(token, skillId.data);
  if (email === null) {
    return NextResponse.json({ error: "Invalid or expired download token" }, { status: 401 });
  }

  try {
    const signed = await createSignedDownloadUrl(skillId.data);
    return NextResponse.json(signed, {
      headers: {
        "Cache-Control": "no-store",
        "Referrer-Policy": "no-referrer",
      },
    });
  } catch (error) {
    console.error("signed url failed", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ error: "Download unavailable" }, { status: 500 });
  }
}
