import cors from "cors";
import express from "express";
import helmet from "helmet";
import mongoSanitize from "express-mongo-sanitize";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import { env } from "./config/env.js";
import { expensiveTools } from "./services/expensiveTools.js";
import { clientIp } from "./utils/clientIp.js";
import toolsRouter from "./routes/tools.js";
import blogsRouter from "./routes/blogs.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();
const bodyLimit = `${Math.max(1, env.requestBodyLimitMb)}mb`;

// One reverse proxy (nginx) stands in front of the server.
app.set("trust proxy", 1);
app.disable("x-powered-by");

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
    // Without CORS headers the browser blocks the page from reading the answer.
    callback(null, false);
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "X-Requested-With", "X-Traffic-Source"],
  maxAge: 86400
};

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
  })
);
app.use(cors(corsOptions));
app.options("*", cors(corsOptions));
// The limits come before the body parser, so a blocked client cannot make the server read large uploads.
const limiter = (max: number, message: string) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => clientIp(req) || "unknown",
    skip: (req) => req.path === "/health",
    message: { message }
  });
app.use(morgan("combined"));
app.use(limiter(400, "Too many requests. Please wait a few minutes and try again."));
// These tools occupy a CPU core or cost money for every run.
app.use(
  [...expensiveTools].map((slug) => `/api/tools/${slug}`),
  limiter(60, "You have used this kind of tool many times in a row. Please wait a few minutes and try again.")
);
app.use(express.json({ limit: bodyLimit }));
app.use(mongoSanitize());

app.get("/health", (_req, res) => res.json({ status: "ok" }));


app.use("/api/tools", toolsRouter);
app.use("/api/blogs", blogsRouter);
app.use((_req, res) => res.status(404).json({ message: "Not found" }));
app.use(errorHandler);

export default app;
