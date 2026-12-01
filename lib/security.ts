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
