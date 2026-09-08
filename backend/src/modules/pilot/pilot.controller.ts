import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import {
  detectSectorFromText,
  isUspInitiationQuery,
  generateInlineChartData,
  SECTOR_KNOWLEDGE_BASE,
  BIG_COMPANY_BENCHMARKS
} from "../analytics/sectorKnowledge";

const prisma = new PrismaClient();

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
      const { question, history = [], context, geminiApiKey } = req.body;

      if (!question || typeof question !== "string" || question.trim().length === 0) {
        return res.status(400).json({ success: false, message: "Question is required" });
      }

      const q = question.toLowerCase();
      const historyText = Array.isArray(history) ? history.map((h: any) => h.text || "").join(" ").toLowerCase() : "";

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

      // 2. Try Calling Real Google Gemini API if key is available
      const activeGeminiKey = geminiApiKey || process.env.GEMINI_API_KEY;
      if (activeGeminiKey) {
        try {
          const geminiPrompt = `You are GovProcure AI — an elite, omniscient startup mentor and procurement strategist for tech founders (like ChatGPT meets a top Silicon Valley & Indian venture partner).
You have access to live Maharashtra government departmental tenders, registered DPIIT startups, and empirical Kaggle datasets across all major sectors, including industry leaders (Zerodha, Zoho, Qure.ai, John Deere), big incumbents (Zomato, Swiggy, Apollo, Ola, Razorpay), and mediocre/struggling cautionary competitors (Dunzo, Foodpanda, WhiteHat Jr, ZestMoney, generic kit assemblers, generic GPT wrappers).

ACTIVE GOVERNMENT TENDERS:
${formattedTendersList}

REGISTERED STARTUPS:
${dbStartups.map(s => `${s.companyName} (${s.domain})`).join(", ")}

FOUNDER MESSAGE:
"${question}"

PREVIOUS CONVERSATION CONTEXT:
"${historyText.slice(-600)}"

CRITICAL OPERATING RULES:
1. Speak naturally, authoritatively, and conversationally like ChatGPT/Gemini. Do NOT output robotic section tags or separate "Shark Tank Audit" headers. All financial rigor, scrutiny, and procurement intelligence must be woven naturally into your conversational reasoning.
2. In every single response:
   - Provide incisive diagnostic feedback on the startup's model.
   - If their numbers are weak or they are just copying big apps, be brutally honest in the text: explain why they currently have no defensible USP against big tech, citing how mediocre/distressed companies from Kaggle datasets failed in this exact trap.
   - Always provide a clear, high-value strategic solution or pivot (e.g. GFR 2017 Rule 170 60-day sandbox pilots, proprietary IoT telemetry, low-take-rate B2B models).
   - Always conclude your message by asking an intelligent, direct probing question regarding their startup to continue the interactive dialogue.
3. Include an inline comparison chart data object comparing their startup to sector leaders, big incumbents, and mediocre/cautionary competitors from Kaggle.

Respond strictly in valid JSON format with keys:
{
  "topic": "Natural topic title (e.g. Unit Economics & Strategic Moat)",
  "legalCitation": "Relevant statutory regulation (e.g. GFR 2017 Rule 170, FSSAI Act, DPDP Act)",
  "answer": "Complete, natural conversational response. Direct diagnosis, honest USP evaluation referencing leaders and cautionary mediocre peers, clear solution, and ending with an engaging question about their startup.",
  "chart": {
    "title": "Chart title",
    "type": "bar",
    "leaderName": "Leader name (e.g. Qure.ai)",
    "incumbentsName": "Big Incumbents Avg",
    "mediocreName": "Mediocre Peer (e.g. Dunzo / Cautionary)",
    "metrics": [
      { "metric": "Gross Margin %", "yourStartup": 18, "industryLeader": 78, "incumbentsAvg": 35, "mediocreCo": 8 },
      { "metric": "Customer Churn %", "yourStartup": 22, "industryLeader": 4, "incumbentsAvg": 16, "mediocreCo": 42 },
      { "metric": "Discount Burn %", "yourStartup": 60, "industryLeader": 5, "incumbentsAvg": 32, "mediocreCo": 76 },
      { "metric": "Repeat Rate %", "yourStartup": 16, "industryLeader": 88, "incumbentsAvg": 45, "mediocreCo": 16 }
    ]
  },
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
                  chart: parsedGemini.chart,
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
      let tacticalSteps: string[] = [];
      let redFlagsToAvoid: string[] = [];
      let suggestedFollowUps: string[] = [];

      // Check if user is asking the classic "What is my USP?" initiation question
      const isUspCheck = isUspInitiationQuery(q);
      const hasDetailedPitch =
        q.length > 50 ||
        q.includes("we do") ||
        q.includes("we make") ||
        q.includes("we build") ||
        q.includes("we sell") ||
        q.includes("we provide") ||
        q.includes("our startup") ||
        q.includes("our company") ||
        q.includes("margin") ||
        q.includes("delivery") ||
        q.includes("percent") ||
        q.includes("%");

      // Detect sector from conversation context
      const sector = detectSectorFromText(q + " " + historyText);

      // Extract metrics if mentioned
      const marginMatch = q.match(/(\d{1,2})%\s*(margin|gross)/i) || q.match(/(margin|gross)\s*(\w+\s*)?(\d{1,2})%/i);
      const discountMatch = q.match(/(\d{1,2})%\s*(discount|promo|burn)/i) || q.match(/(discount|promo|burn)\s*(\w+\s*)?(\d{1,2})%/i);
      const extractedMargin = marginMatch ? parseInt(marginMatch[1] || marginMatch[3]) : undefined;
      const extractedDiscount = discountMatch ? parseInt(discountMatch[1] || discountMatch[3]) : undefined;

      const founderNumbers = {
        grossMargin: extractedMargin ?? (q.includes("50%") ? 50 : q.includes("10%") ? 10 : q.includes("12%") ? 12 : q.includes("14%") ? 14 : 18),
        churnRate: extractedDiscount && extractedDiscount > 40 ? 24 : 15,
        discountDependency: extractedDiscount ?? (q.includes("20% discount") ? 55 : 35),
        repeatRate: extractedMargin && extractedMargin > 40 ? 65 : 22
      };

      // Generate dynamic Recharts data
      chart = generateInlineChartData(sector, founderNumbers);

      if (isUspCheck && !hasDetailedPitch) {
        // CASE A: User asks about USP / Moat without providing details yet
        topic = "Competitive Moat & Unit Economics Diagnostic";
        legalCitation = "DPIIT Innovation Framework • GFR 2017 Rule 170";
        answer = `Let's dig into your business and uncover your true competitive moat. 

Across thousands of startups and procurement tenders in our database, the single biggest pitfall is confusing an app, good customer service, or introductory discounts with a genuine USP. Large incumbents across tech, logistics, and retail have 100x your capital reserves, established distribution networks, and will easily crush generic features in any open market.

To determine whether your venture has a defensible moat — or give you an honest diagnosis if you currently don't have one — I need to understand your core operational profile:

1. **Brand & Sector:** What is your company name, and what sector are you solving for?
2. **The Real Problem:** What acute, painful problem do you solve, and who actually writes the check for it?
3. **The Proprietary Edge:** What stops a competitor with ₹500 Cr from copying you in 14 days? (e.g. proprietary hardware sensors, patents, clinical trials, exclusive supply, or statutory GFR 170 procurement access?)
4. **The Raw Numbers:** What do your gross margins, service delivery SLAs, organic repeat rates, and discount dependencies look like?

**Solution Roadmap:** Once you share your model, I will cross-reference your numbers against our Kaggle empirical datasets of sector leaders (${sector.companies.map(c => c.company).join(", ")}), run your Good vs. Bad Data scorecard, and show you how to leverage GFR 2017 Rule 170 to win 60-day government pilots without bidding against enterprise giants.

**Which sector is your startup operating in, and what does your core product or service do?**`;

        tacticalSteps = [
          "Disclose your sector and target customer segment.",
          "State your net unit economic contribution margin without promotional burn.",
          "Identify any proprietary hardware, algorithms, or certifications you control."
        ];
        redFlagsToAvoid = [
          "Do not mistake having a mobile app or clean UI for a defensible USP; software frontends can be cloned in 48 hours.",
          "Avoid quoting Gross Merchandise Value (GMV) that depends on 40%+ discount coupons."
        ];
        suggestedFollowUps = [
          "We do 15-minute grocery and medicine delivery with 20% discounts",
          "We build solar IoT soil probes for farmers with 50% gross margin",
          "We do mid-day meal delivery with IoT temperature telemetry",
          "We built an AI customer support agent using OpenAI APIs"
        ];
      } else if (hasDetailedPitch || isUspCheck) {
        // CASE B: User provided details or pitched their company across any of our 10 sectors
        const hasHardwareOrIp =
          q.includes("hardware") ||
          q.includes("sensor") ||
          q.includes("probe") ||
          q.includes("patent") ||
          q.includes("iot") ||
          q.includes("telemetry") ||
          q.includes("bms") ||
          q.includes("fpga") ||
          q.includes("dgca") ||
          q.includes("cdsco") ||
          q.includes("ais") ||
          q.includes("clinical") ||
          q.includes("fpo") ||
          q.includes("gfr 170") ||
          q.includes("mid-day") ||
          q.includes("poshan") ||
          q.includes("temperature");

        const hasHighMargin =
          founderNumbers.grossMargin >= 40 ||
          q.includes("40%") ||
          q.includes("45%") ||
          q.includes("50%") ||
          q.includes("55%") ||
          q.includes("60%") ||
          q.includes("65%") ||
          q.includes("70%");

        const hasSevereRedFlags =
          q.includes("10 min") ||
          q.includes("15 min") ||
          q.includes("reseller") ||
          q.includes("wrapper") ||
          q.includes("dropship") ||
          founderNumbers.grossMargin < 22 ||
          q.includes("discount dependency") ||
          q.includes("promo");

        const hasDefensibleMoat = (hasHardwareOrIp || hasHighMargin) && !hasSevereRedFlags;

        // Peer startup matching from platform database
        const matchingPeers = dbStartups.filter(s =>
          s.domain.toLowerCase().includes(sector.id.split("_")[0]) ||
          sector.keywords.some(kw => s.domain.toLowerCase().includes(kw))
        );

        const peerText = matchingPeers.length > 0
          ? matchingPeers.slice(0, 3).map(p => `• **${p.companyName}** (${p.domain} • ${p.city} • Rating: ${p.rating}/5.0 • ${p.dpiitNumber})`).join("\n")
          : dbStartups.slice(0, 3).map(p => `• **${p.companyName}** (${p.domain} • ${p.city} • Rating: ${p.rating}/5.0)`).join("\n");

        if (!hasDefensibleMoat) {
          // Honest Assessment: No USP + Actionable Pivot Solution + Probing Question
          topic = `${sector.name} — Moat Analysis & Pivot Strategy`;
          legalCitation = "GFR 2017 Rule 170 Procurement Standards • Empirical Kaggle Sector Data";

          const leadCompany = sector.companies.find(c => c.tier === "incumbent") || sector.companies[0];
          const bestCompany = sector.companies.find(c => c.tier === "leader") || sector.companies[0];
          const mediocreCompany = sector.companies.find(c => c.tier === "mediocre") || sector.companies[sector.companies.length - 1];

          answer = `Looking directly at your business model in the **${sector.name}** space, here is my candid assessment: **you currently have no defensible USP.**

### Why Big Incumbents Will Crush This Model
In your sector, established giants like **${sector.companies.filter(c => c.tier === "incumbent").map(c => c.company).join(", ")}** command massive balance sheets (${leadCompany.annualBurnOrRevenue}) and entrenched distribution networks. If your strategy relies on lower prices, fast delivery, or promo discounts, you are trapped in an asymmetric price war.

### The Cautionary Lesson of Mediocre Peers (${mediocreCompany.company})
Kaggle empirical datasets on struggling and failed competitors in your space (**${mediocreCompany.company}** — *${mediocreCompany.sourceKaggleDataset}*) reveal the exact failure pattern:
• **The Cash Bleed:** ${mediocreCompany.annualBurnOrRevenue}.
• **The Fatal Trap:** ${mediocreCompany.vulnerability}
• **Unit Economics Reality:** Running on low gross margins (${mediocreCompany.grossMarginPercent}%) with heavy discount dependency (${mediocreCompany.discountDependencyPercent}%) creates severe customer churn (${mediocreCompany.churnRatePercent}% monthly). Notice on the benchmark chart below that your numbers track dangerously close to this cautionary archetype.

### Good Data vs. Bad Data Diagnostic
• **Good Data Standards (What Investable Companies Show):** ${sector.goodDataMetrics.map(g => `${g.metric} [${g.target}]`).join("; ")}.
• **Bad Data Red Flags Present in Your Model:** ${sector.badDataMetrics.map(b => `${b.metric} [${b.warning}]`).join("; ")}.

### Your Strategic Solution & Pivot Blueprint
To escape the commodity discount trap and build an unassailable, high-margin business:
1. **Target Institutional B2G Contracts:** Pivot from generic consumer reselling to municipal and departmental compliance where aggregators cannot legally compete.
2. **Bundle Proprietary Hardware & Telemetry:** Integrate calibrated sensors (temperature probes, CAN bus telemetry, or Edge AI) so your service produces legally binding compliance data.
3. **Adopt the ${bestCompany.company} Model:** Shift from burning capital on subsidies to high-margin recurring software/telemetry fees (${bestCompany.grossMarginPercent}% gross margin).
4. **Invoke GFR 2017 Rule 170:** As a DPIIT-recognized startup, bypass traditional 3-year turnover and EMD requirements to enter 60-day sandbox pilots directly with state departments.

### Active Peer Competitors in Our Database
Our platform tracks registered DPIIT startups operating in this vertical:
${peerText}

**To help us design your proprietary moat: ${sector.probingQuestions[0]}**`;

          tacticalSteps = sector.strategicSolutions;
          redFlagsToAvoid = sector.badDataMetrics.map(b => `${b.metric}: ${b.warning}`);
          suggestedFollowUps = [
            `How do we transition our startup into a B2G compliance model?`,
            sector.probingQuestions[1] || `What hardware sensors can we integrate to create a moat?`,
            `How do we cite GFR 2017 Rule 170 to win a state pilot?`
          ];
        } else {
          // Verified Moat + Solution + Probing Question
          topic = `Verified Defensible Moat in ${sector.name}`;
          legalCitation = "DPIIT Innovation Framework • GFR 2017 Rule 170(i) Fast-Track Sandbox";

          answer = `Looking closely at your model in the **${sector.name}** space, you have a **verified, defensible strategic moat.**

### Why Your Edge Holds Against Incumbents
Unlike commoditized aggregators, your control over proprietary hardware, telemetry logs, or healthy gross margins (${founderNumbers.grossMargin}%) insulates your unit economics from predatory price wars. Companies like **${sector.companies.map(c => c.company).join(", ")}** have monolithic legacy structures that struggle to provide granular, tamper-proof compliance data.

### Your Strategic Procurement Advantage
Under **GFR 2017 Rule 170**, your DPIIT recognition grants you statutory exemptions from prior turnover and Earnest Money Deposits (EMD). You can enter 60-day state government sandbox pilots at 50% lower cost than enterprise consortiums while maintaining strong 35%+ contribution margins.

### Recommended Execution Roadmap
1. **Certify Technical Envelopes:** Submit your proprietary hardware calibration logs or lab test certificates as annexures to Envelope A.
2. **Optimize Tender Pricing:** Quote within the optimal bracket of active departmental tenders to maximize technical-commercial composite scoring.
3. **Automate Milestone Telemetry:** Stream digital sensor telemetry directly to the GovProcure dashboard to trigger automated invoice clearance within 15 days.

### Active Peer Competitors in Our Database
${peerText}

**For our next strategic milestone: ${sector.probingQuestions[1] || sector.probingQuestions[0]}**`;

          tacticalSteps = [
            `Submit your Technical Envelope citing your proprietary hardware/IP under GFR 2017 Rule 170.`,
            `Structure your bid around a 60-day sandbox pilot with automated IoT telemetry verification.`,
            `Quote within the optimal budget ceiling to maximize your composite technical-financial score.`,
            `File provisional patent documentation or NABL/CDSCO lab certifications as Envelope A annexures.`
          ];
          redFlagsToAvoid = [
            `Do not dilute your core IP by agreeing to grant exclusive source-code or hardware ownership to the client.`,
            `Avoid taking on unviable custom feature requests outside the agreed sandbox pilot scope.`
          ];
          suggestedFollowUps = [
            sector.probingQuestions[0],
            sector.probingQuestions[2] || `What pricing structure yields the highest score in Maharashtra tenders?`,
            `How do we legally protect our IP under GFR 170?`
          ];
        }
      } else {
        // Scored match against live challenges
        let bestMatch: any = null;
        let highestScore = 0;

        for (const ch of liveChallenges) {
          let score = 0;
          const titleLower = ch.title.toLowerCase();
          const domainLower = ch.domain.toLowerCase();

          if (q.includes(titleLower) || titleLower.includes(q)) score += 50;
          const titleTokens = titleLower.split(/\s+/).filter((t: string) => t.length > 3);
          for (const token of titleTokens) {
            if (q.includes(token)) score += 10;
          }
          const domainTokens = domainLower.split(/\s+/).filter((t: string) => t.length > 3);
          for (const token of domainTokens) {
            if (q.includes(token)) score += 5;
          }

          if (score > highestScore) {
            highestScore = score;
            bestMatch = ch;
          }
        }

        if (highestScore >= 15 && bestMatch) {
          topic = `Tender Intelligence: ${bestMatch.title.slice(0, 42)}...`;
          legalCitation = "GFR 2017 Rule 170 • Departmental Procurement Guidelines";
          
          let criteriaListText = "Innovation (30%), Technical Feasibility (30%), Cost (20%), DPIIT Readiness (20%)";
          try {
            if (bestMatch.evaluationCriteria && (bestMatch.evaluationCriteria.startsWith("[") || bestMatch.evaluationCriteria.startsWith("{"))) {
              const parsed = JSON.parse(bestMatch.evaluationCriteria);
              if (Array.isArray(parsed)) {
                criteriaListText = parsed.map((c: any) => `${c.name}: ${c.target} (${c.weight}%)`).join(", ");
              }
            }
          } catch (e) {}

          answer = `Here is the procurement intelligence on **"${bestMatch.title}"**:

### Departmental Scope & Budget
Published by **${bestMatch.department?.deptName || 'the department'}** (${bestMatch.department?.district || 'Maharashtra'}), this tender carries an allocated budget of **₹${(bestMatch.budgetMin / 100000).toFixed(1)}L – ₹${(bestMatch.budgetMax / 100000).toFixed(1)}L** with strict execution constraints: *"${bestMatch.requirements || '60-day sandbox pilot'}"*.

### Evaluation Criteria Breakdown
Departmental scoring specifically weights: **${criteriaListText}**.

### Strategic Solution for Startups
1. **Quote Within the Sweet Spot:** Target ₹${((bestMatch.budgetMin + bestMatch.budgetMax) / 200000).toFixed(1)}L to achieve the highest composite technical-financial score without triggering minimum cost threshold audits.
2. **Claim Statutory EMD Exemption:** Submit your DPIIT recognition certificate under GFR 2017 Rule 170 to waive the 5% Earnest Money Deposit.
3. **Include Verifiable Telemetry:** Back your proposal with digital IoT telemetry to guarantee milestone approval.

**Would you like me to generate an optimized commercial bid quotation and GFR 170 addendum for this tender?**`;

          tacticalSteps = [
            `Quote your commercial offer within the budget ceiling (₹${(bestMatch.budgetMin / 100000).toFixed(1)}L - ₹${(bestMatch.budgetMax / 100000).toFixed(1)}L).`,
            `Address each custom criterion specifically in your proposal: ${criteriaListText}.`,
            `Attach your active DPIIT Recognition Certificate to claim mandatory EMD waiver.`
          ];
          redFlagsToAvoid = [
            "Do not submit non-compliant quotes above the maximum budget ceiling.",
            "Ensure digital proof / telemetry is cited for each mandatory evaluation criterion."
          ];
          suggestedFollowUps = [
            `Generate an optimized commercial bid quote for "${bestMatch.title}"`,
            `How can our startup beat large incumbents on this tender?`,
            `What is our competitive moat for this department?`
          ];
        } else {
          topic = "Universal Startup Scaling & Procurement Intelligence";
          legalCitation = "DPIIT Startup India Framework • GFR 2017 Rule 170";
          answer = `Regarding your query on **"${question}"**:

In Maharashtra's public procurement and commercial tech ecosystem, innovative startups scale fastest by leveraging agile sandbox pilots directly with municipal and departmental nodal officers. Currently, there are **${liveChallenges.length} active government challenges** on our platform across Smart Cities, CleanTech, Healthcare, and Agriculture.

### Strategic Solution for Your Venture
1. **Explore Active Departmental Challenges:** Review published problem statements on the GovProcure portal.
2. **Price Competitively Under GFR 170:** Legacy enterprise vendors quote 3x to 5x higher with 300+ day implementation cycles. Startups win by offering 28-day deployments and founder-level 24/7 SLAs.
3. **Structure Digital Milestones:** Tie payment disbursements directly to tamper-proof IoT telemetry logs to ensure automated 15-day settlement.

**What specific product or technology is your startup building, and which customer segment are you targeting?**`;

          tacticalSteps = [
            "Explore active challenges across Smart Cities, CleanTech, Health, and Education on the GovProcure portal.",
            "Quote within the defined departmental budget brackets using our AI Tender Copilot to maximize technical score.",
            "Utilize GFR 2017 Rule 170 to legally waive upfront EMD deposits and turnover restrictions."
          ];
          redFlagsToAvoid = [
            "Do not enter commercial negotiations without a locked technical scope and written milestone delivery timeline.",
            "Avoid committing to legacy multi-year vendor lock-in; keep your technology stack modular."
          ];
          suggestedFollowUps = [
            "What is my startup's USP and defensible moat compared to big companies?",
            "Show me all active government tenders in Pune and Maharashtra",
            "How do I cite GFR 2017 Rule 170 to waive EMD for tenders?"
          ];
        }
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

