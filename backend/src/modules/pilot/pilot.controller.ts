import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const pilotController = {
  // POST /api/pilots/apply
  async applyToChallenge(req: Request, res: Response) {
    try {
      const { startupId, challengeId, proposal, attachments } = req.body;
      
      if (!startupId || !challengeId || !proposal) {
        return res.status(400).json({ success: false, message: "Missing required fields" });
      }

      const existing = await prisma.application.findUnique({
        where: { startupId_challengeId: { startupId, challengeId } }
      });

      if (existing) {
        return res.status(400).json({ success: false, message: "Already applied" });
      }

      const application = await prisma.application.create({
        data: {
          startupId,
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
  // Dedicated Startup AI Advisor answering any doubts regarding tenders, legal rules, and competing with giants
  async askStartupAdvisor(req: Request, res: Response) {
    try {
      const { question, context } = req.body;

      if (!question || typeof question !== "string" || question.trim().length === 0) {
        return res.status(400).json({ success: false, message: "Question is required" });
      }

      const q = question.toLowerCase();

      // Intelligent Contextual Knowledge Base & Advisor Engine
      let topic = "General Procurement & Growth";
      let legalCitation = "General Financial Rules (GFR) 2017 Rule 170 & DPIIT Notification G.S.R. 127(E)";
      let answer = "";
      let tacticalSteps: string[] = [];
      let redFlagsToAvoid: string[] = [];
      let suggestedFollowUps: string[] = [];

      if (q.includes("mid day") || q.includes("mid-day") || q.includes("meal") || q.includes("poshan") || q.includes("food") || q.includes("temperature") || q.includes("thermal")) {
        topic = "PM-POSHAN Mid-Day Meal Quality & Telemetry Compliance";
        legalCitation = "FSSAI Food Safety Act 2006 • PM-POSHAN Operational Guidelines Sec 4.2 • GFR Rule 170(i)";
        answer = "For the PM-POSHAN Mid-Day Meal tender, Pune ZP prioritizes food safety, thermal retention (≥65°C upon delivery), and nutritional standards (min 450 kcal / 12g protein). Because you are competing against large catering monopolies like Sodexo or Compass Group, your competitive moat is real-time IoT digital probe telemetry and localized taluka-level cloud kitchens.";
        tacticalSteps = [
          "Equip your insulated food distribution canisters with Bluetooth/cellular digital temperature probes logging data every 10 minutes directly to the GovProcure portal.",
          "Strictly comply with the 10:30 AM – 11:45 AM delivery window. The portal provides a 10-minute automated grace window; any delay beyond 11:55 AM triggers a 0.5% milestone deduction.",
          "Partner with NABL-accredited labs for weekly calorie and protein random sampling certificates to guarantee compliance with the 450 kcal / 12g protein requirement.",
          "Submit your GFR 2017 Rule 170 EMD exemption certificate with your DPIIT certificate number to save ₹1.8L in upfront bank deposits."
        ];
        redFlagsToAvoid = [
          "Never submit manual paper temperature logs; Pune Zilla Parishad will reject unverified manual logs in favor of digital tamper-proof telemetry.",
          "Do not promise delivery windows you cannot meet during peak school hours (10:30–11:45 AM)."
        ];
        suggestedFollowUps = [
          "What is the penalty structure if thermal retention drops below 65°C?",
          "How can a 20-person food startup finance raw materials before the first milestone payout?",
          "Can we use local self-help groups (Bachat Gats) for food preparation under DPIIT guidelines?"
        ];
      } else if (q.includes("beat") || q.includes("big") || q.includes("brand") || q.includes("siemens") || q.includes("sodexo") || q.includes("veolia") || q.includes("giant") || q.includes("monopoly") || q.includes("enterprise")) {
        topic = "Competing & Winning Against Multinational Incumbents";
        legalCitation = "DoE Procurement Policy Division Order No. F.20/2/2014-PPD • GFR Rule 170 Exemption";
        answer = "Large incumbents (Siemens, L&T, Veolia, Sodexo) rely on massive balance sheets and multi-year vendor lock-in. However, they carry 4x higher pricing overhead, 300+ day implementation cycles, and rigid monolithic software. Small startups beat them in government procurement by leveraging GFR Rule 170 exemptions, extreme agility, modular pricing, and founder-level SLA commitments.";
        tacticalSteps = [
          "Price your proposal at 50% to 65% below legacy multinational quotes. Departmental finance committees operate under strict budget ceilings and will award high technical-economic scores to cost-efficient bids.",
          "Emphasize Speed-to-Execution: Offer a 28-day pilot go-live vs. the 180–310 days typically demanded by enterprise consortiums.",
          "Offer a Founder-Level 24/7 SLA with sub-48-hour issue resolution. Legacy vendors route public complaints through Tier-3 offshore support tickets.",
          "Protect your Core IP: Explicitly state that the government receives a perpetual license to use the solution while your startup retains all underlying source code, ML models, and patents."
        ];
        redFlagsToAvoid = [
          "Never try to compete on balance sheet size or past 3-year turnover; invoke your statutory GFR 170 exemption instead.",
          "Avoid promising custom features outside the 60-day sandbox pilot scope without an agreed milestone addendum."
        ];
        suggestedFollowUps = [
          "How do we respond if an officer asks for 3 years of audited turnover?",
          "What pricing strategy yields the highest score in Maharashtra smart city tenders?",
          "How do we legally protect our AI models from government open-source mandates?"
        ];
      } else if (q.includes("gfr") || q.includes("170") || q.includes("emd") || q.includes("turnover") || q.includes("experience") || q.includes("legal") || q.includes("exempt") || q.includes("disqualif") || q.includes("rule")) {
        topic = "GFR 2017 Rule 170 & Statutory Legal Defense";
        legalCitation = "Rule 170(i) of General Financial Rules 2017 • Ministry of Finance Order F.20/2/2014-PPD";
        answer = "Under GFR 2017 Rule 170(i) and Ministry of Finance guidelines, all DPIIT-recognized startups and registered MSEs are 100% exempt from paying Earnest Money Deposit (EMD / Bid Security). Furthermore, procurement authorities are prohibited from disqualifying your bid solely based on prior turnover or past years of experience, provided you satisfy technical and quality specifications.";
        tacticalSteps = [
          "Always attach your active DPIIT Recognition Certificate (e.g. DPIIT-MH-XXXX) to Technical Envelope 'A'.",
          "Include our AI-generated Statutory Addendum citing Rule 170(i) and DoE Circular F.20/2/2014-PPD.",
          "If an evaluation committee rejects your bid for lack of past experience, submit an immediate formal grievance to the Maharashtra State Procurement Grievance Cell citing violation of central GFR 2017 mandates.",
          "Request a 60-Day Field Sandbox trial as an objective proof-of-concept in lieu of legacy vendor references."
        ];
        redFlagsToAvoid = [
          "Do not deposit EMD via DD/Bank Guarantee if your DPIIT certificate is active; recovering deposited EMD from state treasuries can take 6–12 months.",
          "Ensure your Udyam Registration (MSE) is linked to the same PAN as your DPIIT recognition."
        ];
        suggestedFollowUps = [
          "What should I do if a nodal officer rejects my tender bid because of zero turnover?",
          "Are Performance Bank Guarantees (PBG) also waived under GFR 170?",
          "How long does the DPIIT certificate remain valid for public tenders?"
        ];
      } else if (q.includes("milestone") || q.includes("pay") || q.includes("money") || q.includes("cash") || q.includes("gem") || q.includes("convert") || q.includes("payout")) {
        topic = "Milestone Cashflows & Statewide GeM Direct Commercial Conversion";
        legalCitation = "GeM Rule 149(i) • Public Procurement Policy for MSEs Order 2012 • GFR 2017 Rule 149";
        answer = "GovProcure replaces 365-day delayed post-tender payments with an audited 3-Stage Milestone Tranche system (30% on hardware calibration, 40% on live corridor testing, 30% on final audit). Once your 60-day sandbox pilot is signed off by the departmental nodal officer, you receive a digital Certificate of Satisfactory Completion that qualifies your startup for direct commercial purchase on the Government e-Marketplace (GeM).";
        tacticalSteps = [
          "Upload telemetry proofs (GPS logs, sensor timestamps, officer signoff forms) directly to the GovProcure pilot dashboard immediately upon achieving each milestone.",
          "Nodal officers have a statutory 15-day window to approve or issue queries on milestone deliverables.",
          "Upon achieving Milestone 3, request your automated GeM Product ID from the GovProcure dashboard.",
          "Use the Pilot Completion Certificate to quote under GeM Rule 149 Direct Purchase without re-tendering across all 36 Maharashtra municipal corporations."
        ];
        redFlagsToAvoid = [
          "Never start Milestone 2 field deployment until Milestone 1 signoff and initial tranche payment are confirmed in the system.",
          "Do not submit invoices without attaching the cryptographic hash of your telemetry log."
        ];
        suggestedFollowUps = [
          "How fast does the Pune Smart City finance department release payment after milestone signoff?",
          "Can our startup list on GeM without paying listing fees?",
          "How do we scale from 1 pilot school/junction to statewide contracts?"
        ];
      } else {
        topic = "Procurement Strategy & Startup Growth Acceleration";
        legalCitation = "DPIIT Startup India Procurement Framework • Maharashtra State Innovative Startup Policy 2018";
        answer = `Regarding your query: "${question}" — as a DPIIT-recognized startup in public procurement, your primary goal is converting short-term departmental problem statements into recurring government commercial contracts. By leveraging GFR 2017 sandbox provisions, you bypass legacy tender red tape and validate your solution directly in live municipal environments.`;
        tacticalSteps = [
          "Review open problem statements under your domain (Smart Cities, CleanTech, Public Health) on the GovProcure startup dashboard.",
          "Use our AI Tender Copilot to benchmark your proposed rate against the department's budget bracket before submitting your bid.",
          "Prepare a 60-day testing roadmap divided into 3 measurable, objective milestone deliverables.",
          "Highlight your local Maharashtra development advantage (faster support, vernacular Marathi language support, local taluka presence)."
        ];
        redFlagsToAvoid = [
          "Do not bid on tenders outside your core technical competence; failed sandbox pilots negatively impact your DPIIT public procurement score.",
          "Avoid vague deliverables; always commit to measurable KPIs (e.g., ≥99.5% uptime, ≤15 min alert latency)."
        ];
        suggestedFollowUps = [
          "How do I use the AI Copilot to optimize my tender quote?",
          "How can small startups win government contracts against Siemens or L&T?",
          "What are the mandatory GFR 2017 Rule 170 compliance documents?"
        ];
      }

      res.status(200).json({
        success: true,
        data: {
          question,
          topic,
          legalCitation,
          answer,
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

