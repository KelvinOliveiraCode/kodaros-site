import { NextResponse } from "next/server";
import { checkoutSchema, createCheckoutSession } from "@/lib/payment";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<NextResponse> {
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

  try {
    const { url, sessionId } = await createCheckoutSession(parsed.data);
    return NextResponse.json({ url, sessionId });
  } catch (error) {
    console.error("checkout failed", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ error: "Checkout unavailable" }, { status: 500 });
  }
}
