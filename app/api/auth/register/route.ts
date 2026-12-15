import { NextResponse } from "next/server";
import { createSession, createUser, findUserByEmail, hashPassword } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/db";
import { isSameOrigin, rateLimit } from "@/lib/security";
import { credentialsSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<NextResponse> {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ message: "Origem não permitida." }, { status: 403 });
  }
  if (!rateLimit(request, "register", 5)) {
    return NextResponse.json({ message: "Muitas tentativas. Tente daqui a pouco." }, { status: 429 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ message: "O cadastro ainda não está configurado neste ambiente." }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Corpo inválido." }, { status: 400 });
  }

  const parsed = credentialsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Informe um e-mail válido e uma senha com pelo menos 10 caracteres." },
      { status: 400 },
    );
  }

  try {
    const existing = await findUserByEmail(parsed.data.email);
    if (existing) {
      return NextResponse.json({ message: "Este e-mail já tem conta. Use a opção Entrar." }, { status: 409 });
    }

    const user = await createUser(parsed.data.email, await hashPassword(parsed.data.password));
    await createSession(user.id);
    return NextResponse.json({ user: { email: user.email } }, { status: 201 });
  } catch (error) {
    console.error("register failed", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ message: "Não foi possível criar a conta agora." }, { status: 500 });
  }
}
