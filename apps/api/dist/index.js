import app from "./app.js";
import { connectMongo } from "./config/db.js";
import { env } from "./config/env.js";
import { connectRedis } from "./config/redis.js";
async function bootstrap() {
    await Promise.all([connectMongo(), connectRedis()]);
    const server = app.listen(env.port, () => {
        console.log(`API server running on port ${env.port}`);
    });
    server.on("error", (error) => {
        if (error.code === "EADDRINUSE" && env.nodeEnv !== "production") {
            const fallbackPort = env.port + 1;
            console.warn(`Port ${env.port} is in use. Retrying on ${fallbackPort}...`);
            server.close(() => {
                const fallback = app.listen(fallbackPort, () => {
                    const address = fallback.address();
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
