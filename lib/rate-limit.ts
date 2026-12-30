interface RateLimitEntry {
  timestamps: number[];
}

const buckets = new Map<string, RateLimitEntry>();
const MAX_BUCKETS = 10_000;
const SWEEP_COOLDOWN_MS = 1000;
let lastSweepAt = 0;

function touchEntry(key: string, entry: RateLimitEntry) {
  // Refresh Map insertion order so active/blocked keys are not evicted ahead of idle keys
  buckets.delete(key);
  buckets.set(key, entry);
}

/**
 * In-memory sliding-window rate limiter suitable for single-instance Node servers.
 * NOTE: For multi-instance / serverless production deployments, replace with a
 * shared backing store (e.g., Upstash Redis).
 */
export function checkRateLimit(
  key: string,
  { maxRequests = 5, windowMs = 15 * 60 * 1000 }: { maxRequests?: number; windowMs?: number } = {},
  now = Date.now()
): { allowed: boolean; retryAfterSeconds: number } {
  const safeMax = Math.max(1, Math.floor(maxRequests));
  const safeWindow = Math.max(1, Math.floor(windowMs));
  const cutoff = now - safeWindow;

  // Bound memory usage against high-cardinality IP floods without letting floods evict active offenders
  if (buckets.size >= MAX_BUCKETS && !buckets.has(key)) {
    if (now - lastSweepAt >= SWEEP_COOLDOWN_MS || lastSweepAt > now) {
      lastSweepAt = now;
      for (const [k, entry] of buckets) {
        entry.timestamps = entry.timestamps.filter((t) => t > cutoff);
        if (entry.timestamps.length === 0) buckets.delete(k);
      }
    }
    if (buckets.size >= MAX_BUCKETS) {
      // Prefer evicting an unblocked bucket first so flooding cannot unblock rate-limited attackers
      let evictKey: string | undefined;
      for (const [k, entry] of buckets) {
        if (entry.timestamps.length < safeMax) {
          evictKey = k;
          break;
        }
      }
      if (evictKey === undefined) {
        evictKey = buckets.keys().next().value;
      }
      if (evictKey !== undefined) buckets.delete(evictKey);
    }
  }

  const entry = buckets.get(key) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((t) => t > cutoff);

  if (entry.timestamps.length >= safeMax) {
    const oldest = entry.timestamps[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + safeWindow - now) / 1000));
    touchEntry(key, entry);
    return { allowed: false, retryAfterSeconds };
  }

  entry.timestamps.push(now);
  touchEntry(key, entry);
  return { allowed: true, retryAfterSeconds: 0 };
}
