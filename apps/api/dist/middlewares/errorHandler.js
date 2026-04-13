export function errorHandler(err, _req, res, _next) {
    if (typeof err === "object" &&
        err !== null &&
        ("type" in err || "status" in err) &&
        (err.type === "entity.too.large" || err.status === 413)) {
        return res.status(413).json({ message: "Upload is too large. Please use a smaller file or increase REQUEST_BODY_LIMIT_MB." });
    }
    const message = err instanceof Error ? err.message : "Internal server error";
    res.status(500).json({ message });
}
