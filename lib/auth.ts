import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { isDatabaseConfigured, query } from "./db";
import { normalizeEmail } from "./security";

export const SESSION_COOKIE = "kodaros_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30;

export type SessionUser = { id: string; email: string };

export function hashSessionToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export { hashPassword, verifyPassword } from "./password";

export async function createSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000);

  await query(
    "insert into sessions (token_hash, user_id, expires_at) values ($1, $2, $3)",
    [hashSessionToken(token), userId, expiresAt],
  );

  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function getSessionUser(): Promise<SessionUser | null> {
  if (!isDatabaseConfigured()) return null;

  try {
    const store = await cookies();
    const token = store.get(SESSION_COOKIE)?.value;
    if (!token) return null;

    const result = await query<{ id: string; email: string }>(
      "select u.id, u.email from sessions s join users u on u.id = s.user_id where s.token_hash = $1 and s.expires_at > now()",
      [hashSessionToken(token)],
    );
    return result.rows[0] ?? null;
  } catch {
    return null;
  }
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;

  if (token && isDatabaseConfigured()) {
    try {
      await query("delete from sessions where token_hash = $1", [hashSessionToken(token)]);
    } catch {
      // O cookie é removido de qualquer forma.
    }
  }

  store.delete(SESSION_COOKIE);
}

export async function findUserByEmail(email: string): Promise<
  { id: string; email: string; password_hash: string } | null
> {
  const result = await query<{ id: string; email: string; password_hash: string }>(
    "select id, email, password_hash from users where email = $1",
    [normalizeEmail(email)],
  );
  return result.rows[0] ?? null;
}

export async function createUser(email: string, passwordHash: string): Promise<SessionUser> {
  const id = crypto.randomUUID();
  const normalized = normalizeEmail(email);
  const result = await query<{ id: string; email: string }>(
    "insert into users (id, email, password_hash) values ($1, $2, $3) returning id, email",
    [id, normalized, passwordHash],
  );
  return result.rows[0];
}
