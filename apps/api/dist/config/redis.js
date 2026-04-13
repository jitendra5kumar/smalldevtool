import { Redis } from "ioredis";
import { env } from "./env.js";
export const redis = new Redis(env.redisUrl, {
    lazyConnect: true,
    retryStrategy: env.redisRequired ? (times) => Math.min(times * 100, 2000) : undefined,
    maxRetriesPerRequest: 2,
    enableReadyCheck: true
});
let redisAvailable = false;
redis.on("ready", () => {
    redisAvailable = true;
    console.log("Redis connected");
});
redis.on("error", (error) => {
    redisAvailable = false;
    if (env.redisRequired) {
        console.error("Redis error", error.message);
        return;
    }
    // Redis is optional in non-required mode; stay silent and continue.
});
export function isRedisAvailable() {
    return redisAvailable && redis.status === "ready";
}
export async function connectRedis() {
    if (isRedisAvailable()) {
        return;
    }
    try {
        if (redis.status !== "ready") {
            await redis.connect();
        }
    }
    catch (error) {
        redisAvailable = false;
        if (env.redisRequired) {
            throw error;
        }
        // Redis is optional in non-required mode; continue without cache.
    }
}
