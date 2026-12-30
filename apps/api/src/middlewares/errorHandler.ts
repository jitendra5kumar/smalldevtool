import { NextFunction, Request, Response } from "express";
import { HttpError } from "../utils/httpError.js";

export function errorHandler(err: unknown, req: Request, res: Response, next: NextFunction) {
  if (res.headersSent) return next(err);
  if (err instanceof HttpError) return res.status(err.status).json({ message: err.message });

  // Errors of the body parser.
  const type = (err as { type?: string } | null)?.type;
  if (type === "entity.too.large") return res.status(413).json({ message: "This upload is too large. Please use a smaller file." });
  if (type === "entity.parse.failed" || type === "encoding.unsupported" || type === "charset.unsupported" || type === "request.aborted") {
    return res.status(400).json({ message: "The request could not be read." });
  }

  // Details stay in the log: they can contain paths, addresses or keys.
  console.error(`${req.method} ${req.path} failed`, err);
  return res.status(500).json({ message: "Something went wrong on our server. Please try again." });
}
