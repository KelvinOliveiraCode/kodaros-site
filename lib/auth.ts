import { createHash, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { isDatabaseConfigured, query } from "./db";
import {
  createLocalUser,
  findLocalUser,
  signPayload,
  verifySignedPayload,
} from "./local-store";
import { normalizeEmail } from "./security";

export const SESSION_COOKIE = "kodaros_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30;

export type SessionUser = { id: string; email: string };

type LocalSessionToken = {
  uid: string;
  email: string;
  exp: number;
};

export function hashSessionToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export { hashPassword, verifyPassword } from "./password";

async function cookieSecurityOptions() {
  let isHttps = process.env.NODE_ENV === "production";
  try {
    const reqHeaders = await headers();
    const proto = reqHeaders.get("x-forwarded-proto");
    if (proto === "https") isHttps = true;
    else if (proto === "http") isHttps = false;
  } catch {
    // Fallback to NODE_ENV check outside request context.
  }

  return {
    httpOnly: true,
    sameSite: isHttps ? ("none" as const) : ("lax" as const),
    secure: isHttps,
    ...(isHttps ? { partitioned: true } : {}),
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}

export async function createSession(userId: string, email?: string): Promise<void> {
  const store = await cookies();
  const options = await cookieSecurityOptions();

  if (!isDatabaseConfigured()) {
    if (!email) {
      throw new Error("Email is required for local session");
    }
    const token = signPayload({
      uid: userId,
      email: normalizeEmail(email),
      exp: Date.now() + SESSION_TTL_SECONDS * 1000,
    } satisfies LocalSessionToken);
    store.set(SESSION_COOKIE, token, options);
    return;
  }

  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000);

  await query(
    "insert into sessions (token_hash, user_id, expires_at) values ($1, $2, $3)",
    [hashSessionToken(token), userId, expiresAt],
  );

  store.set(SESSION_COOKIE, token, options);
}

export async function getSessionUser(): Promise<SessionUser | null> {
  try {
    const store = await cookies();
    const token = store.get(SESSION_COOKIE)?.value;
    if (!token) return null;

    if (!isDatabaseConfigured()) {
      const parsed = verifySignedPayload<LocalSessionToken>(token);
      if (!parsed || !parsed.uid || !parsed.email || parsed.exp <= Date.now()) {
        return null;
      }
      return { id: parsed.uid, email: parsed.email };
    }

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
      // Cookie will still be cleared below.
    }
  }

  store.delete(SESSION_COOKIE);
}

export async function findUserByEmail(email: string): Promise<
  { id: string; email: string; password_hash: string } | null
> {
  if (!isDatabaseConfigured()) {
    const local = findLocalUser(email);
    if (!local) return null;
    return { id: local.id, email: local.email, password_hash: local.passwordHash };
  }

  const result = await query<{ id: string; email: string; password_hash: string }>(
    "select id, email, password_hash from users where email = $1",
    [normalizeEmail(email)],
  );
  return result.rows[0] ?? null;
}

export async function createUser(email: string, passwordHash: string): Promise<SessionUser> {
  if (!isDatabaseConfigured()) {
    const user = createLocalUser(email, passwordHash);
    return { id: user.id, email: user.email };
  }

  const id = crypto.randomUUID();
  const normalized = normalizeEmail(email);
  const result = await query<{ id: string; email: string }>(
    "insert into users (id, email, password_hash) values ($1, $2, $3) returning id, email",
    [id, normalized, passwordHash],
  );
  return result.rows[0];
}
