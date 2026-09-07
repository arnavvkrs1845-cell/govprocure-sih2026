import { Router } from "express";
import { procurementController } from "./procurement.controller";

const router = Router();

// POST /api/procurement/award
router.post("/award", procurementController.awardContract);

// GET /api/procurement
router.get("/", procurementController.listProcurements);

// GET /api/procurement/:id
router.get("/:id", procurementController.getProcurementById);

// PUT /api/procurement/:id/stage
router.put("/:id/stage", procurementController.updateStage);

export { router as procurementRoutes };
