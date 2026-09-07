import { Router } from "express";
import { analyticsController } from "./analytics.controller";

const router = Router();

// GET /api/analytics/overview
router.get("/overview", analyticsController.getOverview);

export { router as analyticsRoutes };
