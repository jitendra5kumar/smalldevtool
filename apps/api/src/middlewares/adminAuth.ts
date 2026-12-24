import { createHash, timingSafeEqual } from "crypto";
import { NextFunction, Request, Response } from "express";
import { env } from "../config/env.js";

const digest = (value: string) => createHash("sha256").update(value).digest();

/** True only when ADMIN_API_TOKEN is configured and the request carries it as a Bearer token. */
export function isAdminRequest(req: Request): boolean {
  if (!env.adminApiToken) return false;
  const match = /^Bearer\s+(.+)$/i.exec(req.headers.authorization || "");
  return !!match && timingSafeEqual(digest(match[1].trim()), digest(env.adminApiToken));
}

/** Guards admin-only routes. Stays locked when the token is not configured. */
export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!env.adminApiToken) {
    return res.status(503).json({ message: "Admin access is not configured. Set ADMIN_API_TOKEN on the API server." });
  }
  if (!isAdminRequest(req)) return res.status(401).json({ message: "Invalid or missing admin token" });
  return next();
}
