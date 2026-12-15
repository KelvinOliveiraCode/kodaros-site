import { NextResponse } from "next/server";
import {
  HOTMART_PAID_EVENTS,
  HOTMART_PAID_STATUSES,
  hotmartWebhookSchema,
  skillIdForHotmartProduct,
  verifyHottok,
  hasHotmartWebhook,
} from "@/lib/hotmart";
import { grant, hasProcessedEvent, markEventProcessed } from "@/lib/entitlements";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<NextResponse> {
  if (!hasHotmartWebhook()) {
    return NextResponse.json({ error: "HOTMART_HOTTOK is not configured" }, { status: 503 });
  }

  if (!verifyHottok(request.headers.get("x-hotmart-hottok"))) {
    return NextResponse.json({ error: "Invalid Hotmart token" }, { status: 401 });
  }

  const payload = await request.text();

  let event: ReturnType<typeof hotmartWebhookSchema.parse>;
  try {
    event = hotmartWebhookSchema.parse(JSON.parse(payload));
  } catch {
    return NextResponse.json({ error: "Invalid Hotmart payload" }, { status: 400 });
  }

  if (!HOTMART_PAID_EVENTS.has(event.event)) {
    return NextResponse.json({ received: true, ignored: event.event });
  }

  if (!HOTMART_PAID_STATUSES.has(event.data.purchase.status)) {
    return NextResponse.json({ received: true, ignored: event.data.purchase.status });
  }

  const skillId = skillIdForHotmartProduct({
    productId: event.data.product.id,
    ucode: event.data.product.ucode,
    offerCode: event.data.purchase.offer?.code,
  });

  if (!skillId) {
    console.error("hotmart product not mapped", event.data.product.id, event.data.product.ucode);
    return NextResponse.json({ error: "Hotmart product is not mapped to a skill" }, { status: 422 });
  }

  if (await hasProcessedEvent(event.id)) {
    return NextResponse.json({ received: true, duplicate: true });
  }

  const price = event.data.purchase.full_price ?? event.data.purchase.price;

  try {
    await grant(event.data.buyer.email, skillId, {
      provider: "hotmart",
      externalId: event.data.purchase.transaction,
      amountCents: price ? Math.round(price.value * 100) : undefined,
      currency: price?.currency_value?.toLowerCase(),
    });
  } catch (error) {
    console.error("hotmart grant failed", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ error: "Could not record purchase" }, { status: 500 });
  }

  await markEventProcessed(event.id);
  return NextResponse.json({ received: true });
}
