import { issueSignedToken, presignUrl } from "@vercel/blob";
import { SKILL_IDS, type SkillId } from "./skills";
import { skillIdSchema } from "./payment";
import { requireEnv } from "./security";

export const SIGNED_URL_TTL_SECONDS = 60;
const PRIVATE_PATH_PREFIX = "private/skills";

export const PRIVATE_SKILL_PATHS: Readonly<Record<SkillId, string>> = Object.freeze(
  Object.fromEntries(SKILL_IDS.map((id) => [id, PRIVATE_PATH_PREFIX + "/" + id + ".zip"])) as Record<SkillId, string>,
);

export function privatePathFor(skillId: SkillId): string {
  skillIdSchema.parse(skillId);
  const pathname = PRIVATE_SKILL_PATHS[skillId];
  if (pathname === undefined) {
    throw new Error("No private path for this skill");
  }
  return pathname;
}

// Private blobs only. No public blob URL is derived from this module.
export async function createSignedDownloadUrl(skillId: SkillId): Promise<{ url: string; expiresAt: string }> {
  const pathname = privatePathFor(skillId);
  const validUntil = Date.now() + SIGNED_URL_TTL_SECONDS * 1000;

  const signedToken = await issueSignedToken({
    token: requireEnv("BLOB_READ_WRITE_TOKEN"),
    pathname,
    operations: ["get"],
    validUntil,
  });

  const { presignedUrl } = await presignUrl(signedToken, {
    access: "private",
    operation: "get",
    pathname,
    validUntil,
    useCache: false,
  });

  return { url: presignedUrl, expiresAt: new Date(validUntil).toISOString() };
}
