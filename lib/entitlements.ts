import { skillIdSchema, type SkillId } from "./payment";
import { hashToken, normalizeEmail, randomToken } from "./security";

// Development only: these Maps vanish on restart and are not shared across instances.
// Production must replace them with Postgres tables for entitlements, download tokens, and processed events.

type Entitlement = { email: string; skillId: SkillId; grantedAt: number };
type DownloadToken = { email: string; skillId: SkillId; expiresAt: number };

const KEY_SEPARATOR = "\u0000";
const MAX_PROCESSED_EVENTS = 10_000;
export const DOWNLOAD_TOKEN_TTL_MS = 5 * 60 * 1000;

const entitlements = new Map<string, Entitlement>();
const downloadTokens = new Map<string, DownloadToken>();
const processedEvents = new Set<string>();

function entitlementKey(email: string, skillId: SkillId): string {
  return normalizeEmail(email) + KEY_SEPARATOR + skillId;
}

export function grant(email: string, skillId: SkillId): void {
  skillIdSchema.parse(skillId);
  entitlements.set(entitlementKey(email, skillId), {
    email: normalizeEmail(email),
    skillId,
    grantedAt: Date.now(),
  });
}

export function has(email: string, skillId: SkillId): boolean {
  return entitlements.has(entitlementKey(email, skillId));
}

export function issueDownloadToken(email: string, skillId: SkillId): string {
  if (!has(email, skillId)) {
    throw new Error("No entitlement for this skill");
  }

  const now = Date.now();
  for (const [hash, token] of downloadTokens) {
    if (token.expiresAt <= now) {
      downloadTokens.delete(hash);
    }
  }

  const token = randomToken(32);
  downloadTokens.set(hashToken(token), {
    email: normalizeEmail(email),
    skillId,
    expiresAt: now + DOWNLOAD_TOKEN_TTL_MS,
  });
  return token;
}

export function consumeDownloadToken(token: string, skillId: SkillId): string | null {
  const hash = hashToken(token);
  const record = downloadTokens.get(hash);
  if (record === undefined || record.skillId !== skillId || record.expiresAt <= Date.now()) {
    return null;
  }
  downloadTokens.delete(hash);
  return record.email;
}

export function hasProcessedEvent(eventId: string): boolean {
  return processedEvents.has(eventId);
}

export function markEventProcessed(eventId: string): void {
  processedEvents.add(eventId);
  while (processedEvents.size > MAX_PROCESSED_EVENTS) {
    const oldest = processedEvents.values().next();
    if (oldest.done === true) {
      break;
    }
    processedEvents.delete(oldest.value);
  }
}
