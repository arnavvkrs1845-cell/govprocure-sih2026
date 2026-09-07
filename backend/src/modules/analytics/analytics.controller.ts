import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const analyticsController = {
  // GET /api/analytics/overview
  async getOverview(req: Request, res: Response) {
    try {
      const [
        totalStartups,
        verifiedStartups,
        totalDepartments,
        totalChallenges,
        openChallenges,
        totalPilots,
        activePilots,
        procurements
      ] = await Promise.all([
        prisma.startup.count(),
        prisma.startup.count({ where: { verified: true } }),
        prisma.department.count(),
        prisma.challenge.count(),
        prisma.challenge.count({ where: { status: "open" } }),
        prisma.pilot.count(),
        prisma.pilot.count({ where: { status: "active" } }),
        prisma.procurement.findMany({ select: { contractValue: true, stage: true } })
      ]);

      const totalProcurementValue = procurements.reduce((acc, p) => acc + p.contractValue, 0);

      res.status(200).json({
        success: true,
        data: {
          metrics: {
            totalStartups,
            verifiedStartups,
            totalDepartments,
            totalChallenges,
            openChallenges,
            totalPilots,
            activePilots,
            totalContractsAwarded: procurements.length,
            totalProcurementValue
          },
          gfrImpact: {
            timeToPilotDays: 21,
            timeToProcureDays: 45,
            traditionalProcureDays: 365,
            efficiencyGainPercent: "88%",
            emdWaivedAmount: totalProcurementValue * 0.05 // 5% EMD typical in tenders
          }
        }
      });
    } catch (error: any) {
      console.error("Analytics Error:", error);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  }
};
