import { z } from "zod";
const toolInputSchema = z.record(z.string().max(30_000_000));
export function validateToolInput(req, res, next) {
    const parsed = toolInputSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ message: "Invalid input payload" });
    }
    req.body = parsed.data;
    return next();
}
