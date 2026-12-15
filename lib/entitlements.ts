import type Stripe from "stripe";
import { isDatabaseConfigured, query } from "./db";
import { skillIdSchema } from "./payment";
import type { SkillId } from "./skills";
import { hashToken, normalizeEmail, randomToken } from "./security";

export const DOWNLOAD_TOKEN_TTL_MS = 5 * 60 * 1000;

type MemoryEntitlement = { email: string; skillId: SkillId; grantedAt: number };
type MemoryToken = { email: string; skillId: SkillId; expiresAt: number };

const memory = {
  entitlements: new Map<string, MemoryEntitlement>(),
  tokens: new Map<string, MemoryToken>(),
  events: new Set<string>(),
};

const MEMORY_LIMIT = 10_000;

function useMemory(): boolean {
  return !isDatabaseConfigured() && process.env.NODE_ENV !== "production";
}

function requireStorage(): void {
  if (!isDatabaseConfigured() && !useMemory()) {
    throw new Error("DATABASE_URL is not configured");
  }
}

function key(email: string, skillId: string): string {
  return normalizeEmail(email) + "\u0000" + skillId;
}

export async function grant(
  email: string,
  skillId: SkillId,
  options: {
    provider?: "stripe" | "hotmart";
    externalId?: string;
    stripeSessionId?: string;
    amountCents?: number;
    currency?: string;
  } = {},
): Promise<void> {
  skillIdSchema.parse(skillId);
  requireStorage();

  const normalized = normalizeEmail(email);

  if (useMemory()) {
    if (memory.entitlements.size >= MEMORY_LIMIT) memory.entitlements.clear();
    memory.entitlements.set(key(normalized, skillId), {
      email: normalized,
      skillId,
      grantedAt: Date.now(),
    });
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
  if (useMemory()) {
    return memory.entitlements.has(key(email, skillId));
  }
  if (!isDatabaseConfigured()) return false;

  const result = await query(
    "select 1 from purchases where email = $1 and skill_id = $2 limit 1",
    [normalizeEmail(email), skillId],
  );
  return result.rowCount !== null && result.rowCount > 0;
}

export async function listPurchases(email: string): Promise<
  Array<{ skillId: string; grantedAt: string }>
> {
  if (useMemory()) {
    return [...memory.entitlements.values()]
      .filter((entry) => entry.email === normalizeEmail(email))
      .map((entry) => ({ skillId: entry.skillId, grantedAt: new Date(entry.grantedAt).toISOString() }));
  }
  if (!isDatabaseConfigured()) return [];

  const result = await query<{ skill_id: string; granted_at: string }>(
    "select skill_id, min(created_at)::text as granted_at from purchases where email = $1 group by skill_id order by granted_at desc",
    [normalizeEmail(email)],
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
    for (const [hash, entry] of memory.tokens) {
      if (entry.expiresAt <= Date.now()) memory.tokens.delete(hash);
    }
    memory.tokens.set(tokenHash, {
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
    const entry = memory.tokens.get(tokenHash);
    if (!entry || entry.skillId !== skillId || entry.expiresAt <= Date.now()) return null;
    memory.tokens.delete(tokenHash);
    return entry.email;
  }
  if (!isDatabaseConfigured()) return null;

  const result = await query<{ email: string }>(
    "update download_tokens set consumed_at = now() where token_hash = $1 and skill_id = $2 and consumed_at is null and expires_at > now() returning email",
    [tokenHash, skillId],
  );
  return result.rows[0]?.email ?? null;
}

export async function hasProcessedEvent(eventId: string): Promise<boolean> {
  if (useMemory()) return memory.events.has(eventId);
  if (!isDatabaseConfigured()) return false;

  const result = await query("select 1 from processed_events where event_id = $1", [eventId]);
  return result.rowCount !== null && result.rowCount > 0;
}

export async function markEventProcessed(eventId: string): Promise<void> {
  if (useMemory()) {
    memory.events.add(eventId);
    return;
  }
  if (!isDatabaseConfigured()) return;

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
