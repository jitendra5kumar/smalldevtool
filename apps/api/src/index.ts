import app from "./app.js";
import { AddressInfo } from "node:net";
import dns from "node:dns";
import { connectMongo } from "./config/db.js";
import { env } from "./config/env.js";
import { connectRedis } from "./config/redis.js";
import { scheduleTempCleanup } from "./utils/fileCleanup.js";

function configureDnsFallback() {
  const configured = dns.getServers();
  const loopbackServers = new Set(["127.0.0.1", "::1"]);
  const onlyLoopback =
    configured.length > 0 && configured.every((server) => loopbackServers.has(server));

  if (!onlyLoopback) return;

  const fallbackServers = ["1.1.1.1", "8.8.8.8"];
  dns.setServers(fallbackServers);
  console.warn(
    `Node DNS was set to loopback only (${configured.join(", ")}). Using fallback DNS: ${fallbackServers.join(
      ", "
    )}`
  );
}

async function bootstrap() {
  configureDnsFallback();
  await Promise.all([connectMongo(), connectRedis()]);

  const server = app.listen(env.port, () => {
    console.log(`API server running on port ${env.port}`);
  });

  // Periodically clean old files from temp directory to avoid disk buildup
  try {
    scheduleTempCleanup(15 * 60 * 1000, 60 * 60 * 1000); // run every 15m, remove files older than 1h
    console.log("Scheduled temp directory cleanup.");
  } catch (err) {
    console.warn("Failed to schedule temp cleanup", err);
  }

  server.on("error", (error: NodeJS.ErrnoException) => {
    if (error.code === "EADDRINUSE" && env.nodeEnv !== "production") {
      const fallbackPort = env.port + 1;
      console.warn(`Port ${env.port} is in use. Retrying on ${fallbackPort}...`);
      server.close(() => {
        const fallback = app.listen(fallbackPort, () => {
          const address = fallback.address() as AddressInfo | null;
          console.log(`API server running on port ${address?.port || fallbackPort}`);
        });
      });
      return;
    }

    console.error("Failed to start API server", error);
    process.exit(1);
  });
}

bootstrap().catch((err) => {
  console.error("Failed to start API", err);
  process.exit(1);
});
