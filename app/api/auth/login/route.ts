import { NextResponse } from "next/server";
import { createSession, findUserByEmail, verifyPassword } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/db";
import { isSameOrigin, rateLimit } from "@/lib/security";
import { credentialsSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<NextResponse> {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ message: "Origem não permitida." }, { status: 403 });
  }
  if (!rateLimit(request, "login", 10)) {
    return NextResponse.json({ message: "Muitas tentativas. Tente daqui a pouco." }, { status: 429 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ message: "O login ainda não está configurado neste ambiente." }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Corpo inválido." }, { status: 400 });
  }

  const parsed = credentialsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "E-mail ou senha em formato inválido." }, { status: 400 });
  }

  try {
    const user = await findUserByEmail(parsed.data.email);
    const stored = user?.password_hash ?? "scrypt$00$00";
    const valid = await verifyPassword(parsed.data.password, stored);

    if (!user || !valid) {
      return NextResponse.json({ message: "E-mail ou senha incorretos." }, { status: 401 });
    }

    await createSession(user.id);
    return NextResponse.json({ user: { email: user.email } });
  } catch (error) {
    console.error("login failed", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ message: "Não foi possível entrar agora." }, { status: 500 });
  }
}
