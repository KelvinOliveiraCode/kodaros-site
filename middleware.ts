import { NextResponse, type NextRequest } from "next/server";

const WINDOW_MS = 60_000;
const LIMITS: Readonly<Record<string, number>> = {
  "/api/checkout": 10,
  "/api/download": 30,
};
const MAX_TRACKED_IPS = 5_000;

const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self' https://*.stripe.com",
  "script-src 'self' 'unsafe-inline' https://*.stripe.com",
  "style-src 'self' 'unsafe-inline' https://*.stripe.com",
  "img-src 'self' data: https://*.stripe.com",
  "font-src 'self' data:",
  "connect-src 'self' https://*.stripe.com",
  "frame-src 'self' https://*.stripe.com",
].join("; ");

const HEADERS: Readonly<Record<string, string>> = {
  "Content-Security-Policy": CSP,
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(self)",
  "X-Frame-Options": "DENY",
};

// Development only: each instance keeps its own counters.
// Production must replace this Map with a shared store such as Redis or Upstash.
const hits = new Map<string, { count: number; resetAt: number }>();

function applyHeaders(response: NextResponse): void {
  for (const [name, value] of Object.entries(HEADERS)) {
    response.headers.set(name, value);
  }
}

export function middleware(request: NextRequest): NextResponse {
  const path = request.nextUrl.pathname.replace(/\/$/, "");
  const limit = LIMITS[path];
  const response = NextResponse.next();
  applyHeaders(response);

  if (limit === undefined) {
    return response;
  }

  const now = Date.now();
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const key = path + ":" + ip;
  const current = hits.get(key);

  if (current === undefined || current.resetAt <= now) {
    if (hits.size >= MAX_TRACKED_IPS) {
      hits.clear();
    }
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return response;
  }

  if (current.count >= limit) {
    const retryAfter = Math.ceil((current.resetAt - now) / 1000);
    const limited = NextResponse.json(
      { error: "Too many requests" },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
    applyHeaders(limited);
    return limited;
  }

  current.count += 1;
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
