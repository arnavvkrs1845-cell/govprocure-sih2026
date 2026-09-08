import { Router } from "express";
import { analyticsController } from "./analytics.controller";

const router = Router();

// GET /api/analytics/overview
router.get("/overview", analyticsController.getOverview);

// POST /api/analytics/startup-diagnostic
router.post("/startup-diagnostic", analyticsController.startupDiagnostic);

export { router as analyticsRoutes };
