import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { hasHotmartProducts, hotmartCheckoutUrl } from "@/lib/hotmart";
import { checkoutSchema, createCheckoutSession } from "@/lib/payment";
import { isSameOrigin, rateLimit } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<NextResponse> {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Origem não permitida" }, { status: 403 });
  }
  if (!rateLimit(request, "checkout", 10)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid skillId" }, { status: 400 });
  }

  const provider =
    process.env.PAYMENT_PROVIDER === "stripe"
      ? "stripe"
      : process.env.PAYMENT_PROVIDER === "hotmart" || hasHotmartProducts()
        ? "hotmart"
        : "stripe";

  if (provider === "hotmart") {
    const url = hotmartCheckoutUrl(parsed.data.skillId);
    if (!url) {
      return NextResponse.json(
        { error: "O checkout da Hotmart ainda não está configurado para esta skill." },
        { status: 503 },
      );
    }
    return NextResponse.json({ url, provider: "hotmart" });
  }

  try {
    const user = await getSessionUser();
    const { url, sessionId } = await createCheckoutSession({
      ...parsed.data,
      email: parsed.data.email ?? user?.email,
    });
    return NextResponse.json({ url, sessionId, provider: "stripe" });
  } catch (error) {
    console.error("checkout failed", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ error: "Checkout unavailable" }, { status: 500 });
  }
}
