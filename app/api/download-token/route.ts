import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { z } from "zod";
import {
  DOWNLOAD_TOKEN_TTL_MS,
  grantFromCheckoutSession,
  issueDownloadToken,
} from "@/lib/entitlements";
import { getStripeClient, skillIdSchema } from "@/lib/payment";
import { rateLimit } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const downloadTokenSchema = z
  .object({
    skillId: skillIdSchema,
    sessionId: z.string().regex(/^cs_[A-Za-z0-9_]+$/),
  })
  .strict();

export async function POST(request: Request): Promise<NextResponse> {
  if (!rateLimit(request, "download-token", 10)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = downloadTokenSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid token request" }, { status: 400 });
  }

  let session: Stripe.Checkout.Session;
  try {
    session = await getStripeClient().checkout.sessions.retrieve(parsed.data.sessionId);
  } catch (error) {
    console.error("session retrieve failed", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ error: "Checkout session unavailable" }, { status: 502 });
  }

  if (session.payment_status !== "paid") {
    return NextResponse.json({ error: "Checkout session is not paid" }, { status: 403 });
  }

  if (session.metadata?.skillId !== parsed.data.skillId) {
    return NextResponse.json({ error: "Skill does not match checkout session" }, { status: 403 });
  }

  try {
    const granted = await grantFromCheckoutSession(session);
    if (!granted) {
      return NextResponse.json({ error: "Checkout session has no email" }, { status: 422 });
    }

    const token = await issueDownloadToken(granted.email, granted.skillId);
    return NextResponse.json(
      { token, email: granted.email, expiresAt: new Date(Date.now() + DOWNLOAD_TOKEN_TTL_MS).toISOString() },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("download token failed", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ error: "Download token unavailable" }, { status: 500 });
  }
}
