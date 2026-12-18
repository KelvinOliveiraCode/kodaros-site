import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import {
  DOWNLOAD_TOKEN_TTL_MS,
  grant,
  issueDownloadToken,
} from "@/lib/entitlements";
import { SKILL_PRICE_CENTS, skillIdSchema } from "@/lib/payment";
import { isSameOrigin, randomToken, rateLimit } from "@/lib/security";
import { createSignedDownloadUrl } from "@/lib/storage";
import { emailSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const directCheckoutSchema = z
  .object({
    skillId: skillIdSchema,
    email: emailSchema,
    method: z.enum(["pix", "card"]),
    cardNumber: z.string().optional(),
    cardName: z.string().optional(),
    cardExpiry: z.string().optional(),
    cardCvv: z.string().optional(),
  })
  .strict();

export async function POST(request: Request): Promise<NextResponse> {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Origem não permitida." }, { status: 403 });
  }
  if (!rateLimit(request, "direct-checkout", 20)) {
    return NextResponse.json({ error: "Muitas tentativas. Tente daqui a pouco." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corpo inválido." }, { status: 400 });
  }

  const parsed = directCheckoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Informe um e-mail válido para liberar o acesso." },
      { status: 400 },
    );
  }

  const { skillId, email, method, cardNumber, cardName, cardExpiry, cardCvv } = parsed.data;

  if (method === "card") {
    const digits = (cardNumber ?? "").replace(/\D/g, "");
    const expiryValid = /^(0[1-9]|1[0-2])\/\d{2}$/.test((cardExpiry ?? "").trim());
    const cvvValid = /^\d{3,4}$/.test((cardCvv ?? "").trim());
    const nameValid = (cardName ?? "").trim().length >= 3;
    if (digits.length < 13 || digits.length > 19 || !expiryValid || !cvvValid || !nameValid) {
      return NextResponse.json(
        { error: "Dados do cartão inválidos. Confira número, validade e código." },
        { status: 400 },
      );
    }
  }

  const sessionUser = await getSessionUser();
  const targetEmail = sessionUser?.email ?? email;
  const orderId = "kdr_" + randomToken(8);

  await grant(targetEmail, skillId, {
    provider: "direct",
    externalId: orderId,
    amountCents: SKILL_PRICE_CENTS,
    currency: "brl",
  });

  const token = await issueDownloadToken(targetEmail, skillId);
  const signed = await createSignedDownloadUrl(skillId);

  return NextResponse.json(
    {
      orderId,
      email: targetEmail,
      skillId,
      method,
      token,
      downloadUrl: signed.url,
      expiresAt: new Date(Date.now() + DOWNLOAD_TOKEN_TTL_MS).toISOString(),
      message: "Pagamento confirmado. Seu pacote está pronto para download.",
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
