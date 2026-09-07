// marketplace.controller.ts — GovProcure
// Controller handlers for marketplace browsing and AI matching

import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { marketplaceService } from "./marketplace.service";

const prisma = new PrismaClient();

export const marketplaceController = {
  /**
   * GET /api/marketplace/search
   */
  async search(req: Request, res: Response) {
    try {
      const { type, query, domain, district, budgetMax } = req.query;
      const results = await marketplaceService.searchMarketplace({
        type: (type as any) || "all",
        query: query as string,
        domain: domain as string,
        district: district as string,
        budgetMax: budgetMax ? Number(budgetMax) : undefined,
      });

      res.status(200).json({ success: true, data: results });
    } catch (error: any) {
      console.error("Marketplace Search Error:", error);
      res.status(500).json({ success: false, message: "Search failed", error: error.message });
    }
  },

  /**
   * GET /api/marketplace/match/:challengeId
   * AI-powered matching of startups against a specific challenge
   */
  async getMatches(req: Request, res: Response) {
    try {
      const { challengeId } = req.params;
      if (!challengeId) {
        return res.status(400).json({ success: false, message: "challengeId is required" });
      }

      const result = await marketplaceService.getAiMatchesForChallenge(challengeId);
      res.status(200).json(result);
    } catch (error: any) {
      console.error("AI Match Error:", error);
      res.status(500).json({ success: false, message: "Match evaluation failed", error: error.message });
    }
  },

  /**
   * GET /api/marketplace/recommend/department/:deptId
   */
  async getDepartmentRecommendations(req: Request, res: Response) {
    try {
      const { deptId } = req.params;
      const { domain } = req.query;
      const result = await marketplaceService.getRecommendationsForDepartment(deptId, (domain as string) || "AgriTech");
      res.status(200).json({ success: true, data: result });
    } catch (error: any) {
      console.error("Department Recommendation Error:", error);
      res.status(500).json({ success: false, message: "Recommendations failed", error: error.message });
    }
  },

  // GET /api/marketplace/solutions
  async listSolutions(req: Request, res: Response) {
    try {
      const { domain, search } = req.query;

      const where: any = { status: "active" };
      if (domain && typeof domain === "string" && domain !== "all") {
        where.domainTags = { contains: domain };
      }
      if (search && typeof search === "string") {
        where.OR = [
          { title: { contains: search } },
          { description: { contains: search } }
        ];
      }

      const solutions = await prisma.solution.findMany({
        where,
        include: {
          startup: {
            select: {
              id: true,
              companyName: true,
              dpiitNumber: true,
              city: true,
              district: true,
              verified: true,
              rating: true
            }
          }
        },
        orderBy: { createdAt: "desc" }
      });

      res.status(200).json({ success: true, count: solutions.length, data: solutions });
    } catch (error: any) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  // GET /api/marketplace/solutions/:id
  async getSolutionById(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const solution = await prisma.solution.findUnique({
        where: { id },
        include: {
          startup: true
        }
      });

      if (!solution) {
        return res.status(404).json({ success: false, message: "Solution not found" });
      }

      res.status(200).json({ success: true, data: solution });
    } catch (error: any) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  // POST /api/marketplace/solutions
  async createSolution(req: Request, res: Response) {
    try {
      const { startupId, title, description, domainTags, techStack, pricingModel, priceRange, demoUrl } = req.body;

      if (!startupId || !title || !description) {
        return res.status(400).json({ success: false, message: "Missing required fields" });
      }

      const solution = await prisma.solution.create({
        data: {
          startupId,
          title,
          description,
          domainTags: domainTags || "Technology",
          techStack: techStack || "Web, Cloud",
          pricingModel: pricingModel || "subscription",
          priceRange: priceRange || "Contact for Quote",
          demoUrl: demoUrl || "",
          status: "active"
        },
        include: {
          startup: true
        }
      });

      res.status(201).json({ success: true, message: "Solution published to marketplace", data: solution });
    } catch (error: any) {
      res.status(500).json({ success: false, message: "Internal server error", error: error.message });
    }
  }
};
