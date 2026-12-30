import type { Request } from "express";

/**
 * Address of the visitor. Any header can be faked by the client unless the platform in front of
 * the server overwrites it, so exactly one header is trusted and it has to be named in
 * CLIENT_IP_HEADER (Vercel: x-forwarded-for). Without it, Express reads the address that the
 * reverse proxy in front of the server added.
 */
export function clientIp(req: Request) {
  const header = (process.env.CLIENT_IP_HEADER || "").toLowerCase();
  const value = header ? String(req.headers[header] || "").split(",")[0].trim() : "";
  return (value || req.ip || "").replace(/^::ffff:/, "");
}
