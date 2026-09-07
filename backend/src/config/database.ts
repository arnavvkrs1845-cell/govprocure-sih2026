// Database Configuration — GovProcure
// Prisma client initialization and connection management
// TODO: Implement Prisma client singleton with connection pooling

// import { PrismaClient } from "@prisma/client";
// import { logger } from "../utils/logger";

// const prisma = new PrismaClient({
//   log: process.env.NODE_ENV === "development" ? ["query", "info", "warn", "error"] : ["error"],
// });

// export async function connectDatabase(): Promise<void> {
//   try {
//     await prisma.$connect();
//     logger.info("✅ Connected to PostgreSQL via Prisma");
//   } catch (error) {
//     logger.error("❌ Failed to connect to PostgreSQL:", error);
//     throw error;
//   }
// }

// export async function disconnectDatabase(): Promise<void> {
//   await prisma.$disconnect();
// }

// export { prisma };

export {};
