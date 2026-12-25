import { NextFunction, Request, Response } from "express";

/**
 * Express 4 does not catch rejected promises from async handlers. Without this wrapper a single
 * failed tool run becomes an unhandled rejection, which terminates the Node process.
 */
export function asyncHandler(handler: (req: Request, res: Response) => Promise<unknown>) {
  return (req: Request, res: Response, next: NextFunction) => {
    handler(req, res).catch(next);
  };
}
