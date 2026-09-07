import { Router } from "express";
import { departmentController } from "./department.controller";

const router = Router();

// Challenges endpoints
router.get("/challenges", departmentController.listChallenges);
router.get("/challenges/:id", departmentController.getChallengeById);
router.post("/challenges", departmentController.createChallenge);
router.post("/challenges/:id/ai-match", departmentController.matchStartupsForChallenge);

// Department profile endpoints
router.get("/departments/:id", departmentController.getDepartmentProfile);

export { router as departmentRoutes };
