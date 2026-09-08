import { Router } from "express";
import { consortiumController } from "./consortium.controller";

const router = Router();

// GET /api/consortium/similar-startups
// Get all peer startups with detailed similarity percentages & capability complementarity
router.get("/similar-startups", consortiumController.getSimilarStartups);

// POST /api/consortium/invite
// Send formal GFR 2017 consortium tender collaboration invite
router.post("/invite", consortiumController.sendConsortiumInvite);

// GET /api/consortium/invitations
// List all active collaboration invitations & agreements
router.get("/invitations", consortiumController.getInvitations);

// POST /api/consortium/calculate-synergy
// Real-time synergy calculator based on customized specialties
router.post("/calculate-synergy", consortiumController.calculateSynergy);

export { router as consortiumRoutes };
