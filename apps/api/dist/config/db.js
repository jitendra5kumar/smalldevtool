import mongoose from "mongoose";
import { env } from "./env.js";
export async function connectMongo() {
    await mongoose.connect(env.mongoUri, {
        maxPoolSize: 50,
        minPoolSize: 10,
        serverSelectionTimeoutMS: 5000
    });
}
