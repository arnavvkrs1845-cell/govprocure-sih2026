import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const procurementController = {
  // POST /api/procurement/award
  // Department awards direct contract under GFR 2017 Rule 170 after successful pilot
  async awardContract(req: Request, res: Response) {
    try {
      const { pilotId, departmentId, contractValue, startDate, endDate, contractDoc } = req.body;

      if (!pilotId || !departmentId || !contractValue) {
        return res.status(400).json({
          success: false,
          message: "Missing required fields (pilotId, departmentId, contractValue)"
        });
      }

      // Verify pilot exists
      const pilot = await prisma.pilot.findUnique({
        where: { id: pilotId },
        include: { startup: true }
      });

      if (!pilot) {
        return res.status(404).json({ success: false, message: "Pilot not found" });
      }

      // Create procurement record
      const procurement = await prisma.procurement.create({
        data: {
          pilotId,
          departmentId,
          contractValue: Number(contractValue),
          stage: "award",
          gfrCompliant: true,
          emdWaived: true, // Rule 170: Startups exempted from EMD (Earnest Money Deposit)
          paymentStatus: "pending",
          contractDoc: contractDoc || "https://govprocure.gov.in/contracts/gfr-direct-award.pdf",
          startDate: startDate ? new Date(startDate) : new Date(),
          endDate: endDate ? new Date(endDate) : new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
          payments: {
            create: [
              {
                amount: Number(contractValue) * 0.3,
                milestone: "Tranche 1: Mobilization & License Issuance (30%)",
                status: "completed",
                paidAt: new Date()
              },
              {
                amount: Number(contractValue) * 0.4,
                milestone: "Tranche 2: City-Wide Scaling Deployment (40%)",
                status: "pending"
              },
              {
                amount: Number(contractValue) * 0.3,
                milestone: "Tranche 3: Annual SLA & Support Completion (30%)",
                status: "pending"
              }
            ]
          },
          auditLogs: {
            create: {
              action: "GFR_RULE_170_DIRECT_AWARD",
              description: `Direct public procurement contract awarded to ${pilot.startup.companyName} under Maharashtra Startup Procurement Sandbox framework. Prior turnover and experience waived.`,
              performedBy: "nodal.officer@maharashtra.gov.in"
            }
          }
        },
        include: {
          pilot: {
            include: { startup: true }
          },
          payments: true,
          auditLogs: true
        }
      });

      res.status(201).json({
        success: true,
        message: "Commercial contract awarded with full GFR 2017 compliance & EMD waiver.",
        data: procurement
      });
    } catch (error: any) {
      console.error("Award Contract Error:", error);
      res.status(500).json({ success: false, message: "Internal server error", error: error.message });
    }
  },

  // GET /api/procurement
  // List all procurements
  async listProcurements(req: Request, res: Response) {
    try {
      const { departmentId, stage } = req.query;

      const where: any = {};
      if (departmentId && typeof departmentId === "string") where.departmentId = departmentId;
      if (stage && typeof stage === "string") where.stage = stage;

      const procurements = await prisma.procurement.findMany({
        where,
        include: {
          pilot: {
            include: { startup: true }
          },
          department: true,
          payments: true
        },
        orderBy: { createdAt: "desc" }
      });

      res.status(200).json({ success: true, count: procurements.length, data: procurements });
    } catch (error: any) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  // GET /api/procurement/:id
  // Get detailed contract view
  async getProcurementById(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const procurement = await prisma.procurement.findUnique({
        where: { id },
        include: {
          pilot: {
            include: { startup: true, application: { include: { challenge: true } } }
          },
          department: true,
          payments: true,
          auditLogs: true
        }
      });

      if (!procurement) {
        return res.status(404).json({ success: false, message: "Procurement record not found" });
      }

      res.status(200).json({ success: true, data: procurement });
    } catch (error: any) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  // PUT /api/procurement/:id/stage
  // Update contract status (e.g. contract -> completed)
  async updateStage(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { stage, paymentStatus } = req.body;

      const data: any = {};
      if (stage) data.stage = stage;
      if (paymentStatus) data.paymentStatus = paymentStatus;

      const procurement = await prisma.procurement.update({
        where: { id },
        data,
        include: { payments: true }
      });

      res.status(200).json({ success: true, message: "Procurement stage updated", data: procurement });
    } catch (error: any) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  }
};
