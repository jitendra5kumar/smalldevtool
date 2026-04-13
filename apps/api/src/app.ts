import cors from "cors";
import express from "express";
import helmet from "helmet";
import mongoSanitize from "express-mongo-sanitize";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import { env } from "./config/env.js";
import toolsRouter from "./routes/tools.js";
import blogsRouter from "./routes/blogs.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();
const bodyLimit = `${Math.max(1, env.requestBodyLimitMb)}mb`;

app.set("trust proxy", 1);
app.use(helmet());
app.use(
  cors({
    origin: env.frontendOrigin,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  })
);
app.use(express.json({ limit: bodyLimit }));
app.use(express.urlencoded({ extended: true, limit: bodyLimit }));
app.use(mongoSanitize());
app.use(morgan("combined"));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 400,
    standardHeaders: true,
    legacyHeaders: false
  })
);

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.get("/api/ip", (req, res) => {
  // Try multiple headers to get real client IP
  let ip =
    (req.headers["cf-connecting-ip"] as string) || // CloudFlare
    (req.headers["x-real-ip"] as string) || // Nginx
    (req.headers["x-forwarded-for"] as string) || // Proxy
    req.socket.remoteAddress ||
    null;

  // agar multiple IP ho to first lo
  if (ip && typeof ip === "string" && ip.includes(",")) {
    ip = ip.split(",")[0].trim();
  }

  // IPv6 to IPv4 conversion (::1 to 127.0.0.1)
  if (ip === "::1") {
    ip = "127.0.0.1";
  }

  // Remove IPv6 prefix if present
  if (typeof ip === "string" && ip.startsWith("::ffff:")) {
    ip = ip.substring(7);
  }

  res.json({
    success: true,
    ip: ip || "unknown"
  });
});

app.get("/api/user-location", async (req, res) => {
  try {
    // Get user's real IP using improved logic
    let ip: any =
      (req.headers["cf-connecting-ip"] as string) || // CloudFlare
      (req.headers["x-real-ip"] as string) || // Nginx
      (req.headers["x-forwarded-for"] as string) || // Proxy
      req.socket.remoteAddress ||
      null;

    // agar multiple IP ho to first lo
    if (ip && typeof ip === "string" && ip.includes(",")) {
      ip = ip.split(",")[0].trim();
    }

    // IPv6 to IPv4 conversion (::1 to 127.0.0.1)
    if (ip === "::1") {
      ip = "127.0.0.1";
    }

    // Remove IPv6 prefix if present
    if (typeof ip === "string" && ip.startsWith("::ffff:")) {
      ip = ip.substring(7);
    }

    if (!ip) {
      return res.json({ status: "fail", message: "Unable to determine IP" });
    }

    // Now lookup this IP using ip-api.com
    const endpoint = `http://ip-api.com/json/${encodeURIComponent(String(ip))}?fields=status,message,query,country,regionName,city,zip,timezone,isp,org,as,lat,lon`;

    const response = await fetch(endpoint);
    if (!response.ok) {
      return res.json({ status: "fail", message: "Unable to fetch location data" });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.json({ status: "fail", message: "Error fetching location" });
  }
});
app.use("/api/tools", toolsRouter);
app.use("/api/blogs", blogsRouter);
app.use(errorHandler);

export default app;
