import { Router } from "express";
import { marketplaceController } from "./marketplace.controller";

const router = Router();

// GET /api/marketplace/solutions
router.get("/solutions", marketplaceController.listSolutions);

// GET /api/marketplace/solutions/:id
router.get("/solutions/:id", marketplaceController.getSolutionById);

// POST /api/marketplace/solutions
router.post("/solutions", marketplaceController.createSolution);

export { router as marketplaceRoutes };
