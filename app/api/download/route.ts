import { NextResponse } from "next/server";
import { consumeDownloadToken } from "@/lib/entitlements";
import { buildSkillPackageMarkdown } from "@/lib/local-store";
import { skillIdSchema } from "@/lib/payment";
import { rateLimit } from "@/lib/security";
import { createSignedDownloadUrl, verifySignedFileToken } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request): Promise<NextResponse> {
  if (!rateLimit(request, "download", 30)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const url = new URL(request.url);
  const skillId = skillIdSchema.safeParse(url.searchParams.get("skillId"));
  const fileToken = url.searchParams.get("fileToken");
  const langParam = url.searchParams.get("lang") === "en" ? "en" : "pt";

  if (!skillId.success) {
    return NextResponse.json({ error: "Invalid download request" }, { status: 400 });
  }

  // Step 2: Direct file download using the short-lived signed fileToken
  if (fileToken !== null && fileToken !== "") {
    if (!verifySignedFileToken(fileToken, skillId.data)) {
      return NextResponse.json({ error: "Invalid or expired download link" }, { status: 401 });
    }
    const markdown = buildSkillPackageMarkdown(skillId.data, langParam);
    const filename = `${skillId.data}-kodaros-skill.md`;
    return new NextResponse(markdown, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
        "Referrer-Policy": "no-referrer",
      },
    });
  }

  // Step 1: Exchange x-download-token for a short-lived signed download URL
  const token = request.headers.get("x-download-token");
  if (token === null || token === "") {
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
