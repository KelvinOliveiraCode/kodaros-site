import { createHash, randomBytes } from "node:crypto";

export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(name + " is not configured");
  }
  return value;
}

export function randomToken(byteLength = 32): string {
  return randomBytes(byteLength).toString("base64url");
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

type RateHit = { count: number; resetAt: number };
const rateHits = new Map<string, RateHit>();
const RATE_WINDOW_MS = 60_000;

export function rateLimit(request: Request, key: string, limit: number): boolean {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const bucket = key + ":" + ip;
  const now = Date.now();
  const current = rateHits.get(bucket);
  if (current === undefined || current.resetAt <= now) {
    if (rateHits.size >= 5_000) rateHits.clear();
    rateHits.set(bucket, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (current.count >= limit) return false;
  current.count += 1;
  return true;
}

export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  let originUrl: URL;
  try {
    originUrl = new URL(origin);
  } catch {
    return false;
  }

  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = forwardedHost || request.headers.get("host");
  if (host && originUrl.host === host) {
    return true;
  }

  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (!configured) return false;
  try {
    return new URL(configured).origin === origin;
  } catch {
    return false;
  }
}
