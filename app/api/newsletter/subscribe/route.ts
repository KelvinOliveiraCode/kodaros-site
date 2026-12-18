import { NextResponse } from "next/server";
import { isDatabaseConfigured, query } from "@/lib/db";
import { addLocalSubscriber } from "@/lib/local-store";
import { isSameOrigin, rateLimit } from "@/lib/security";
import { emailOnlySchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<NextResponse> {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ message: "Origem não permitida." }, { status: 403 });
  }
  if (!rateLimit(request, "newsletter-subscribe", 5)) {
    return NextResponse.json({ message: "Muitas tentativas. Tente daqui a pouco." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Corpo inválido." }, { status: 400 });
  }

  const parsed = emailOnlySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Informe um e-mail válido." }, { status: 400 });
  }

  try {
    if (!isDatabaseConfigured()) {
      addLocalSubscriber(parsed.data.email);
      return NextResponse.json({
        message: "Endereço registrado na lista de aviso. A edição sai no site aos sábados.",
      });
    }

    await query(
      "insert into newsletter_subscribers (email, source) values ($1, 'site') on conflict (email) do nothing",
      [parsed.data.email],
    );
    return NextResponse.json({
      message: "Endereço registrado na lista de aviso. A edição sai no site aos sábados.",
    });
  } catch (error) {
    console.error("subscribe failed", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ message: "Não foi possível registrar agora." }, { status: 500 });
  }
}
