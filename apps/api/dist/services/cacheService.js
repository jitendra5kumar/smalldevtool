import { isRedisAvailable, redis } from "../config/redis.js";
import { env } from "../config/env.js";
export async function getFromCache(key) {
    if (!isRedisAvailable()) {
        return null;
    }
    try {
        const payload = await redis.get(key);
        return payload ? JSON.parse(payload) : null;
    }
    catch {
        return null;
    }
}
export async function setToCache(key, value, ttlSeconds = env.cacheTtlSeconds) {
    if (!isRedisAvailable()) {
        return;
    }
    try {
        await redis.set(key, JSON.stringify(value), "EX", ttlSeconds);
    }
    catch {
        // Cache failures should not break tool responses.
    }
}
