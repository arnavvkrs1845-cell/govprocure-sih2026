// Server Entry Point — GovProcure Backend
// Initializes database, Redis, and starts Express server
// TODO: Implement database connection, Redis connection, Socket.io setup

import { app } from "./app";
// import { connectDatabase } from "./config/database";
// import { connectRedis } from "./config/redis";
// import { env } from "./config/env";
// import { logger } from "./utils/logger";

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // TODO: Connect to PostgreSQL via Prisma
    // await connectDatabase();

    // TODO: Connect to Redis
    // await connectRedis();

    // TODO: Initialize Socket.io for real-time notifications

    app.listen(PORT, () => {
      console.log(`🚀 GovProcure API running on port ${PORT}`);
      console.log(`📋 Environment: ${process.env.NODE_ENV || "development"}`);
      console.log(`🔗 http://localhost:${PORT}/api`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
