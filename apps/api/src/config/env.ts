import dotenv from "dotenv";

dotenv.config({ path: "../../.env" });

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 8082),
  requestBodyLimitMb: Number(process.env.REQUEST_BODY_LIMIT_MB || 32),
  // Prefer MONGO_URL (Atlas style). Fall back to MONGO_URI for compatibility.
  mongoUri: process.env.MONGO_URL || process.env.MONGO_URI || "mongodb://localhost:27017/toolsdb",
  redisUrl: process.env.REDIS_URL || "redis://localhost:6379",
  openaiApiKey: process.env.OPENAI_API_KEY || "",
  openaiModel: process.env.OPENAI_MODEL || "gpt-4o-mini",
  // Shared secret for creating, editing and deleting blog posts. Empty = admin API locked.
  adminApiToken: (process.env.ADMIN_API_TOKEN || "").trim(),
  redisRequired:
    typeof process.env.REDIS_REQUIRED === "string"
      ? process.env.REDIS_REQUIRED === "true"
      : (process.env.NODE_ENV || "development") === "production",
  frontendOrigin: process.env.FRONTEND_ORIGIN || "http://localhost:3000",
  cacheTtlSeconds: Number(process.env.CACHE_TTL_SECONDS || 300)
};
