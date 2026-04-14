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


app.use("/api/tools", toolsRouter);
app.use("/api/blogs", blogsRouter);
app.use(errorHandler);

export default app;
