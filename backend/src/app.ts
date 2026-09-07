// Express App Setup — GovProcure Backend
// Configures middleware, routes, and error handling
// TODO: Wire up all module routes and middleware

import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

// TODO: Import module routes
// import { authRoutes } from "./modules/auth/auth.routes";
// import { startupRoutes } from "./modules/startup/startup.routes";
// import { departmentRoutes } from "./modules/department/department.routes";
// import { marketplaceRoutes } from "./modules/marketplace/marketplace.routes";
// import { pilotRoutes } from "./modules/pilot/pilot.routes";
// import { procurementRoutes } from "./modules/procurement/procurement.routes";
// import { analyticsRoutes } from "./modules/analytics/analytics.routes";
// import { notificationRoutes } from "./modules/notification/notification.routes";
// import { documentRoutes } from "./modules/document/document.routes";
// import { scaleRoutes } from "./modules/scale/scale.routes";

// TODO: Import middleware
// import { errorHandler } from "./middleware/error.middleware";
// import { rateLimiter } from "./middleware/rateLimiter.middleware";

const app = express();

// ---- Global Middleware ----
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:3000", credentials: true }));
app.use(morgan("dev"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// TODO: Rate limiting
// app.use("/api", rateLimiter);

// ---- Health Check ----
app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "GovProcure API is running",
    timestamp: new Date().toISOString(),
    version: "0.1.0",
  });
});

// ---- API Routes ----
const API_PREFIX = "/api";

// TODO: Mount module routes
// app.use(`${API_PREFIX}/auth`, authRoutes);
// app.use(`${API_PREFIX}/startups`, startupRoutes);
// app.use(`${API_PREFIX}/departments`, departmentRoutes);
// app.use(`${API_PREFIX}/marketplace`, marketplaceRoutes);
// app.use(`${API_PREFIX}/pilots`, pilotRoutes);
// app.use(`${API_PREFIX}/procurement`, procurementRoutes);
// app.use(`${API_PREFIX}/analytics`, analyticsRoutes);
// app.use(`${API_PREFIX}/notifications`, notificationRoutes);
// app.use(`${API_PREFIX}/documents`, documentRoutes);
// app.use(`${API_PREFIX}/scale`, scaleRoutes);

// ---- 404 Handler ----
app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// TODO: Global error handler
// app.use(errorHandler);

export { app };
