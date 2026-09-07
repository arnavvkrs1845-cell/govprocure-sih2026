// marketplace.routes.ts — GovProcure
// Express router for discovery marketplace and AI matching

import { Router } from "express";
import { marketplaceController } from "./marketplace.controller";

const router = Router();

// AI Matching & Recommendations
router.get("/search", marketplaceController.search);
router.get("/match/:challengeId", marketplaceController.getMatches);
router.get("/recommend/department/:deptId", marketplaceController.getDepartmentRecommendations);

// CRUD Marketplace Solutions
router.get("/solutions", marketplaceController.listSolutions);
router.get("/solutions/:id", marketplaceController.getSolutionById);
router.post("/solutions", marketplaceController.createSolution);

export { router as marketplaceRoutes };
