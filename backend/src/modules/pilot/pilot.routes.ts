// pilot.routes.ts — GovProcure
// TODO: Implement pilot routes

import { Router } from "express";
import { pilotController } from "./pilot.controller";

const router = Router();

// POST /api/pilots/apply
router.post("/apply", pilotController.applyToChallenge);

// GET /api/pilots/applications/startup/:startupId
router.get("/applications/startup/:startupId", pilotController.getStartupApplications);

// GET /api/pilots/applications/challenge/:challengeId
router.get("/applications/challenge/:challengeId", pilotController.getChallengeApplications);

// PUT /api/pilots/applications/:id/status
router.put("/applications/:id/status", pilotController.updateApplicationStatus);

export { router as pilotRoutes };
