import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { DOWNLOAD_TOKEN_TTL_MS, has, issueDownloadToken } from "@/lib/entitlements";
import { isDatabaseConfigured } from "@/lib/db";
import { skillIdSchema } from "@/lib/payment";
import { isSameOrigin, rateLimit } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<NextResponse> {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ message: "Origem não permitida." }, { status: 403 });
  }
  if (!rateLimit(request, "account-download-token", 20)) {
    return NextResponse.json({ message: "Muitas tentativas." }, { status: 429 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ message: "A conta ainda não está configurada neste ambiente." }, { status: 503 });
  }

  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ message: "Entre na sua conta para baixar." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Corpo inválido." }, { status: 400 });
  }

  const skillId = skillIdSchema.safeParse((body as { skillId?: unknown } | null)?.skillId);
  if (!skillId.success) {
    return NextResponse.json({ message: "Skill inválida." }, { status: 400 });
  }

  if (!(await has(user.email, skillId.data))) {
    return NextResponse.json({ message: "Sua conta ainda não tem acesso a esta skill." }, { status: 403 });
  }

  const token = await issueDownloadToken(user.email, skillId.data);
  return NextResponse.json(
    { token, expiresAt: new Date(Date.now() + DOWNLOAD_TOKEN_TTL_MS).toISOString() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
