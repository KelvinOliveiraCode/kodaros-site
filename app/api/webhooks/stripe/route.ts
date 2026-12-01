import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { hasProcessedEvent, grant, markEventProcessed } from "@/lib/entitlements";
import { getStripeClient, skillIdSchema } from "@/lib/payment";
import { requireEnv } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<NextResponse> {
  const signature = request.headers.get("stripe-signature");
  if (signature === null) {
    return NextResponse.json({ error: "Missing Stripe signature" }, { status: 400 });
  }

  const payload = await request.text();

  let event: Stripe.Event;
  try {
    event = getStripeClient().webhooks.constructEvent(
      payload,
      signature,
      requireEnv("STRIPE_WEBHOOK_SECRET"),
    );
  } catch {
    return NextResponse.json({ error: "Invalid Stripe signature" }, { status: 400 });
  }

  if (hasProcessedEvent(event.id)) {
    return NextResponse.json({ received: true, duplicate: true });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded": {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.payment_status !== "paid") {
          break;
        }
        const skillId = skillIdSchema.safeParse(session.metadata?.skillId);
        const email = session.customer_details?.email ?? session.customer_email;
        if (skillId.success && email) {
          grant(email, skillId.data);
        }
        break;
      }
      default:
        break;
    }
  } catch {
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }

  markEventProcessed(event.id);
  return NextResponse.json({ received: true });
}
