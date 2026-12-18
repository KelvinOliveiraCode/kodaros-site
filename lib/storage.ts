import { SKILL_IDS, type SkillId } from "./skills";
import { skillIdSchema } from "./payment";
import { randomToken } from "./security";

export const SIGNED_URL_TTL_SECONDS = 60;
const PRIVATE_PATH_PREFIX = "private/skills";

export const PRIVATE_SKILL_PATHS: Readonly<Record<SkillId, string>> = Object.freeze(
  Object.fromEntries(SKILL_IDS.map((id) => [id, PRIVATE_PATH_PREFIX + "/" + id + ".zip"])) as Record<SkillId, string>,
);

const globalForStorage = globalThis as unknown as {
  __kodarosFileTokens?: Map<string, { skillId: SkillId; pathname: string; validUntil: number }>;
};

function getFileTokens() {
  if (!globalForStorage.__kodarosFileTokens) {
    globalForStorage.__kodarosFileTokens = new Map();
  }
  return globalForStorage.__kodarosFileTokens;
}

export function privatePathFor(skillId: SkillId): string {
  skillIdSchema.parse(skillId);
  const pathname = PRIVATE_SKILL_PATHS[skillId];
  if (pathname === undefined) {
    throw new Error("No private path for this skill");
  }
  return pathname;
}

export async function createSignedDownloadUrl(
  skillId: SkillId,
): Promise<{ url: string; expiresAt: string; fileToken: string }> {
  const pathname = privatePathFor(skillId);
  const validUntil = Date.now() + SIGNED_URL_TTL_SECONDS * 1000;
  const fileToken = randomToken(24);
  const tokens = getFileTokens();

  for (const [key, entry] of tokens) {
    if (entry.validUntil <= Date.now()) tokens.delete(key);
  }
  if (tokens.size >= 5_000) {
    tokens.clear();
  }

  tokens.set(fileToken, { skillId, pathname, validUntil });

  const url = `/api/download?skillId=${encodeURIComponent(skillId)}&fileToken=${encodeURIComponent(fileToken)}`;
  return { url, expiresAt: new Date(validUntil).toISOString(), fileToken };
}

export function verifySignedFileToken(fileToken: string, skillId: SkillId): boolean {
  const entry = getFileTokens().get(fileToken);
  if (!entry) return false;
  if (entry.skillId !== skillId || entry.validUntil <= Date.now()) {
    getFileTokens().delete(fileToken);
    return false;
  }
  return true;
}
