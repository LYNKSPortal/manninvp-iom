/**
 * Minimal in-memory rate limiter for form submission API routes.
 *
 * This is a best-effort deterrent suitable for a low-traffic marketing
 * site running on a single server instance. For production deployments
 * across multiple regions/instances, replace this with a shared store
 * (e.g. Redis / Upstash) behind the same `checkRateLimit` interface.
 */

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

const hits = new Map<string, number[]>();

export function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(key) ?? []).filter(
    (t) => now - t < WINDOW_MS
  );

  if (timestamps.length >= MAX_REQUESTS) {
    hits.set(key, timestamps);
    return false;
  }

  timestamps.push(now);
  hits.set(key, timestamps);
  return true;
}
