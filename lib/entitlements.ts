import { cookies, headers } from "next/headers";
import type Stripe from "stripe";
import { isDatabaseConfigured, query } from "./db";
import {
  LOCAL_ENTITLEMENTS_COOKIE,
  addLocalPurchase,
  listLocalPurchases,
  signPayload,
  verifySignedPayload,
} from "./local-store";
import { skillIdSchema } from "./payment";
import type { SkillId } from "./skills";
import { hashToken, normalizeEmail, randomToken } from "./security";

export const DOWNLOAD_TOKEN_TTL_MS = 5 * 60 * 1000;

type MemoryToken = { email: string; skillId: SkillId; expiresAt: number };
type CookieEntitlement = { email: string; skillId: SkillId; grantedAt: string };

const globalForTokens = globalThis as unknown as {
  __kodarosTokens?: Map<string, MemoryToken>;
  __kodarosEvents?: Set<string>;
};

function getTokenMap(): Map<string, MemoryToken> {
  if (!globalForTokens.__kodarosTokens) {
    globalForTokens.__kodarosTokens = new Map();
  }
  return globalForTokens.__kodarosTokens;
}

function getEventSet(): Set<string> {
  if (!globalForTokens.__kodarosEvents) {
    globalForTokens.__kodarosEvents = new Set();
  }
  return globalForTokens.__kodarosEvents;
}

function useMemory(): boolean {
  return !isDatabaseConfigured();
}

