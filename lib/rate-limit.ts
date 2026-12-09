interface RateLimitBucket {
  timestamps: number[];
}

declare global {
  var _kavachxRateLimitStore: Map<string, RateLimitBucket> | undefined;
}

const store: Map<string, RateLimitBucket> =
  globalThis._kavachxRateLimitStore ?? new Map<string, RateLimitBucket>();

if (!globalThis._kavachxRateLimitStore) {
  globalThis._kavachxRateLimitStore = store;
}

const MAX_STORE_ENTRIES = 5000;

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

/**
 * In-memory sliding-window rate limiter keyed by scope + identifier.
 * Keeps memory bounded by pruning stale buckets when the map grows.
 */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
  now = Date.now()
): RateLimitResult {
  const cutoff = now - windowMs;

  if (store.size > MAX_STORE_ENTRIES) {
    for (const [k, bucket] of store.entries()) {
      const active = bucket.timestamps.filter((t) => t > cutoff);
      if (active.length === 0) {
        store.delete(k);
      } else {
        bucket.timestamps = active;
      }
    }
  }

  const bucket = store.get(key);
  const recent = bucket ? bucket.timestamps.filter((t) => t > cutoff) : [];

  if (recent.length >= limit) {
    const oldestActive = recent[0] ?? now;
    const retryAfterMs = Math.max(1000, oldestActive + windowMs - now);
    store.set(key, { timestamps: recent });
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
    };
  }

  recent.push(now);
  store.set(key, { timestamps: recent });

  return {
    allowed: true,
    remaining: Math.max(0, limit - recent.length),
    retryAfterSeconds: 0,
  };
}

export function resetRateLimitStore(): void {
  store.clear();
}

