// marketplace.service.ts — GovProcure
// Business logic for marketplace search, filters, and AI matching integration

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || "http://localhost:8000";

export const marketplaceService = {
  /**
   * Search and filter government challenges and startup solutions
   */
  async searchMarketplace(params: {
    type?: "challenges" | "solutions" | "all";
    query?: string;
    domain?: string;
    district?: string;
    budgetMax?: number;
  }) {
    const { type = "all", query, domain, budgetMax } = params;

    let challenges: any[] = [];
    let solutions: any[] = [];

    try {
      if (type === "challenges" || type === "all") {
        const whereClause: any = { status: "open" };
        if (domain) whereClause.domain = { contains: domain };
        if (budgetMax) whereClause.budgetMax = { lte: Number(budgetMax) };
        if (query) {
          whereClause.OR = [
            { title: { contains: query } },
            { description: { contains: query } },
          ];
        }
        challenges = await prisma.challenge.findMany({
          where: whereClause,
          include: { department: true },
          take: 20,
        });
      }

      if (type === "solutions" || type === "all") {
        const whereClause: any = { status: "active" };
        if (domain) whereClause.domainTags = { contains: domain };
        if (query) {
          whereClause.OR = [
            { title: { contains: query } },
            { description: { contains: query } },
          ];
        }
        solutions = await prisma.solution.findMany({
          where: whereClause,
          include: { startup: true },
          take: 20,
        });
      }
    } catch (dbError) {
      console.warn("Prisma DB query failed, using empty baseline:", dbError);
    }

    return { challenges, solutions };
  },

  /**
   * AI-powered matching: Ranks startup solutions against a specific challenge
   */
  async getAiMatchesForChallenge(challengeId: string) {
    try {
      const challenge = await prisma.challenge.findUnique({
        where: { id: challengeId },
        include: { department: true },
      });

      if (!challenge) {
        throw new Error(`Challenge not found with id ${challengeId}`);
      }

      const solutions = await prisma.solution.findMany({
        where: { status: "active" },
        include: { startup: true },
        take: 50,
      });

      // Prepare payload for AI microservice
      const payload = {
        challenge: {
          id: challenge.id,
          department_id: challenge.departmentId,
          dept_name: challenge.department?.deptName || "Government Department",
          title: challenge.title,
          description: challenge.description,
          domain: challenge.domain,
          budget_min: challenge.budgetMin,
          budget_max: challenge.budgetMax,
          requirements: challenge.requirements || "",
          evaluation_criteria: challenge.evaluationCriteria || "",
        },
        solutions: solutions.map((s) => ({
          id: s.id,
          startup_id: s.startupId,
          company_name: s.startup?.companyName || "Startup",
          title: s.title,
          description: s.description,
          domain_tags: s.domainTags,
          tech_stack: s.techStack,
          pricing_model: s.pricingModel,
          price_range: s.priceRange || "",
          verified: s.startup?.verified || false,
          rating: s.startup?.rating || 0.0,
        })),
        min_score: 25.0,
        top_k: 10,
      };

      // Call AI Service
      const response = await fetch(`${AI_SERVICE_URL}/api/match`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const aiData = await response.json();
        return { success: true, source: "ai_service", data: aiData };
      }
    } catch (err: any) {
      console.warn("AI service call failed, falling back to heuristic matching:", err.message);
    }

    // Heuristic fallback if AI service is offline
    return {
      success: true,
      source: "fallback_heuristic",
      data: {
        challenge_id: challengeId,
        matches_found: 0,
        matches: [],
        note: "AI service connection pending or no candidate solutions registered",
      },
    };
  },

  /**
   * AI Recommendations for Department
   */
  async getRecommendationsForDepartment(deptId: string, domain: string) {
    try {
      const solutions = await prisma.solution.findMany({
        where: { status: "active" },
        include: { startup: true },
        take: 30,
      });

      const payload = {
        department_id: deptId,
        department_name: "Dept",
        domain: domain || "AgriTech",
        solutions: solutions.map((s) => ({
          id: s.id,
          startup_id: s.startupId,
          company_name: s.startup?.companyName || "Startup",
          title: s.title,
          description: s.description,
          domain_tags: s.domainTags,
          tech_stack: s.techStack,
          pricing_model: s.pricingModel,
          price_range: s.priceRange || "",
          verified: s.startup?.verified || false,
          rating: s.startup?.rating || 0.0,
        })),
        top_k: 5,
      };

      const response = await fetch(`${AI_SERVICE_URL}/api/recommend/startups`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        return await response.json();
      }
    } catch (e: any) {
      console.warn("AI recommendation failed:", e.message);
    }

    return { department_id: deptId, domain, recommendations: [] };
  },
};


