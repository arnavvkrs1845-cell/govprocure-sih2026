import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const departmentController = {
  // GET /api/challenges
  // List all challenges with optional domain and search filtering
  async listChallenges(req: Request, res: Response) {
    try {
      const { domain, status, search } = req.query;

      const where: any = {};
      if (domain && typeof domain === "string" && domain !== "all") {
        where.domain = { contains: domain };
      }
      if (status && typeof status === "string") {
        where.status = status;
      }
      if (search && typeof search === "string") {
        where.OR = [
          { title: { contains: search } },
          { description: { contains: search } }
        ];
      }

      const challenges = await prisma.challenge.findMany({
        where,
        include: {
          department: {
            select: {
              id: true,
              deptName: true,
              ministry: true,
              district: true
            }
          },
          _count: {
            select: { applications: true }
          }
        },
        orderBy: { createdAt: "desc" }
      });

      res.status(200).json({
        success: true,
        count: challenges.length,
        data: challenges
      });
    } catch (error: any) {
      console.error("List Challenges Error:", error);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  // GET /api/challenges/:id
  // Get single challenge with department details and applications
  async getChallengeById(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const challenge = await prisma.challenge.findUnique({
        where: { id },
        include: {
          department: true,
          applications: {
            include: {
              startup: {
                select: {
                  id: true,
                  companyName: true,
                  dpiitNumber: true,
                  domain: true,
                  verified: true,
                  rating: true
                }
              }
            }
          }
        }
      });

      if (!challenge) {
        return res.status(404).json({ success: false, message: "Challenge not found" });
      }

      res.status(200).json({ success: true, data: challenge });
    } catch (error: any) {
      console.error("Get Challenge Error:", error);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  // POST /api/challenges
  // Department posts a new challenge statement
  async createChallenge(req: Request, res: Response) {
    try {
      const {
        departmentId,
        title,
        description,
        domain,
        budgetMin,
        budgetMax,
        deadline,
        requirements,
        evaluationCriteria
      } = req.body;

      if (!departmentId || !title || !description || !domain) {
        return res.status(400).json({
          success: false,
          message: "Missing required fields (departmentId, title, description, domain)"
        });
      }

      const challenge = await prisma.challenge.create({
        data: {
          departmentId,
          title,
          description,
          domain,
          budgetMin: Number(budgetMin) || 0,
          budgetMax: Number(budgetMax) || 0,
          deadline: deadline ? new Date(deadline) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          requirements: requirements || "",
          evaluationCriteria: evaluationCriteria || "Innovation (30%), Technical Feasibility (30%), Cost (20%), DPIIT Readiness (20%)",
          status: "open"
        },
        include: {
          department: true
        }
      });

      res.status(201).json({
        success: true,
        message: "Challenge created successfully",
        data: challenge
      });
    } catch (error: any) {
      console.error("Create Challenge Error:", error);
      res.status(500).json({ success: false, message: "Internal server error", error: error.message });
    }
  },

  // GET /api/departments/:id
  // Get department details and all their challenges + pilots
  async getDepartmentProfile(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const department = await prisma.department.findUnique({
        where: { id },
        include: {
          challenges: {
            include: {
              _count: { select: { applications: true } }
            }
          },
          pilots: {
            include: {
              startup: true,
              milestones: true
            }
          }
        }
      });

      if (!department) {
        return res.status(404).json({ success: false, message: "Department not found" });
      }

      res.status(200).json({ success: true, data: department });
    } catch (error: any) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  }
};
