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
          },
          growthComparison: {
            timeline: [
              { period: "Q1", startupsGrowth: 28, enterpriseGrowth: 8, startupCost: 16.5, enterpriseCost: 65.0, cycleDaysStartups: 24, cycleDaysEnterprise: 310 },
              { period: "Q2", startupsGrowth: 64, enterpriseGrowth: 14, startupCost: 22.0, enterpriseCost: 110.0, cycleDaysStartups: 28, cycleDaysEnterprise: 295 },
              { period: "Q3", startupsGrowth: 118, enterpriseGrowth: 21, startupCost: 31.5, enterpriseCost: 175.0, cycleDaysStartups: 32, cycleDaysEnterprise: 320 },
              { period: "Q4", startupsGrowth: 195, enterpriseGrowth: 29, startupCost: 44.0, enterpriseCost: 240.0, cycleDaysStartups: 35, cycleDaysEnterprise: 340 }
            ],
            summary: {
              startupVelocityMultiplier: "4.2x",
              avgCycleDaysDiff: "89% Faster",
              costSavingsPercentage: "68% Lower",
              scalabilityScore: "96/100"
            }
          }
        }
      });
    } catch (error: any) {
      console.error("Analytics Error:", error);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  }
};
