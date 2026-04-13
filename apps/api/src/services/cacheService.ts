import { isRedisAvailable, redis } from "../config/redis.js";
import { env } from "../config/env.js";

export async function getFromCache<T>(key: string): Promise<T | null> {
  if (!isRedisAvailable()) {
    return null;
  }

  try {
    const payload = await redis.get(key);
    return payload ? (JSON.parse(payload) as T) : null;
  } catch {
    return null;
  }
}

export async function setToCache<T>(key: string, value: T, ttlSeconds = env.cacheTtlSeconds) {
  if (!isRedisAvailable()) {
    return;
  }

  try {
    await redis.set(key, JSON.stringify(value), "EX", ttlSeconds);
  } catch {
    // Cache failures should not break tool responses.
  }
}
