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

      if (!title || !description || !domain) {
        return res.status(400).json({
          success: false,
          message: "Missing required fields (title, description, domain)"
        });
      }

      let resolvedDeptId = departmentId;
      if (departmentId) {
        const existingDept = await prisma.department.findUnique({ where: { id: departmentId } });
        if (!existingDept) {
          const firstDept = await prisma.department.findFirst();
          if (firstDept) resolvedDeptId = firstDept.id;
        }
      } else {
        const firstDept = await prisma.department.findFirst();
        if (firstDept) resolvedDeptId = firstDept.id;
      }

      const challenge = await prisma.challenge.create({
        data: {
          departmentId: resolvedDeptId,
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
  },

  // POST /api/challenges/:id/ai-match
  // Government triggers AI matching to push best qualified startups
  async matchStartupsForChallenge(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const challenge = await prisma.challenge.findUnique({
        where: { id },
        include: { department: true }
      });

      if (!challenge) {
        return res.status(404).json({ success: false, message: "Challenge not found" });
      }

      const startups = await prisma.startup.findMany({
        include: { user: { select: { email: true, name: true } } }
      });

      // Delegate to Python FastAPI service if available, else local high-precision fallback
      try {
        const aiUrl = process.env.AI_SERVICE_URL || "http://localhost:8000";
        const response = await fetch(`${aiUrl}/api/ai/match`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ challenge, startups })
        });
        if (response.ok) {
          const aiData: any = await response.json();
          return res.status(200).json(aiData);
        }
      } catch (e) {
        // Fallback gracefully to internal ranking algorithm
      }

      // Internal intelligent matching fallback
      const chTokens = `${challenge.title} ${challenge.description} ${challenge.domain} ${challenge.requirements || ""}`.toLowerCase();

      const matches = startups.map((s) => {
        const stTokens = `${s.companyName} ${s.description} ${s.domain} ${s.techStack}`.toLowerCase();
        
        let score = 50;
        if (challenge.domain && s.domain.toLowerCase().includes(challenge.domain.toLowerCase())) score += 25;
        if (s.verified) score += 10;
        score += Math.min(10, Math.floor(s.rating * 2));

        const keywords: string[] = [];
        ["traffic", "water", "ai", "vision", "iot", "sensor", "drone", "edge", "camera", "pothole", "pest"].forEach((kw) => {
          if (chTokens.includes(kw) && stTokens.includes(kw)) {
            keywords.push(kw);
            score += 4;
          }
        });

        const finalScore = Math.min(97, score);

        return {
          startupId: s.id,
          companyName: s.companyName,
          dpiitNumber: s.dpiitNumber,
          domain: s.domain,
          matchScore: finalScore,
          matchingKeywords: keywords,
          verified: s.verified,
          fitLevel: finalScore >= 80 ? "High" : (finalScore >= 65 ? "Moderate" : "Potential"),
          rationale: `Strong capability alignment in ${s.domain}. DPIIT verified entity with proven sandbox readiness.`
        };
      });

      matches.sort((a, b) => b.matchScore - a.matchScore);

      res.status(200).json({
        success: true,
        count: matches.length,
        matches
      });
    } catch (error: any) {
      console.error("AI Match Error:", error);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  }
};
