import { NextFunction, Request, Response } from "express";

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (
    typeof err === "object" &&
    err !== null &&
    ("type" in err || "status" in err) &&
    ((err as { type?: string }).type === "entity.too.large" || (err as { status?: number }).status === 413)
  ) {
    return res.status(413).json({ message: "Upload is too large. Please use a smaller file or increase REQUEST_BODY_LIMIT_MB." });
  }

  const message = err instanceof Error ? err.message : "Internal server error";
  const status = (err as { status?: number } | null)?.status === 503 ? 503 : 500;
  res.status(status).json({ message });
}
