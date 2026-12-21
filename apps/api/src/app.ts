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

// Only set trust proxy once - use 1 for single proxy, true for multiple
app.set("trust proxy", true);
app.set("trust proxy", 1);

// Custom key generator for rate limiting with proper IP extraction
const getClientIp = (req: any) => {
  // Check for proxy headers in order of trust
  const ip =
    req.headers["cf-connecting-ip"] ||
    req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    req.headers["x-real-ip"] ||
    req.ip ||
    "unknown";
  return String(ip);
};

const allowedOrigins = new Set(
  [
    ...env.frontendOrigin.split(",").map((origin) => origin.trim()).filter(Boolean),
    "https://smalldevtool.com",
    "https://www.smalldevtool.com",
    "https://smalldevtool.vercel.app",
    "http://localhost:3000"
  ]
);

const corsOptions: Parameters<typeof cors>[0] = {
  origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
    if (
      !origin ||
      allowedOrigins.has(origin) ||
      /^https:\/\/smalldevtool(-[a-z0-9-]+)?\.vercel\.app$/i.test(origin)
    ) {
      callback(null, true);
      return;
    }
    callback(new Error(`Origin ${origin} not allowed by CORS`));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  credentials: true
};

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
  })
);
app.use(cors(corsOptions));
app.options("*", cors(corsOptions));
app.use(express.json({ limit: bodyLimit }));
app.use(express.urlencoded({ extended: true, limit: bodyLimit }));
app.use(mongoSanitize());
app.use(morgan("combined"));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 400,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req: any) => getClientIp(req),
    skip: (req: any) => {
      // Skip rate limiting for health check
      return req.path === "/health";
    }
  })
);

app.get("/health", (_req, res) => res.json({ status: "ok" }));


app.use("/api/tools", toolsRouter);
app.use("/api/blogs", blogsRouter);
app.use(errorHandler);

export default app;
