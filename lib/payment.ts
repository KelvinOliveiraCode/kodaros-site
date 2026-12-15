import { randomBytes } from "node:crypto";
import Stripe from "stripe";
import { z } from "zod";
import {
  SKILL_BY_ID,
  SKILL_CURRENCY,
  SKILL_PRICE_CENTS,
  isSkillId,
} from "./skills";

export { SKILL_CURRENCY, SKILL_PRICE_CENTS };
export { SKILL_IDS } from "./skills";

export const skillIdSchema = z
  .string()
  .refine(isSkillId, { message: "Unknown skill" });

export const checkoutSchema = z.object({
  skillId: skillIdSchema,
  email: z.email().optional(),
});

let client: Stripe | null = null;

export function getStripeClient(): Stripe {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is not configured");
  }
  if (client === null) {
    client = new Stripe(secretKey, {
      apiVersion: "2026-11-18.endive",
      typescript: true,
    });
  }
  return client;
}

function siteOrigin(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (!configured) {
    throw new Error("NEXT_PUBLIC_SITE_URL is not configured");
  }
  const origin = new URL(configured).origin;
  if (!origin.startsWith("http://") && !origin.startsWith("https://")) {
    throw new Error("NEXT_PUBLIC_SITE_URL must use http or https");
  }
  return origin;
}

function integrationIdentifier(): string {
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  const bytes = randomBytes(8);
  let suffix = "";
  for (const byte of bytes) {
    suffix += alphabet[byte % alphabet.length];
  }
  return "kodaros_" + suffix;
}

export async function createCheckoutSession(input: unknown): Promise<{ url: string; sessionId: string }> {
  const { skillId, email } = checkoutSchema.parse(input);
  const origin = siteOrigin();
  const skill = SKILL_BY_ID.get(skillId);
  if (!skill) {
    throw new Error("Unknown skill");
  }

  const session = await getStripeClient().checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: SKILL_CURRENCY,
          unit_amount: SKILL_PRICE_CENTS,
          product_data: {
            name: skill.name,
            description: skill.description.slice(0, 240),
          },
        },
      },
    ],
    customer_email: email,
    client_reference_id: skillId,
    metadata: email ? { skillId, email } : { skillId },
    success_url:
      origin +
      "/skills?checkout=success&session_id={CHECKOUT_SESSION_ID}&skillId=" +
      encodeURIComponent(skillId),
    cancel_url: origin + "/skills?checkout=cancelled",
    integration_identifier: integrationIdentifier(),
  });

  if (session.url === null) {
    throw new Error("Stripe did not return a checkout URL");
  }
  return { url: session.url, sessionId: session.id };
}
