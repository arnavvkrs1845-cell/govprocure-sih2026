import { Router } from "express";
import { pilotController } from "./pilot.controller";

const router = Router();

// ---- Applications Endpoints ----
// POST /api/pilots/apply
router.post("/apply", pilotController.applyToChallenge);

// GET /api/pilots/applications/startup/:startupId
router.get("/applications/startup/:startupId", pilotController.getStartupApplications);

// GET /api/pilots/applications/challenge/:challengeId
router.get("/applications/challenge/:challengeId", pilotController.getChallengeApplications);

// PUT /api/pilots/applications/:id/status
router.put("/applications/:id/status", pilotController.updateApplicationStatus);

// ---- Pilot Sandbox & Milestone Endpoints ----
// POST /api/pilots/initiate
router.post("/initiate", pilotController.initiatePilot);

// GET /api/pilots
router.get("/", pilotController.listPilots);

// GET /api/pilots/:id
router.get("/:id", pilotController.getPilotById);

// PUT /api/pilots/milestones/:id
router.put("/milestones/:id", pilotController.updateMilestone);

// POST /api/pilots/:id/evaluate
router.post("/:id/evaluate", pilotController.evaluatePilot);

// POST /api/pilots/ai-optimize-bid
router.post("/ai-optimize-bid", pilotController.optimizeBid);

// POST /api/pilots/startup-advisor
router.post("/startup-advisor", pilotController.askStartupAdvisor);

export { router as pilotRoutes };
