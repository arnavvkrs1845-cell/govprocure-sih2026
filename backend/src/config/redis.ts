// Redis Configuration — GovProcure
// Redis client for caching, sessions, and pub/sub
// TODO: Implement Redis client with connection management

// import Redis from "ioredis";
// import { logger } from "../utils/logger";

// const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

// redis.on("connect", () => logger.info("✅ Connected to Redis"));
// redis.on("error", (err) => logger.error("❌ Redis error:", err));

// export async function connectRedis(): Promise<void> {
//   // Connection happens automatically, just verify
//   await redis.ping();
// }

// // Cache helpers
// export async function cacheGet<T>(key: string): Promise<T | null> {
//   const data = await redis.get(key);
//   return data ? JSON.parse(data) : null;
// }

// export async function cacheSet(key: string, value: any, ttlSeconds = 3600): Promise<void> {
//   await redis.setex(key, ttlSeconds, JSON.stringify(value));
// }

// export async function cacheDelete(key: string): Promise<void> {
//   await redis.del(key);
// }

// export { redis };

export {};
