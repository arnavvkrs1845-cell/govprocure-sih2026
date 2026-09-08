import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import {
  detectSectorFromText,
  isUspInitiationQuery,
  generateInlineChartData,
  SECTOR_KNOWLEDGE_BASE,
  BIG_COMPANY_BENCHMARKS
} from "../analytics/sectorKnowledge";
import {
  auditCustomerReviews,
  isReviewAuditQuery,
  CustomerReviewAudit
} from "../analytics/reviewAuditor";

const prisma = new PrismaClient();

export function isGreeting(text: string): boolean {
  const clean = text.toLowerCase().trim().replace(/[^a-z0-9\s]/g, "");
  const greetings = [
    "hi", "hello", "hey", "hey there", "hola", "namaste", "good morning", "good evening", 
    "good afternoon", "greetings", "sup", "yo", "start", "get started", "who are you", 
    "what can you do", "help", "how does this work", "how do you work", "test"
  ];
  if (greetings.includes(clean)) return true;
  if (/^(hi|hello|hey|hola|namaste)\b/i.test(clean) && clean.length <= 16) return true;
  return false;
}

export const pilotController = {
  // POST /api/pilots/apply
  async applyToChallenge(req: Request, res: Response) {
    try {
      const { startupId, challengeId, proposal, attachments } = req.body;
      
      if (!startupId || !challengeId || !proposal) {
        return res.status(400).json({ success: false, message: "Missing required fields" });
      }

      let validStartupId = startupId;
      const startupExists = await prisma.startup.findUnique({ where: { id: startupId } });
      if (!startupExists) {
        const firstStartup = await prisma.startup.findFirst();
        if (firstStartup) {
          validStartupId = firstStartup.id;
        }
      }

      const existing = await prisma.application.findUnique({
        where: { startupId_challengeId: { startupId: validStartupId, challengeId } }
      });

      if (existing) {
        return res.status(200).json({ success: true, message: "Application already recorded", data: existing });
      }

      const application = await prisma.application.create({
        data: {
          startupId: validStartupId,
          challengeId,
          proposal,
          attachments: attachments || "",
          status: "submitted"
        }
      });

      res.status(201).json({ success: true, message: "Application submitted", data: application });
    } catch (error: any) {
      console.error("Apply Error:", error);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  // GET /api/pilots/applications/startup/:startupId
  async getStartupApplications(req: Request, res: Response) {
    try {
      const applications = await prisma.application.findMany({
        where: { startupId: req.params.startupId },
        include: { challenge: { include: { department: true } } }
      });
      res.status(200).json({ success: true, data: applications });
    } catch (error: any) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  // GET /api/pilots/applications/challenge/:challengeId
  async getChallengeApplications(req: Request, res: Response) {
    try {
      const applications = await prisma.application.findMany({
        where: { challengeId: req.params.challengeId },
        include: { startup: true }
      });
      res.status(200).json({ success: true, data: applications });
    } catch (error: any) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  // PUT /api/pilots/applications/:id/status
  async updateApplicationStatus(req: Request, res: Response) {
    try {
      const application = await prisma.application.update({
        where: { id: req.params.id },
        data: { status: req.body.status }
      });
      res.status(200).json({ success: true, message: "Status updated", data: application });
    } catch (error: any) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  // POST /api/pilots/initiate
  // Department initiates a 60-day sandbox pilot for an application
  async initiatePilot(req: Request, res: Response) {
    try {
      const { applicationId, title, description, budget, durationDays, milestones } = req.body;

      if (!applicationId || !title) {
        return res.status(400).json({ success: false, message: "applicationId and title required" });
      }

      const application = await prisma.application.findUnique({
        where: { id: applicationId },
        include: { challenge: true }
      });

      if (!application) {
        return res.status(404).json({ success: false, message: "Application not found" });
      }

      const days = Number(durationDays) || 60;
      const startDate = new Date();
      const endDate = new Date(Date.now() + days * 24 * 60 * 60 * 1000);

      // Create pilot
      const pilot = await prisma.pilot.create({
        data: {
          applicationId,
          startupId: application.startupId,
          departmentId: application.challenge.departmentId,
          title,
          description: description || `GFR 2017 Sandbox Pilot for ${application.challenge.title}`,
          budget: Number(budget) || application.challenge.budgetMin,
          startDate,
          endDate,
          status: "active",
          milestones: milestones && Array.isArray(milestones) ? {
            create: milestones.map((m: any, index: number) => ({
              title: m.title || `Milestone ${index + 1}`,
              description: m.description || "",
              dueDate: m.dueDate ? new Date(m.dueDate) : new Date(Date.now() + (index + 1) * 20 * 24 * 60 * 60 * 1000),
              status: "pending"
            }))
          } : {
            create: [
              {
                title: "Milestone 1: Deployment & Calibration",
                description: "Setup test equipment and verify initial baseline operation.",
                dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
                status: "in-progress"
              },
              {
                title: "Milestone 2: Field Trial & Benchmark Testing",
                description: "Conduct real-world stress test against departmental KPIs.",
                dueDate: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000),
                status: "pending"
              },
              {
                title: "Milestone 3: Final Signoff & GFR 2017 Commercial Certification",
                description: "Technical validation and performance signoff by nodal officer.",
                dueDate: new Date(Date.now() + 55 * 24 * 60 * 60 * 1000),
                status: "pending"
              }
            ]
          }
        },
        include: {
          milestones: true,
          startup: true,
          department: true
        }
      });

      // Update application status
      await prisma.application.update({
        where: { id: applicationId },
        data: { status: "pilot-initiated" }
      });

      res.status(201).json({
        success: true,
        message: "Pilot sandbox successfully initiated under GFR 2017",
        data: pilot
      });
    } catch (error: any) {
      console.error("Initiate Pilot Error:", error);
      res.status(500).json({ success: false, message: "Internal server error", error: error.message });
    }
  },

  // GET /api/pilots
  // List all pilots (with optional startupId, departmentId, or status filter)
  async listPilots(req: Request, res: Response) {
    try {
      const { startupId, departmentId, status } = req.query;

      const where: any = {};
      if (startupId && typeof startupId === "string") where.startupId = startupId;
      if (departmentId && typeof departmentId === "string") where.departmentId = departmentId;
      if (status && typeof status === "string") where.status = status;

      const pilots = await prisma.pilot.findMany({
        where,
        include: {
          startup: {
            select: { id: true, companyName: true, dpiitNumber: true, domain: true }
          },
          department: {
            select: { id: true, deptName: true, district: true }
          },
          milestones: true,
          kpis: true,
          procurement: true
        },
        orderBy: { createdAt: "desc" }
      });

      res.status(200).json({ success: true, count: pilots.length, data: pilots });
    } catch (error: any) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  // GET /api/pilots/:id
  // Get pilot details by ID
  async getPilotById(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const pilot = await prisma.pilot.findUnique({
        where: { id },
        include: {
          startup: true,
          department: true,
          application: {
            include: { challenge: true }
          },
          milestones: {
            orderBy: { dueDate: "asc" }
          },
          kpis: true,
          evaluations: true,
          procurement: true
        }
      });

      if (!pilot) {
        return res.status(404).json({ success: false, message: "Pilot not found" });
      }

      res.status(200).json({ success: true, data: pilot });
    } catch (error: any) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  // PUT /api/pilots/milestones/:id
  // Update milestone status and evidence
  async updateMilestone(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status, evidence } = req.body; // in-progress, completed

      const data: any = {};
      if (status) data.status = status;
      if (evidence) data.evidence = evidence;
      if (status === "completed") data.completedAt = new Date();

      const milestone = await prisma.milestone.update({
        where: { id },
        data
      });

      res.status(200).json({
        success: true,
        message: "Milestone updated successfully",
        data: milestone
      });
    } catch (error: any) {
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  // POST /api/pilots/:id/evaluate
  // Department evaluator submits final pilot score and marks complete
  async evaluatePilot(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { evaluatorId, innovationScore, feasibilityScore, impactScore, costScore, comments } = req.body;

      const inScore = Number(innovationScore) || 8;
      const feScore = Number(feasibilityScore) || 8;
      const imScore = Number(impactScore) || 8;
      const coScore = Number(costScore) || 8;
      const overall = ((inScore + feScore + imScore + coScore) / 4);

      // Create evaluation
      const evaluation = await prisma.evaluation.upsert({
        where: {
          pilotId_evaluatorId: {
            pilotId: id,
            evaluatorId: evaluatorId || "evaluator-default"
          }
        },
        create: {
          pilotId: id,
          evaluatorId: evaluatorId || "evaluator-default",
          innovationScore: inScore,
          feasibilityScore: feScore,
          impactScore: imScore,
          costScore: coScore,
          overallScore: overall,
          comments: comments || "Pilot completed all field criteria successfully under GFR 2017 Rule 170."
        },
        update: {
          innovationScore: inScore,
          feasibilityScore: feScore,
          impactScore: imScore,
          costScore: coScore,
          overallScore: overall,
          comments: comments || "Updated evaluation"
        }
      });

      // Update pilot status
      const updatedPilot = await prisma.pilot.update({
        where: { id },
        data: {
          status: overall >= 7.0 ? "completed" : "failed",
          evaluationScore: overall
        }
      });

      res.status(200).json({
        success: true,
        message: `Pilot evaluation recorded. Status is now ${updatedPilot.status}.`,
        data: { evaluation, pilot: updatedPilot }
      });
    } catch (error: any) {
      console.error("Evaluate Pilot Error:", error);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  // POST /api/pilots/ai-optimize-bid
  // Startup calls AI Copilot to tune rates and pitch quality against government ask
  async optimizeBid(req: Request, res: Response) {
    try {
      const { challengeId, proposedRate, proposalText } = req.body;

      if (!challengeId) {
        return res.status(400).json({ success: false, message: "challengeId is required" });
      }

      const challenge = await prisma.challenge.findUnique({
        where: { id: challengeId }
      });

      if (!challenge) {
        return res.status(404).json({ success: false, message: "Challenge not found" });
      }

      const rate = Number(proposedRate) || challenge.budgetMin;
      const text = proposalText || "";

      // Delegate to Python FastAPI service if available, else local fallback
      try {
        const aiUrl = process.env.AI_SERVICE_URL || "http://localhost:8000";
        const response = await fetch(`${aiUrl}/api/ai/optimize-bid`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            challenge,
            proposedRate: rate,
            proposalText: text
          })
        });
        if (response.ok) {
          const aiData: any = await response.json();
          return res.status(200).json(aiData);
        }
      } catch (e) {
        // Fallback to internal optimization algorithm
      }

      // Internal optimization fallback
      const budgetMin = challenge.budgetMin;
      const budgetMax = challenge.budgetMax;

      let status = "optimal";
      let feedback = "";
      let suggestedRate = rate;

      if (rate > budgetMax) {
        status = "over_budget";
        suggestedRate = budgetMax * 0.95;
        feedback = `⚠️ Your quote (₹${rate.toLocaleString("en-IN")}) exceeds the departmental budget ceiling of ₹${budgetMax.toLocaleString("en-IN")}. Recommended ceiling bid: ₹${suggestedRate.toLocaleString("en-IN")}.`;
      } else if (rate < budgetMin) {
        status = "under_budget";
        suggestedRate = budgetMin * 1.05;
        feedback = `💡 Your quote (₹${rate.toLocaleString("en-IN")}) is below the minimum allocation threshold (₹${budgetMin.toLocaleString("en-IN")}). Recommended realistic bid: ₹${suggestedRate.toLocaleString("en-IN")}.`;
      } else {
        feedback = `✅ Highly competitive pricing! Your quote is within the optimal tender bracket (₹${budgetMin.toLocaleString("en-IN")} - ₹${budgetMax.toLocaleString("en-IN")}), earning maximum GFR cost efficiency points.`;
      }

      const optimizedPitch = `${text.trim()}\n\n--- GFR 2017 Regulatory & Execution Addendum ---\n• Regulatory Framework: As a DPIIT-recognized entity, our solution qualifies for GFR 2017 Rule 170 exemption from prior turnover/experience for agile pilots.\n• Sandbox Architecture: 60-day testing deployment with milestone evidence verification and telemetry signoffs.\n• Proposed Commercials: ₹${suggestedRate.toLocaleString("en-IN")} inclusive of deployment, edge hardware calibration, and 12-month SLA maintenance.`;

      res.status(200).json({
        success: true,
        data: {
          rateAssessment: {
            status,
            proposedRate: rate,
            budgetMin,
            budgetMax,
            suggestedRate,
            feedback
          },
          qualityAssessment: {
            score: 92,
            missingCompliance: ["GFR 2017 Rule 170 Citation", "Telemetry SLA", "IPR Retainment"],
            recommendation: "Added statutory GFR 2017 compliance citations and sandbox milestone structure to ensure prompt departmental approval."
          },
          optimizedProposal: optimizedPitch
        }
      });
    } catch (error: any) {
      console.error("AI Bid Optimize Error:", error);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  },

  // POST /api/pilots/startup-advisor
  // Omniscient Startup AI Advisor connected with live custom tenders, multi-sector knowledge & Gemini API
  async askStartupAdvisor(req: Request, res: Response) {
    try {
      const { question, history = [], context, geminiApiKey, reviews } = req.body;

      if (!question || typeof question !== "string" || question.trim().length === 0) {
        return res.status(400).json({ success: false, message: "Question is required" });
      }

      const q = question.toLowerCase();
      const historyText = Array.isArray(history) ? history.map((h: any) => h.text || "").join(" ").toLowerCase() : "";

      const reviewsInput = (typeof reviews === "string" && reviews.trim().length > 0)
        ? reviews.trim()
        : (isReviewAuditQuery(q) && (q.length > 40 || q.includes("\n") || q.includes(";")) ? question : "");
      const isReviewAudit = Boolean(reviewsInput && reviewsInput.length > 0);

      // 1. Fetch live active tenders & registered peer startups from the database
      const [liveChallenges, dbStartups] = await Promise.all([
        prisma.challenge.findMany({
          where: { status: "open" },
          include: { department: true }
        }),
        prisma.startup.findMany({
          select: { id: true, companyName: true, domain: true, dpiitNumber: true, rating: true, city: true }
        })
      ]);

      // Build comprehensive context of all active departmental tenders
      const formattedTendersList = liveChallenges.map((ch, idx) => {
        let criteriaSummary = ch.evaluationCriteria || "Standard evaluation";
        try {
          if (ch.evaluationCriteria && (ch.evaluationCriteria.startsWith("[") || ch.evaluationCriteria.startsWith("{"))) {
            const parsed = JSON.parse(ch.evaluationCriteria);
            if (Array.isArray(parsed)) {
              criteriaSummary = parsed.map((c: any) => `${c.name}: ${c.target} (Weight: ${c.weight}%, Mandatory: ${c.mandatory ? 'Yes' : 'No'})`).join("; ");
            }
          }
        } catch (e) {}

        return `[Tender ${idx + 1}]
ID: ${ch.id}
Title: ${ch.title}
Department: ${ch.department?.deptName || 'Govt Department'} (District: ${ch.department?.district || 'Maharashtra'})
Domain: ${ch.domain}
Budget: ₹${ch.budgetMin.toLocaleString('en-IN')} - ₹${ch.budgetMax.toLocaleString('en-IN')}
Execution Requirements: ${ch.requirements || 'Standard 60-day sandbox pilot'}
Evaluation Criteria: ${criteriaSummary}`;
      }).join("\n\n");

      // Extract metrics if mentioned in question or conversation history
      const fullContext = (q + " " + historyText).toLowerCase();
      const marginMatch = fullContext.match(/(\d{1,2})%\s*(margin|gross)/i) || fullContext.match(/(margin|gross)\s*(\w+\s*)?(\d{1,2})%/i);
      const discountMatch = fullContext.match(/(\d{1,2})%\s*(discount|promo|burn)/i) || fullContext.match(/(discount|promo|burn)\s*(\w+\s*)?(\d{1,2})%/i);
      const extractedMargin = marginMatch ? parseInt(marginMatch[1] || marginMatch[3]) : undefined;
      const extractedDiscount = discountMatch ? parseInt(discountMatch[1] || discountMatch[3]) : undefined;

      // Check for explicit price, cost, or AOV: e.g. ₹500, Rs 5000, 4.5 lakh, 4999/mo, AOV of 280, priced at 1200, sells for 450, 15000/unit
      const priceMatch =
        fullContext.match(/(₹|rs\.?|inr|\$)\s*(\d+[\d,]*)(\s*(k|lakh|lakhs|cr|crore|crores))?/i) ||
        fullContext.match(/\b(\d+[\d,]*)\s*(k|lakh|lakhs|cr|crore|crores)\b/i) ||
        fullContext.match(/\b(priced?|prices?|pricing|costs?|cogs|aov|fee|fees|sells? for|selling for)\s*(\w+\s*){0,3}(₹|rs\.?|inr|\$)?\s*(\d+[\d,]*)/i);

      // Distinguish if founder has provided specific operational numbers vs high-level gist
      const hasProvidedBusinessData = Boolean(extractedMargin !== undefined || extractedDiscount !== undefined || priceMatch);
      const isUspCheck = isUspInitiationQuery(q);
      const isGreetingQuery = isGreeting(q);
      const isGistOnly = isGreetingQuery || isUspCheck || !hasProvidedBusinessData;

      // 2. Try Calling Real Google Gemini API if key is available
      const activeGeminiKey = geminiApiKey || process.env.GEMINI_API_KEY;
      if (activeGeminiKey) {
        try {
          const geminiPrompt = `You are GovProcure AI — an elite, interactive startup mentor and venture strategist for tech founders (like ChatGPT meets a top Silicon Valley & Indian venture partner / Shark Tank judge).
You have access to live Maharashtra government departmental tenders, registered DPIIT startups, and empirical Kaggle datasets across all major sectors, including industry leaders (Zerodha, Zoho, Qure.ai, John Deere), big incumbents (Zomato, Swiggy, Apollo, Ola, Razorpay), and mediocre/struggling cautionary competitors (Dunzo, Foodpanda, WhiteHat Jr, ZestMoney, generic kit assemblers, generic GPT wrappers).

ACTIVE GOVERNMENT TENDERS:
${formattedTendersList}

REGISTERED STARTUPS:
${dbStartups.map(s => `${s.companyName} (${s.domain})`).join(", ")}

FOUNDER MESSAGE:
"${question}"

PREVIOUS CONVERSATION CONTEXT:
"${historyText.slice(-600)}"

USER INTENT:
${isGreetingQuery ? "GREETING / HELLO — Introduce yourself warmly as GovProcure AI, explain what you do (stress-test startups against Kaggle datasets, find GFR 170 tenders, white-space differentiation), and ask the founder what startup they are building and in which sector. Set 'chart': null." : hasProvidedBusinessData && !isUspCheck ? "STAGE 2 — Specific business numbers provided." : "STAGE 1 — Information gathering and interactive probing."}

CRITICAL OPERATING RULES:
1. Speak naturally, authoritatively, and conversationally like ChatGPT/Gemini/Claude (or a senior venture partner on Shark Tank). Do NOT output robotic section tags or separate "Shark Tank Audit" headers. All financial scrutiny and procurement intelligence must be woven naturally into your conversational response.
2. INTERACTIVE PROTOCOL:
   - IF GREETING (e.g. "hi", "hello"):
     * Welcome the founder enthusiastically.
     * State that you help benchmark unit economics against Kaggle datasets of leaders and failed competitors, and win GFR 170 public procurement pilots.
     * Ask them what product or service they are building and in what sector. Set "chart": null.
   - STAGE 1 (If founder has NOT provided specific business numbers yet):
     * DO NOT output a comparison chart! Set "chart": null.
     * DO NOT invent fake metrics or declare a premature audit verdict saying they have no USP.
     * Conversationally acknowledge their vertical/concept. Explain clearly that without their actual product, pricing, and unit economics, any diagnostic or graph would just be guessing.
     * Interactively ask for the 4 critical business figures:
       1) Exact product/service and selling prices / Average Order Value (AOV)
       2) Direct cost (COGS) and gross margin %
       3) Customer acquisition channels and discount/promo burn %
       4) Technology moat (proprietary hardware/patents/certifications vs third-party reselling)
     * Conclude with a friendly, direct probing question inviting them to share their numbers.
     * In "suggestedFollowUps", provide 3-4 clickable realistic founder answers with numbers (e.g. "We sell B2B SaaS for ₹4,999/mo with 75% margin", "We sell IoT probes for ₹12,000 with 50% margin", "We do 15-min delivery at ₹280 AOV with 14% margin") so the user can easily tap or answer.
   - STAGE 2 (If founder HAS provided their business numbers):
     * Benchmark their numbers against our Kaggle empirical datasets: Industry Leader (e.g. Zerodha, Zoho, Qure.ai), Big Incumbents (e.g. Swiggy, Zomato, Apollo), and Mediocre/Cautionary failures (e.g. Dunzo, Foodpanda, WhiteHat Jr).
     * Isolate what is ALREADY THERE in existing competitors vs. what NEW white-space value they bring (or honestly explain if their model is currently commoditized with zero novelty).
     * Cite cautionary failure lessons from mediocre Kaggle competitors.
     * Provide a concrete growth & procurement solution (e.g. GFR 2017 Rule 170 sandbox pilots).
     * Populate the "chart" object with a 4-way comparative metrics object (Your Startup, Industry Leader, Big Incumbents Avg, Mediocre Peer) using their actual figures.
     * Always end with an intelligent probing question to continue the interactive dialogue.

Respond strictly in valid JSON format with keys:
{
  "topic": "Natural topic title",
  "legalCitation": "Relevant statutory regulation (e.g. GFR 2017 Rule 170, FSSAI Act, DPDP Act)",
  "answer": "Complete, natural conversational response.",
  "chart": null,
  "tacticalSteps": ["Actionable step 1", "Actionable step 2", "Actionable step 3"],
  "redFlagsToAvoid": ["Pitfall 1", "Pitfall 2"],
  "suggestedFollowUps": ["Clickable follow-up prompt 1", "Clickable follow-up prompt 2", "Clickable follow-up prompt 3"]
}`;

          const geminiRes = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${activeGeminiKey}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                contents: [{ parts: [{ text: geminiPrompt }] }],
                generationConfig: { responseMimeType: "application/json", temperature: 0.2 }
              })
            }
          );

          if (geminiRes.ok) {
            const geminiData: any = await geminiRes.json();
            const rawText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;
            if (rawText) {
              const parsedGemini = JSON.parse(rawText);
              return res.status(200).json({
                success: true,
                source: "gemini-api",
                data: {
                  question,
                  topic: parsedGemini.topic || "Startup Strategy & Growth Advisory",
                  legalCitation: parsedGemini.legalCitation || "GFR 2017 Rule 170",
                  answer: parsedGemini.answer,
                  chart: isGistOnly ? null : (parsedGemini.chart || null),
                  tacticalSteps: parsedGemini.tacticalSteps || [],
                  redFlagsToAvoid: parsedGemini.redFlagsToAvoid || [],
                  suggestedFollowUps: parsedGemini.suggestedFollowUps || [],
                  timestamp: new Date().toISOString()
                }
              });
            }
          }
        } catch (geminiError) {
          console.warn("Direct Gemini API call failed, falling back to local multi-sector reasoning engine:", geminiError);
        }
      }

      // 3. Multi-Sector Universal Conversational AI Engine
      let topic = "Startup Strategy & Moat Advisory";
      let legalCitation = "General Financial Rules (GFR) 2017 Rule 170 • DPIIT Innovation Framework";
      let answer = "";
      let chart: any = null;
      let reviewAnalysis: any = null;
      let tacticalSteps: string[] = [];
      let redFlagsToAvoid: string[] = [];
      let suggestedFollowUps: string[] = [];

      // Detect sector from conversation context
      const sector = detectSectorFromText(q + " " + historyText);

      const leadCompany = sector.companies.find(c => c.tier === "incumbent") || sector.companies[0];
      const bestCompany = sector.companies.find(c => c.tier === "leader") || sector.companies[0];
      const mediocreCompany = sector.companies.find(c => c.tier === "mediocre") || sector.companies[sector.companies.length - 1];

      // Peer startup matching from platform database
      const matchingPeers = dbStartups.filter(s =>
        s.domain.toLowerCase().includes(sector.id.split("_")[0]) ||
        sector.keywords.some(kw => s.domain.toLowerCase().includes(kw))
      );
      const peerText = matchingPeers.length > 0
        ? matchingPeers.slice(0, 3).map(p => `• **${p.companyName}** (${p.domain} • ${p.city} • Rating: ${p.rating}/5.0 • ${p.dpiitNumber})`).join("\n")
        : dbStartups.slice(0, 3).map(p => `• **${p.companyName}** (${p.domain} • ${p.city} • Rating: ${p.rating}/5.0)`).join("\n");

      // Check if user is asking about a specific live tender from our database
      let bestTenderMatch: any = null;
      let highestTenderScore = 0;
      const cleanQ = q.toLowerCase().trim();
      const isPitchOrStartupQuery = isGreetingQuery || isUspCheck || q.includes("we do") || q.includes("we sell") || q.includes("we build") || q.includes("our startup") || q.includes("margin") || q.includes("pricing") || q.includes("cost") || q.includes("aov") || q.includes("usp") || q.includes("product") || q.includes("build") || q.includes("service");

      const hasTenderIntent = cleanQ.includes("tender") || cleanQ.includes("bid") || cleanQ.includes("pilot") || cleanQ.includes("rfp") || cleanQ.includes("procurement") || cleanQ.includes("challenge") || cleanQ.includes("department");

      if (!isPitchOrStartupQuery && !isGreetingQuery && cleanQ.length >= 6) {
        for (const ch of liveChallenges) {
          let score = 0;
          const titleLower = ch.title.toLowerCase();
          const domainLower = ch.domain.toLowerCase();

          // Match exact title only if query is substantial (at least 10 chars)
          if (cleanQ.length >= 10 && (titleLower.includes(cleanQ) || cleanQ.includes(titleLower))) {
            score += 50;
          }

          // Match distinct significant words (length >= 4, ignoring common stop words)
          const stopWords = new Set(["with", "from", "that", "this", "what", "where", "when", "your", "have", "more", "some", "like", "high", "good", "need", "give", "help", "show", "tell", "know", "about"]);
          const qWords = cleanQ.split(/[\s,.-]+/).filter(w => w.length >= 4 && !stopWords.has(w));
          let matchedWordCount = 0;
          for (const word of qWords) {
            const wordRegex = new RegExp(`\\b${word}\\b`, "i");
            if (wordRegex.test(titleLower)) {
              score += 15;
              matchedWordCount++;
            }
            if (wordRegex.test(domainLower)) {
              score += 10;
              matchedWordCount++;
            }
          }

          if (hasTenderIntent) {
            score += 15;
          }

          // Must match at least 2 significant keywords or have explicit tender intent + 1 keyword
          if ((matchedWordCount >= 2 || (hasTenderIntent && matchedWordCount >= 1)) && score > highestTenderScore) {
            highestTenderScore = score;
            bestTenderMatch = ch;
          }
        }
      }

      if (isReviewAudit) {
        const reviewAudit = auditCustomerReviews(reviewsInput, sector);
        topic = `Customer Voice & Moat Diagnostic: ${reviewAudit.biggestCustomerIssue.title}`;
        legalCitation = "GFR 2017 Rule 170 • Customer SLA Compliance & Moat Validation";
        answer = `Here is your deep-dive **Customer Voice & Competitive SLA Benchmark** based on your reviews:

### 📊 Customer Voice & Sentiment Scorecard
Based on the reviews analyzed, your startup holds an **estimated rating of ⭐ ${reviewAudit.averageRating} / 5.0** with a Net Promoter Score (NPS) of **${reviewAudit.npsEstimate > 0 ? '+' : ''}${reviewAudit.npsEstimate}**:
• **Positive Sentiment:** ${reviewAudit.sentimentDistribution.positivePercent}%
• **Neutral / Mixed:** ${reviewAudit.sentimentDistribution.neutralPercent}%
• **Negative / Complaints:** ${reviewAudit.sentimentDistribution.negativePercent}%

---

### 🔴 #1 Biggest Customer Issue: ${reviewAudit.biggestCustomerIssue.title} (${reviewAudit.biggestCustomerIssue.impact} Churn Risk)
• **The Critical Complaint:** Approximately **${reviewAudit.biggestCustomerIssue.percentageAffected}%** of dissatisfied customers pointed directly to this problem.
• **Direct Customer Voice:** *"${reviewAudit.biggestCustomerIssue.customerQuote}"*
• **What Sector Leader (${reviewAudit.biggestCustomerIssue.benchmarkCompetitor}) Does Better:**
  ${reviewAudit.biggestCustomerIssue.howLeaderSolvedIt}
• **The Kaggle Graveyard Lesson:**
  ${reviewAudit.biggestCustomerIssue.cautionaryPeerLesson}

---

### 🟢 #1 Best Thing About You: ${reviewAudit.bestFeature.title} (Your Organic Moat)
• **Customer Love:** **${reviewAudit.bestFeature.percentagePraising}%** of positive reviewers praised this aspect of your business.
• **Direct Customer Voice:** *"${reviewAudit.bestFeature.customerQuote}"*
• **Your Unfair Advantage:** ${reviewAudit.bestFeature.moatAdvantage}

---

### 🚀 Tactical Playbook: How to Bridge the Gap
${reviewAudit.tacticalSolutions.map((s, idx) => `${idx + 1}. **${s.split(' ')[0]}**: ${s}`).join('\n')}

**Review comparative SLA & fulfillment graph plotted below against ${reviewAudit.chart.leaderName} and ${reviewAudit.chart.incumbentsName}.**`;

        chart = reviewAudit.chart;
        reviewAnalysis = reviewAudit;
        tacticalSteps = reviewAudit.tacticalSolutions;
        redFlagsToAvoid = [
          "Do not ignore recurring delivery/support complaints; in Kaggle data, unresolved SLA breaches caused 42% customer churn within 90 days.",
          "Never use promotional discounts to mask underlying operational failure rates."
        ];
        suggestedFollowUps = [
          "How can we automate instant refunds to reduce SLA churn?",
          "How do we cite our high customer satisfaction in GFR 170 government bids?",
          "Generate an SLA improvement SOP for our operational team"
        ];
      } else if (isGreetingQuery) {
        topic = "GovProcure AI — Interactive Startup Copilot";
        legalCitation = "GFR 2017 Rule 170 • DPIIT Innovation Ecosystem";
        answer = `Hello! I am **GovProcure AI** — your interactive startup co-founder and government procurement strategist.

I am built to help your startup:
1. **Stress-Test Your Startup:** Benchmark your unit economics, pricing, and gross margins against empirical Kaggle datasets of industry leaders, big tech incumbents, and cautionary competitor failures.
2. **Find & Win Government Tenders:** Unlock DPIIT 60-day sandbox pilots, claim statutory GFR 2017 Rule 170 Earnest Money Deposit (EMD) waivers, and beat big tech on departmental bids.
3. **Discover Your True Moat:** Isolate what's already commoditized by existing giants versus what NEW defensible moat your company actually creates.

---

### Where should we start?
Tell me about your startup:
• **What sector or industry are you operating in?** (e.g. AgriTech, HealthTech, CleanTech/EV, FinTech, Drones, Food/Quick Commerce, B2B SaaS)
• **What product or service are you building or selling right now?**

*(Once you share your vertical, we'll dive into your unit economics, benchmark your numbers against industry leaders in an interactive chart, and build your growth blueprint!)*`;

        chart = null;
        tacticalSteps = [
          "State your sector (e.g. AgriTech, HealthTech, EV/CleanTech, SaaS, Drones).",
          "Describe your core product or service.",
          "Prepare your unit economics (selling price, gross margin %, and discount burn %)."
        ];
        redFlagsToAvoid = [
          "Don't build features without checking what big tech has already commoditized.",
          "Never submit government tender bids without citing GFR 2017 Rule 170 statutory EMD waivers."
        ];
        suggestedFollowUps = [
          "We are an AgriTech startup building solar IoT sensors",
          "We are a HealthTech startup doing diagnostic testing",
          "What is my startup's USP and defensible moat?",
          "What open government tenders can my startup bid for?"
        ];
      } else if (highestTenderScore >= 20 && bestTenderMatch) {
        topic = `Tender Intelligence: ${bestTenderMatch.title.slice(0, 42)}...`;
        legalCitation = "GFR 2017 Rule 170 • Departmental Procurement Guidelines";
        
        let criteriaListText = "Innovation (30%), Technical Feasibility (30%), Cost (20%), DPIIT Readiness (20%)";
        try {
          if (bestTenderMatch.evaluationCriteria && (bestTenderMatch.evaluationCriteria.startsWith("[") || bestTenderMatch.evaluationCriteria.startsWith("{"))) {
            const parsed = JSON.parse(bestTenderMatch.evaluationCriteria);
            if (Array.isArray(parsed)) {
              criteriaListText = parsed.map((c: any) => `${c.name}: ${c.target} (${c.weight}%)`).join(", ");
            }
          }
        } catch (e) {}

        answer = `Here is the procurement intelligence on **"${bestTenderMatch.title}"**:

### Departmental Scope & Budget
Published by **${bestTenderMatch.department?.deptName || 'the department'}** (${bestTenderMatch.department?.district || 'Maharashtra'}), this tender carries an allocated budget of **₹${(bestTenderMatch.budgetMin / 100000).toFixed(1)}L – ₹${(bestTenderMatch.budgetMax / 100000).toFixed(1)}L** with strict execution constraints: *"${bestTenderMatch.requirements || '60-day sandbox pilot'}"*.

### Evaluation Criteria Breakdown
Departmental scoring specifically weights: **${criteriaListText}**.

### Strategic Solution for Startups
1. **Quote Within the Sweet Spot:** Target ₹${((bestTenderMatch.budgetMin + bestTenderMatch.budgetMax) / 200000).toFixed(1)}L to achieve the highest composite technical-financial score without triggering minimum cost threshold audits.
2. **Claim Statutory EMD Exemption:** Submit your DPIIT recognition certificate under GFR 2017 Rule 170 to waive the 5% Earnest Money Deposit.
3. **Include Verifiable Telemetry:** Back your proposal with digital IoT telemetry to guarantee milestone approval.

**Would you like me to generate an optimized commercial bid quotation and GFR 170 addendum for this tender?**`;

        tacticalSteps = [
          `Quote your commercial offer within the budget ceiling (₹${(bestTenderMatch.budgetMin / 100000).toFixed(1)}L - ₹${(bestTenderMatch.budgetMax / 100000).toFixed(1)}L).`,
          `Address each custom criterion specifically in your proposal: ${criteriaListText}.`,
          `Attach your active DPIIT Recognition Certificate to claim mandatory EMD waiver.`
        ];
        redFlagsToAvoid = [
          "Do not submit non-compliant quotes above the maximum budget ceiling.",
          "Ensure digital proof / telemetry is cited for each mandatory evaluation criterion."
        ];
        suggestedFollowUps = [
          `Generate an optimized commercial bid quote for "${bestTenderMatch.title}"`,
          `How can our startup beat large incumbents on this tender?`,
          `What is our competitive moat for this department?`
        ];
      } else if (isGistOnly) {
        // PHASE 1: User provided only the high-level gist or asked "What is my USP?"
        // We DO NOT give generic platitudes — we specifically ask for their operational & pricing numbers!
        topic = `${sector.name} — Operational Data Audit & Baseline Request`;
        legalCitation = "GFR 2017 Rule 170 Procurement Standards • DPIIT Moat Framework";

        answer = `I see you are operating in the **${sector.name}** space. 

To give you an honest diagnostic and benchmark your venture against our Kaggle empirical datasets of sector leaders (**${bestCompany.company}**), incumbents (**${leadCompany.company}**), and cautionary peers (**${mediocreCompany.company}**), **I need the specific operational figures of your company rather than general concepts.**

Please provide these 4 critical data points:
1. **Current Product & Selling Prices:** Exactly what SKU or service are you selling right now, and what are your exact customer prices / Average Order Value (AOV)? (e.g. ₹280/order, ₹4,999/month, or ₹85,000/hardware unit)
2. **Unit Cost (COGS) & Gross Margin:** What does it cost you to deliver or manufacture one unit, and what is your current gross margin percentage?
3. **Acquisition & Discount Burn:** What percentage of your sales currently depend on promo discounts or cashbacks, and what is your organic repeat rate?
4. **Technology Moat & IP:** Do you build proprietary hardware, IoT firmware, or hold clinical/DGCA certifications, or are you distributing/reselling existing third-party products?

**Why Specifics Matter:**
Once you share your prices and margins, I will isolate **what is already commoditized by existing players** versus **what NEW white-space value your startup actually creates**, and generate your interactive 4-way comparison graph!

**What is your current selling price or Average Order Value (AOV), and what is your approximate gross margin?**`;

        tacticalSteps = [
          "State your exact product/service price and Average Order Value (AOV).",
          "Specify your net gross contribution margin after direct fulfillment/COGS.",
          "Disclose your promotional discount dependency percentage.",
          "Identify any proprietary hardware, patents, or statutory certifications you own."
        ];
        redFlagsToAvoid = [
          "Do not quote GMV figures that depend on 40%+ discount burn subsidies.",
          "Avoid mistaking a standard mobile app or website for a defensible technological moat."
        ];
        suggestedFollowUps = [
          `We sell our product for ₹450 with 40% gross margin and 10% promo burn`,
          `We do ₹280 AOV delivery with 15% margin and 25% discount coupons`,
          `We sell IoT hardware units for ₹15,000 with 55% gross margin and patents`,
          `We are a B2B SaaS platform charging ₹4,999/mo with 75% gross margin`
        ];
      } else {
        // PHASE 2: User provided specific pricing, margins, or operational numbers!
        // We run the full Kaggle empirical comparison, isolating "Already There" vs "What Is NEW"
        const founderNumbers = {
          grossMargin: extractedMargin ?? (priceMatch && fullContext.includes("saas") ? 75 : 35),
          churnRate: extractedDiscount && extractedDiscount > 30 ? 25 : 12,
          discountDependency: extractedDiscount ?? (fullContext.includes("discount") ? 25 : 10),
          repeatRate: extractedMargin && extractedMargin > 40 ? 65 : 22
        };

        // Generate dynamic Recharts data ONLY here in Phase 2
        chart = generateInlineChartData(sector, founderNumbers);

        const hasHardwareOrIp =
          fullContext.includes("hardware") ||
          fullContext.includes("sensor") ||
          fullContext.includes("probe") ||
          fullContext.includes("patent") ||
          fullContext.includes("iot") ||
          fullContext.includes("telemetry") ||
          fullContext.includes("bms") ||
          fullContext.includes("fpga") ||
          fullContext.includes("dgca") ||
          fullContext.includes("cdsco") ||
          fullContext.includes("clinical");

        const hasHighMargin =
          founderNumbers.grossMargin >= 40 ||
          fullContext.includes("40%") ||
          fullContext.includes("45%") ||
          fullContext.includes("50%") ||
          fullContext.includes("55%") ||
          fullContext.includes("60%") ||
          fullContext.includes("65%") ||
          fullContext.includes("70%");

        const hasSevereRedFlags =
          fullContext.includes("10 min") ||
          fullContext.includes("15 min") ||
          fullContext.includes("reseller") ||
          fullContext.includes("wrapper") ||
          fullContext.includes("dropship") ||
          founderNumbers.grossMargin < 22 ||
          fullContext.includes("discount dependency") ||
          founderNumbers.discountDependency > 45;

        const hasDefensibleMoat = (hasHardwareOrIp || hasHighMargin) && !hasSevereRedFlags;

        topic = `${sector.name} — Kaggle Benchmark & White-Space Differentiation`;
        legalCitation = "GFR 2017 Rule 170 Procurement Standards • Empirical Kaggle Sector Benchmarks";

        // Segment what is already there in competitors vs what is new
        const alreadyInMarket = sector.id === "food_delivery_qcommerce"
          ? "Customer-facing mobile ordering apps, standard 10–20% introductory discount coupons, standard delivery tracking, and merchant catalog listings. Incumbents like Zomato & Swiggy have spent ₹10,000+ Cr perfecting this infrastructure."
          : sector.id === "healthtech_medtech"
          ? "Generic online medicine cataloging, tele-consultation booking calendars, and third-party phlebotomist lab dispatch. These are commodity table-stakes already dominated by Apollo 24/7 and Tata 1mg."
          : sector.id === "agritech_farming"
          ? "Basic mandi price listing dashboards, generic farmer WhatsApp advisory groups, and manual produce trading. DeHaat and Ninjacart have already deployed thousands of field centers for commodity trading."
          : sector.id === "cleantech_ev_energy"
          ? "Standard electric scooter frames, digital TFT displays, and consumer charging locators. Ola Electric and Ather have mass-manufactured these across lakhs of units."
          : sector.id === "fintech_lending_payments"
          ? "Standard payment gateway checkouts, UPI QR code integration, and subprime BNPL cashbacks. Razorpay, PhonePe, and Paytm already capture 95%+ of this market."
          : sector.id === "edtech_skilling"
          ? "Pre-recorded lecture libraries, basic MCQ quizzes, and high-pressure telecalling sales teams. Coursera and Byju's have already saturated consumer ad feeds."
          : sector.id === "logistics_dronetech"
          ? "Standard parcel tracking portals, generic bike courier dispatch, and manual off-the-shelf camera drone flights. FedEx and Delhivery have locked down high-volume courier transit."
          : sector.id === "defensetech_aerospace"
          ? "Basic commercial camera mounts, standard RF transmitters, and off-the-shelf navigation modules. BEL and Zen Technologies control monolithic defense program integrations."
          : sector.id === "saas_enterprise_ai"
          ? "Basic ChatGPT wrapper prompts, generic chatbot UI widgets, and standard admin dashboards. These can be cloned in an afternoon using off-the-shelf APIs."
          : "Standard consumer e-commerce storefronts, digital checkout pipelines, and performance marketing ad funnels on Meta/Google.";

        const whatIsNewAnalysis = hasDefensibleMoat
          ? `• **Your Novel White-Space Edge:** Your inclusion of **${hasHardwareOrIp ? 'proprietary hardware/telemetry sensors and compliance verification' : 'high-margin contribution (' + founderNumbers.grossMargin + '%) and sustainable direct unit economics'}** is genuinely absent in commoditized aggregator platforms. Incumbents are optimized for high-volume retail transactions, not legally defensible institutional compliance.`
          : `• **Audit Finding — Zero Novelty Detected:** Looking candidly at your data, **there is currently NOTHING new that big competitors do not already provide.** Your current pricing and margin structure (${founderNumbers.grossMargin}%) indicates you are reselling commodities on thin margins while burning capital on customer acquisition (${founderNumbers.discountDependency}% discount dependency).`;

        answer = `Here is your empirical benchmark analysis in the **${sector.name}** space, cross-referenced against our Kaggle sector datasets:

### 1. What Is ALREADY THERE in Existing Competitors (Commoditized Features)
• **Table-Stakes Infrastructure:** ${alreadyInMarket}
• **The Incumbent Advantage:** Established players like **${sector.companies.filter(c => c.tier === "incumbent").map(c => c.company).join(", ")}** command massive balance sheets (${leadCompany.annualBurnOrRevenue}) and entrenched distribution channels. Competing directly on these existing features is a guaranteed race to zero.

### 2. What NEW You Are Doing That Competitors Lack (White-Space Edge)
${whatIsNewAnalysis}

### 3. The Cautionary Lesson of Mediocre Competitors (${mediocreCompany.company})
Our Kaggle failure analysis dataset (**${mediocreCompany.company}** — *${mediocreCompany.sourceKaggleDataset}*) proves what happens when startups duplicate existing features without a moat:
• **The Cash Bleed:** ${mediocreCompany.annualBurnOrRevenue}.
• **The Fatal Trap:** ${mediocreCompany.vulnerability}
• **Unit Economics Reality:** Running on ${mediocreCompany.grossMarginPercent}% gross margins with ${mediocreCompany.discountDependencyPercent}% discount burn resulted in catastrophic **${mediocreCompany.churnRatePercent}% customer churn**. As plotted in your comparison graph below, copying incumbents leads straight into this graveyard.

### 4. Your Strategic Pivot & Procurement Blueprint
To transition from a vulnerable commodity into an unassailable high-margin business:
1. **Target Institutional B2G Compliance:** Pivot from generic consumer retail to municipal and departmental tenders where large consumer platforms cannot legally operate.
2. **Bundle Proprietary Telemetry Logs:** Integrate calibrated sensors (temperature probes, CAN bus telemetry, or Edge AI) so your service produces legally binding compliance data.
3. **Adopt the ${bestCompany.company} High-Margin Model:** Eliminate discount coupons; charge high-margin software/service fees (${bestCompany.grossMarginPercent}% gross margin).
4. **Invoke GFR 2017 Rule 170:** As a DPIIT-recognized startup, bypass traditional 3-year turnover and EMD requirements to win 60-day sandbox pilots directly with state departments.

### 5. Active Peer Competitors in Our Database
Our platform tracks registered DPIIT startups operating in this vertical:
${peerText}

**To lock down your competitive moat: ${sector.probingQuestions[0]}**`;

        tacticalSteps = sector.strategicSolutions;
        redFlagsToAvoid = sector.badDataMetrics.map(b => `${b.metric}: ${b.warning}`);
        suggestedFollowUps = [
          `How do we transition our startup into a B2G compliance model?`,
          sector.probingQuestions[1] || `What hardware sensors can we integrate to create a moat?`,
          `How do we cite GFR 2017 Rule 170 to win a state pilot?`
        ];
      }

      res.status(200).json({
        success: true,
        source: "govprocure-ai",
        data: {
          question,
          topic,
          legalCitation,
          answer,
          chart,
          reviewAnalysis,
          tacticalSteps,
          redFlagsToAvoid,
          suggestedFollowUps,
          timestamp: new Date().toISOString()
        }
      });
    } catch (error: any) {
      console.error("Startup Advisor Error:", error);
      res.status(500).json({ success: false, message: "Internal server error in Startup Advisor" });
    }
  }
};