async function readCookieEntitlements(): Promise<CookieEntitlement[]> {
  try {
    const store = await cookies();
    const raw = store.get(LOCAL_ENTITLEMENTS_COOKIE)?.value;
    const parsed = verifySignedPayload<CookieEntitlement[]>(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeCookieEntitlement(entry: CookieEntitlement): Promise<void> {
  try {
    const store = await cookies();
    const current = await readCookieEntitlements();
    const exists = current.some(
      (item) => item.email === entry.email && item.skillId === entry.skillId,
    );
    const updated = exists ? current : [entry, ...current].slice(0, 100);

    let isHttps = process.env.NODE_ENV === "production";
    try {
      const reqHeaders = await headers();
      const proto = reqHeaders.get("x-forwarded-proto");
      if (proto === "https") isHttps = true;
      else if (proto === "http") isHttps = false;
    } catch {
      // Outside request context
    }

    store.set(LOCAL_ENTITLEMENTS_COOKIE, signPayload(updated), {
      httpOnly: true,
      sameSite: isHttps ? ("none" as const) : ("lax" as const),
      secure: isHttps,
      ...(isHttps ? { partitioned: true } : {}),
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
  } catch {
    // Ignore when called outside cookie-mutable context
  }
}

export async function grant(
  email: string,
  skillId: SkillId,
  options: {
    provider?: "direct" | "stripe" | "hotmart";
    externalId?: string;
    stripeSessionId?: string;
    amountCents?: number;
    currency?: string;
  } = {},
): Promise<void> {
  skillIdSchema.parse(skillId);
  const normalized = normalizeEmail(email);

  if (useMemory()) {
    const grantedAt = new Date().toISOString();
    addLocalPurchase({
      email: normalized,
      skillId,
      grantedAt,
      provider: options.provider ?? "direct",
      externalId: options.externalId ?? "direct_" + normalized + "_" + skillId,
    });
    await writeCookieEntitlement({ email: normalized, skillId, grantedAt });
    return;
  }

  const externalId =
    options.externalId ?? options.stripeSessionId ?? "manual_" + normalized + "_" + skillId;
  await query(
    "insert into purchases (email, skill_id, provider, external_id, amount_cents, currency) values ($1, $2, $3, $4, $5, $6) on conflict (external_id) do nothing",
    [
      normalized,
      skillId,
      options.provider ?? "stripe",
      externalId,
      options.amountCents ?? 999,
      options.currency ?? "brl",
    ],
  );
}

export async function has(email: string, skillId: SkillId): Promise<boolean> {
  const normalized = normalizeEmail(email);
  if (useMemory()) {
    const inMemory = listLocalPurchases(normalized).some((entry) => entry.skillId === skillId);
    if (inMemory) return true;
    const fromCookie = await readCookieEntitlements();
    return fromCookie.some((entry) => entry.email === normalized && entry.skillId === skillId);
  }

  const result = await query(
    "select 1 from purchases where email = $1 and skill_id = $2 limit 1",
    [normalized, skillId],
  );
  return result.rowCount !== null && result.rowCount > 0;
}

export async function listPurchases(email: string): Promise<
  Array<{ skillId: string; grantedAt: string }>
> {
  const normalized = normalizeEmail(email);
  if (useMemory()) {
    const merged = new Map<string, string>();
    for (const item of await readCookieEntitlements()) {
      if (item.email === normalized) {
        merged.set(item.skillId, item.grantedAt);
      }
    }
    for (const item of listLocalPurchases(normalized)) {
      merged.set(item.skillId, item.grantedAt);
    }
    return [...merged.entries()]
      .map(([skillId, grantedAt]) => ({ skillId, grantedAt }))
      .sort((a, b) => (a.grantedAt < b.grantedAt ? 1 : -1));
  }

  const result = await query<{ skill_id: string; granted_at: string }>(
    "select skill_id, min(created_at)::text as granted_at from purchases where email = $1 group by skill_id order by granted_at desc",
    [normalized],
  );
  return result.rows.map((row) => ({ skillId: row.skill_id, grantedAt: row.granted_at }));
}

export async function issueDownloadToken(email: string, skillId: SkillId): Promise<string> {
  if (!(await has(email, skillId))) {
    throw new Error("No entitlement for this skill");
  }

  const token = randomToken(32);
  const tokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + DOWNLOAD_TOKEN_TTL_MS);

  if (useMemory()) {
    const tokens = getTokenMap();
    for (const [hash, entry] of tokens) {
      if (entry.expiresAt <= Date.now()) tokens.delete(hash);
    }
    tokens.set(tokenHash, {
      email: normalizeEmail(email),
      skillId,
      expiresAt: expiresAt.getTime(),
    });
    return token;
  }

  await query("delete from download_tokens where expires_at < now()");
  await query(
    "insert into download_tokens (token_hash, email, skill_id, expires_at) values ($1, $2, $3, $4)",
    [tokenHash, normalizeEmail(email), skillId, expiresAt],
  );
  return token;
}

export async function consumeDownloadToken(
  token: string,
  skillId: SkillId,
): Promise<string | null> {
  const tokenHash = hashToken(token);

  if (useMemory()) {
    const tokens = getTokenMap();
    const entry = tokens.get(tokenHash);
    if (!entry || entry.skillId !== skillId || entry.expiresAt <= Date.now()) return null;
    tokens.delete(tokenHash);
    return entry.email;
  }

  const result = await query<{ email: string }>(
    "update download_tokens set consumed_at = now() where token_hash = $1 and skill_id = $2 and consumed_at is null and expires_at > now() returning email",
    [tokenHash, skillId],
  );
  return result.rows[0]?.email ?? null;
}

export async function hasProcessedEvent(eventId: string): Promise<boolean> {
  if (useMemory()) return getEventSet().has(eventId);

  const result = await query("select 1 from processed_events where event_id = $1", [eventId]);
  return result.rowCount !== null && result.rowCount > 0;
}

export async function markEventProcessed(eventId: string): Promise<void> {
  if (useMemory()) {
    getEventSet().add(eventId);
    return;
  }

  await query(
    "insert into processed_events (event_id) values ($1) on conflict (event_id) do nothing",
    [eventId],
  );
}

export async function grantFromCheckoutSession(
  session: Stripe.Checkout.Session,
): Promise<{ email: string; skillId: SkillId } | null> {
  const skillId = skillIdSchema.safeParse(session.metadata?.skillId);
  const email = session.customer_details?.email ?? session.customer_email;
  if (!skillId.success || !email) return null;

  await grant(email, skillId.data, {
    provider: "stripe",
    externalId: session.id,
    amountCents: session.amount_total ?? 999,
    currency: session.currency ?? "brl",
  });

  return { email, skillId: skillId.data };
}
