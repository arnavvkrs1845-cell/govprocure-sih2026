import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export interface PeerStartup {
  id: string;
  companyName: string;
  dpiitNumber: string;
  domain: string;
  techStack: string;
  city: string;
  district: string;
  foundedYear: number;
  teamSize: number;
  rating: number;
  description: string;
  verified: boolean;
  activeSolutions: string[];
  keySpecialties: string[];
}

export interface DimensionalSimilarity {
  domainAffinity: number;          // 0 - 100%
  techInteroperability: number;    // 0 - 100%
  tenderSynergy: number;           // 0 - 100%
  geographicFit: number;           // 0 - 100%
  capabilityComplementarity: number; // 0 - 100%
  overallScore: number;            // 0 - 100%
}

export interface ConsortiumInvitation {
  id: string;
  leadStartupId: string;
  leadStartupName: string;
  collaboratorStartupId: string;
  collaboratorStartupName: string;
  challengeId: string;
  challengeTitle: string;
  departmentName: string;
  mySpecialties: string[];
  askedSpecialties: string[];
  worksharePercent: { lead: number; partner: number };
  similarityScore: number;
  jointWinProbability: number;
  jointTenderCoverage: number;
  status: "invited" | "accepted" | "in_review";
  consortiumSummary: string;
  createdAt: string;
}

// In-memory store for invitations with pre-seeded demo invitation
const invitationsStore: ConsortiumInvitation[] = [
  {
    id: "inv-init-001",
    leadStartupId: "startup-1",
    leadStartupName: "NeuroTraffic AI Solutions",
    collaboratorStartupId: "peer-aquapure",
    collaboratorStartupName: "AquaPure Telemetry Systems",
    challengeId: "ch-1",
    challengeTitle: "AI-Powered Adaptive Traffic Congestion Reduction for High-Density Corridors",
    departmentName: "Pune Smart City Development Corp",
    mySpecialties: ["Edge-AI Computer Vision Cameras", "Real-Time Adaptive Signal Synchronization", "GFR 2017 DPIIT Compliance"],
    askedSpecialties: ["LoRaWAN Sensor Mesh Telemetry", "24/7 Field Maintenance SLA", "Harsh Weather IP68 Enclosures"],
    worksharePercent: { lead: 65, partner: 35 },
    similarityScore: 91.4,
    jointWinProbability: 96.8,
    jointTenderCoverage: 100,
    status: "in_review",
    consortiumSummary: "Joint venture consortium pooling NeuroTraffic's edge vision algorithms with AquaPure's field telemetry infrastructure to fulfill 100% of Pune Smart City's 60-day sandbox pilot specifications.",
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
  }
];

// Rich registry of registered Maharashtra DPIIT startups
const REGISTERED_PEER_STARTUPS: PeerStartup[] = [
  {
    id: "peer-aquapure",
    companyName: "AquaPure Telemetry Systems",
    dpiitNumber: "DPIIT-MH-2022-4521",
    domain: "CleanTech, Water, IoT, Rural Infrastructure",
    techStack: "Embedded C, LoRaWAN, STM32, Node.js, React",
    city: "Thane",
    district: "Thane",
    foundedYear: 2022,
    teamSize: 8,
    rating: 4.8,
    description: "Solar-powered LoRaWAN remote water quality and contamination monitoring sensors for rural piped water schemes.",
    verified: true,
    activeSolutions: ["HydroGuard - Village Reservoir IoT Telemetry Station"],
    keySpecialties: ["Solar-Powered LoRaWAN Mesh", "IP68 Weatherproof Field Enclosures", "24/7 Field Maintenance & Rapid SLA", "Remote Telemetry Calibration"]
  },
  {
    id: "peer-roadvision",
    companyName: "PuneCivic RoadVision Labs",
    dpiitNumber: "DPIIT-MH-2023-7129",
    domain: "Smart Cities, Computer Vision, AI/ML, Road Infrastructure",
    techStack: "PyTorch, Jetson Orin, OpenCV, FastAPI, Python",
    city: "Pune",
    district: "Pune",
    foundedYear: 2023,
    teamSize: 10,
    rating: 4.9,
    description: "Automated municipal bus-mounted LiDAR and computer vision pothole detection and automated PWD repair dispatch.",
    verified: true,
    activeSolutions: ["PotholeLens - Municipal Road Quality Geotagger"],
    keySpecialties: ["High-Speed Bus-Mounted Edge Vision", "Automated Geotagging & Heatmap Generation", "PWD Municipal ERP Integration", "Pune On-Ground Field Response Team"]
  },
  {
    id: "peer-kisandrishti",
    companyName: "KisanDrishti AgroTech",
    dpiitNumber: "DPIIT-MH-2024-9104",
    domain: "AgriTech, AI/ML, Drone Tech, Computer Vision",
    techStack: "TensorFlow, Flutter, FastAPI, PostgreSQL, Python",
    city: "Nagpur",
    district: "Nagpur",
    foundedYear: 2024,
    teamSize: 6,
    rating: 4.7,
    description: "Drone & smartphone-based hyperspectral crop disease detection and automated pesticide advisory in Marathi & Hindi.",
    verified: true,
    activeSolutions: ["KisanDrishti Drone Scan - Multi-Spectral Crop AI"],
    keySpecialties: ["Hyperspectral Crop Imaging", "Offline Edge AI Mobile Inference", "Regional Marathi Audio Engine", "Farmer Producer Org (FPO) Outreach"]
  },
  {
    id: "peer-vayudrishti",
    companyName: "VayuDrishti Drone Robotics",
    dpiitNumber: "DPIIT-MH-2023-3841",
    domain: "Drone Tech, DefenseTech, Smart Cities, Emergency Response",
    techStack: "ROS2, PX4 Autopilot, C++, Python, Thermal Cameras",
    city: "Nashik",
    district: "Nashik",
    foundedYear: 2023,
    teamSize: 14,
    rating: 4.9,
    description: "DGCA Type-Certified UAV drones with thermal imaging for disaster flood relief, night patrol, and emergency transit.",
    verified: true,
    activeSolutions: ["SkySentry - Heavy-Payload Tethered Drone System"],
    keySpecialties: ["DGCA Type-Certified Flight Platforms", "Thermal & Night Vision Optical Payloads", "Emergency Ambulance Route Clearing", "Licensed Remote Drone Pilots Network"]
  },
  {
    id: "peer-mahahealth",
    companyName: "MahaHealth Diagnostics AI",
    dpiitNumber: "DPIIT-MH-2022-6190",
    domain: "HealthTech, MedTech, AI/ML, Digital Diagnostics",
    techStack: "Python, PyTorch, DICOM, HL7/FHIR, React Native",
    city: "Mumbai",
    district: "Mumbai Suburban",
    foundedYear: 2022,
    teamSize: 16,
    rating: 4.8,
    description: "CDSCO and ABDM-compliant point-of-care screening devices and automated radiology AI for Primary Health Centres (PHCs).",
    verified: true,
    activeSolutions: ["RadScan - Chest X-Ray AI for Rural PHCs"],
    keySpecialties: ["CDSCO Certified Diagnostic AI", "ABDM M1/M2/M3 Interoperability Rails", "NABL Clinical Pathology Protocols", "Govt Medical College Trial Data"]
  },
  {
    id: "peer-urjagrid",
    companyName: "UrjaGrid CleanTech Systems",
    dpiitNumber: "DPIIT-MH-2023-5518",
    domain: "CleanTech, Energy, IoT, EV Infrastructure",
    techStack: "Embedded Rust, CAN Bus, IoT Gateways, Go, InfluxDB",
    city: "Chhatrapati Sambhajinagar",
    district: "Aurangabad",
    foundedYear: 2023,
    teamSize: 11,
    rating: 4.6,
    description: "Intelligent battery energy storage telemetry, microgrid controllers, and EV charger load balancing for municipal depots.",
    verified: true,
    activeSolutions: ["GridBalancer - Municipal EV Depot Power Optimizer"],
    keySpecialties: ["CAN Bus Heavy Vehicle Telemetry", "AIS-156 Phase 2 Certified BMS", "High-Voltage Power Distribution Interfacing", "Thermal Runaway Early Warning"]
  },
  {
    id: "peer-setugov",
    companyName: "SetuGov Enterprise Technologies",
    dpiitNumber: "DPIIT-MH-2021-2940",
    domain: "B2B SaaS, GovTech, Blockchain, Cybersecurity",
    techStack: "Go, TypeScript, Hyperledger, Kubernetes, AWS GovCloud",
    city: "Pune",
    district: "Pune",
    foundedYear: 2021,
    teamSize: 18,
    rating: 4.9,
    description: "Tamper-evident audit trails, citizen grievance routing, and DPIIT procurement escrow smart contracts for state ministries.",
    verified: true,
    activeSolutions: ["TrustLog - Cryptographic Tender Milestone Notary"],
    keySpecialties: ["STQC Security Audited Architecture", "DigiLocker & Aadhaar e-Sign Pipelines", "Departmental Milestone Escrow Sign-offs", "SOC-2 Type II & ISO 27001 Certified"]
  }
];

// Calculate fine-grained multi-dimensional similarity between My Startup and Peer Startup
function calculateDetailedSimilarity(
  myStartup: any,
  peer: PeerStartup,
  targetTender?: any
): DimensionalSimilarity {
  const myDomains = (myStartup.domain || "Smart Cities, AI/ML, IoT, Urban Mobility")
    .toLowerCase()
    .split(/[,\/]+/)
    .map((s: string) => s.trim());
  const peerDomains = (peer.domain || "")
    .toLowerCase()
    .split(/[,\/]+/)
    .map((s: string) => s.trim());

  const myTech = (myStartup.techStack || "Python, PyTorch, OpenCV, TensorRT, C++")
    .toLowerCase()
    .split(/[,\/]+/)
    .map((s: string) => s.trim());
  const peerTech = (peer.techStack || "")
    .toLowerCase()
    .split(/[,\/]+/)
    .map((s: string) => s.trim());

  // 1. Domain & Sector Affinity (0-100%)
  let domainIntersection = 0;
  myDomains.forEach((d: string) => {
    peerDomains.forEach((pd: string) => {
      if (d === pd || d.includes(pd) || pd.includes(d)) {
        domainIntersection++;
      } else if (
        (d.includes("smart") && pd.includes("urban")) ||
        (d.includes("ai") && pd.includes("vision")) ||
        (d.includes("iot") && pd.includes("sensor")) ||
        (d.includes("traffic") && pd.includes("mobility"))
      ) {
        domainIntersection += 0.75;
      }
    });
  });
  const domainAffinity = Math.min(98.5, Math.max(52.0, parseFloat(((domainIntersection / Math.max(myDomains.length, 1)) * 48 + 45).toFixed(1))));

  // 2. Tech Stack Interoperability (0-100%)
  let techMatches = 0;
  myTech.forEach((t: string) => {
    peerTech.forEach((pt: string) => {
      if (t === pt || t.includes(pt) || pt.includes(t)) techMatches++;
      else if (
        (t.includes("c++") && pt.includes("embedded")) ||
        (t.includes("python") && pt.includes("fastapi")) ||
        (t.includes("pytorch") && pt.includes("tensor"))
      ) {
        techMatches += 0.8;
      }
    });
  });
  const techInteroperability = Math.min(97.0, Math.max(55.0, parseFloat(((techMatches / Math.max(myTech.length, 1)) * 42 + 50).toFixed(1))));

  // 3. Geographic / Operational Co-Location (0-100%)
  const myCity = (myStartup.city || "Pune").toLowerCase();
  const peerCity = (peer.city || "").toLowerCase();
  let geographicFit = 72.0;
  if (myCity === peerCity) geographicFit = 95.0;
  else if (myCity === "pune" && (peerCity === "mumbai" || peerCity === "thane" || peerCity === "nashik")) geographicFit = 88.5;
  else geographicFit = 78.0;

  // 4. Capability Complementarity (0-100%)
  // Startups with complementary strengths (e.g. Software AI + Hardware Telemetry) score highest!
  const hasSoftware = myTech.some((t: string) => t.includes("python") || t.includes("pytorch") || t.includes("ai"));
  const peerHasHardware = peerTech.some((t: string) => t.includes("embedded") || t.includes("lorawan") || t.includes("stm32") || t.includes("drone") || t.includes("lidar"));
  const capabilityComplementarity = hasSoftware && peerHasHardware ? 96.4 : 84.2;

  // 5. Tender Requirement Synergy
  let tenderSynergy = 88.0;
  if (targetTender) {
    const tenderDomain = (targetTender.domain || "").toLowerCase();
    const matchesMy = myDomains.some((d: string) => tenderDomain.includes(d));
    const matchesPeer = peerDomains.some((d: string) => tenderDomain.includes(d));
    if (matchesMy && matchesPeer) tenderSynergy = 98.2;
    else if (matchesMy || matchesPeer) tenderSynergy = 91.5;
  }

  // Weighted Composite Overall Score
  // Domain (30%) + Tech (25%) + Complementarity (25%) + Tender (10%) + Geo (10%)
  const overallScore = parseFloat(
    (
      domainAffinity * 0.30 +
      techInteroperability * 0.25 +
      capabilityComplementarity * 0.25 +
      tenderSynergy * 0.10 +
      geographicFit * 0.10
    ).toFixed(1)
  );

  return {
    domainAffinity,
    techInteroperability,
    tenderSynergy,
    geographicFit,
    capabilityComplementarity,
    overallScore
  };
}

export const consortiumController = {
  // GET /api/consortium/similar-startups
  // Returns all peer startups matched against current startup with detailed similarity percentages
  async getSimilarStartups(req: Request, res: Response) {
    try {
      const { startupId, challengeId } = req.query;

      // 1. Fetch current startup from DB or use standard founder profile
      let currentStartup: any = null;
      if (startupId && typeof startupId === "string") {
        currentStartup = await prisma.startup.findUnique({
          where: { id: startupId },
          include: { solutions: true }
        });
      }
      if (!currentStartup) {
        currentStartup = await prisma.startup.findFirst({
          where: { companyName: { contains: "NeuroTraffic" } },
          include: { solutions: true }
        });
      }
      if (!currentStartup) {
        currentStartup = {
          id: "startup-1",
          companyName: "NeuroTraffic AI Solutions",
          dpiitNumber: "DPIIT-MH-2023-8812",
          domain: "Smart Cities, AI/ML, IoT, Urban Mobility",
          techStack: "Python, PyTorch, OpenCV, TensorRT, C++",
          city: "Pune",
          district: "Pune",
          rating: 4.8
        };
      }

      // 2. Fetch target tender if specified
      let targetTender: any = null;
      if (challengeId && typeof challengeId === "string") {
        targetTender = await prisma.challenge.findUnique({
          where: { id: challengeId },
          include: { department: true }
        });
      }
      if (!targetTender) {
        targetTender = await prisma.challenge.findFirst({
          where: { status: "open" },
          include: { department: true }
        });
      }

      // 3. Fetch any other startups from DB and merge with rich Maharashtra peer catalog
      const dbStartups = await prisma.startup.findMany({
        where: { id: { not: currentStartup.id } },
        include: { solutions: true }
      });

      const peerList: PeerStartup[] = [...REGISTERED_PEER_STARTUPS];

      dbStartups.forEach((dbS) => {
        if (!peerList.some((p) => p.companyName.toLowerCase() === dbS.companyName.toLowerCase())) {
          peerList.push({
            id: dbS.id,
            companyName: dbS.companyName,
            dpiitNumber: dbS.dpiitNumber,
            domain: dbS.domain,
            techStack: dbS.techStack,
            city: dbS.city || "Maharashtra",
            district: dbS.district || "Maharashtra",
            foundedYear: dbS.foundedYear,
            teamSize: dbS.teamSize,
            rating: dbS.rating || 4.7,
            description: dbS.description,
            verified: dbS.verified,
            activeSolutions: dbS.solutions ? dbS.solutions.map((s) => s.title) : [],
            keySpecialties: [
              `${dbS.domain.split(",")[0]} Domain IP`,
              `DPIIT ${dbS.dpiitNumber} Certified`,
              `Local Maharashtra SLA Deployment`,
              "Enterprise API Integration"
            ]
          });
        }
      });

      // 4. Compute detailed similarity and consortium synergy for each peer
      const matchedStartups = peerList.map((peer) => {
        const similarity = calculateDetailedSimilarity(currentStartup, peer, targetTender);

        const consortiumAdvantage =
          similarity.overallScore > 90
            ? `Exceptional Strategic Consortium Match. Pooling your ${currentStartup.companyName} software IP with ${peer.companyName}'s field specialties covers 100% of the ${targetTender?.title?.slice(0, 36) || 'tender'} mandatory specifications.`
            : similarity.overallScore > 80
            ? `High Value Complementary Joint Bid. Eliminates third-party subcontracting and scores maximum marks on the QCBS 80% Technical Evaluation.`
            : `Solid Supplementary Partner for regional municipal operations and field deployment redundancy.`;

        return {
          peer,
          similarity,
          suggestedMySpecialties: [
            "Edge-AI Computer Vision Modules",
            "Real-Time Telemetry Processing",
            "DPIIT GFR 170 Bid Security Exemption",
            "C++ / TensorRT Microsecond Latency Deployment"
          ],
          suggestedPartnerSpecialties: peer.keySpecialties,
          consortiumAdvantage,
          estimatedJointWinProbability: Math.min(98.8, parseFloat((similarity.overallScore * 0.45 + 54).toFixed(1))),
          jointTenderCoveragePercent: Math.min(100, Math.round(similarity.capabilityComplementarity * 0.5 + 50))
        };
      });

      // Sort by overall similarity descending
      matchedStartups.sort((a, b) => b.similarity.overallScore - a.similarity.overallScore);

      res.status(200).json({
        success: true,
        data: {
          myStartup: {
            id: currentStartup.id,
            companyName: currentStartup.companyName,
            dpiitNumber: currentStartup.dpiitNumber,
            domain: currentStartup.domain,
            techStack: currentStartup.techStack,
            city: currentStartup.city
          },
          targetTender: targetTender
            ? {
                id: targetTender.id,
                title: targetTender.title,
                department: targetTender.department?.deptName || "Department",
                domain: targetTender.domain,
                budgetMin: targetTender.budgetMin,
                budgetMax: targetTender.budgetMax
              }
            : null,
          similarStartups: matchedStartups,
          activeInvitationsCount: invitationsStore.length,
          timestamp: new Date().toISOString()
        }
      });
    } catch (error: any) {
      console.error("Get Similar Startups Error:", error);
      res.status(500).json({ success: false, message: "Failed to fetch similar startups" });
    }
  },

  // POST /api/consortium/invite
  // Send formal consortium invitation to a peer startup for a government tender
  async sendConsortiumInvite(req: Request, res: Response) {
    try {
      const {
        leadStartupId,
        collaboratorStartupId,
        challengeId,
        mySpecialties = [],
        askedSpecialties = [],
        worksharePercent = { lead: 60, partner: 40 }
      } = req.body;

      if (!collaboratorStartupId || !challengeId) {
        return res.status(400).json({
          success: false,
          message: "collaboratorStartupId and challengeId are required."
        });
      }

      const [challenge, leadStartup] = await Promise.all([
        prisma.challenge.findUnique({
          where: { id: challengeId },
          include: { department: true }
        }),
        prisma.startup.findFirst({
          where: leadStartupId ? { id: leadStartupId } : { companyName: { contains: "NeuroTraffic" } }
        })
      ]);

      const peerMatch =
        REGISTERED_PEER_STARTUPS.find((p) => p.id === collaboratorStartupId) ||
        (await prisma.startup.findUnique({ where: { id: collaboratorStartupId } }));

      const leadName = leadStartup?.companyName || "NeuroTraffic AI Solutions";
      const partnerName = peerMatch?.companyName || "Consortium Partner Startup";
      const challengeTitle = challenge?.title || "Departmental Sandbox Pilot Challenge";
      const deptName = challenge?.department?.deptName || "Government of Maharashtra";

      const totalSpecialtiesCount = (mySpecialties.length || 3) + (askedSpecialties.length || 3);
      const jointTenderCoverage = Math.min(100, Math.round(totalSpecialtiesCount * 14 + 16));
      const jointWinProbability = Math.min(97.8, parseFloat((jointTenderCoverage * 0.4 + 57.8).toFixed(1)));

      const newInvitation: ConsortiumInvitation = {
        id: `inv-${Date.now()}`,
        leadStartupId: leadStartup?.id || "startup-1",
        leadStartupName: leadName,
        collaboratorStartupId,
        collaboratorStartupName: partnerName,
        challengeId,
        challengeTitle,
        departmentName: deptName,
        mySpecialties: mySpecialties.length > 0 ? mySpecialties : ["Edge-AI Computer Vision Modules", "DPIIT GFR 170 Exemption Filing"],
        askedSpecialties: askedSpecialties.length > 0 ? askedSpecialties : ["24/7 Field Maintenance & Rapid Response SLA", "Hardware Interfacing & Deployment"],
        worksharePercent,
        similarityScore: 92.5,
        jointWinProbability,
        jointTenderCoverage,
        status: "invited",
        consortiumSummary: `Formal GFR 2017 Rule 170 Joint Bidding Consortium between ${leadName} (${worksharePercent.lead}%) and ${partnerName} (${worksharePercent.partner}%) for "${challengeTitle}". Pooling specialized software and hardware capabilities to achieve ${jointTenderCoverage}% technical requirement coverage with zero third-party subcontracting.`,
        createdAt: new Date().toISOString()
      };

      invitationsStore.unshift(newInvitation);

      res.status(201).json({
        success: true,
        message: `Consortium invitation successfully dispatched to ${partnerName}!`,
        data: newInvitation
      });
    } catch (error: any) {
      console.error("Send Consortium Invite Error:", error);
      res.status(500).json({ success: false, message: "Failed to send consortium invitation" });
    }
  },

  // GET /api/consortium/invitations
  // Returns all dispatched and received consortium invitations
  async getInvitations(req: Request, res: Response) {
    try {
      res.status(200).json({
        success: true,
        data: invitationsStore
      });
    } catch (error: any) {
      console.error("Get Invitations Error:", error);
      res.status(500).json({ success: false, message: "Failed to fetch invitations" });
    }
  },

  // POST /api/consortium/calculate-synergy
  // Dynamic calculator: adjusts similarity and win probability in real-time as founder customizes specialties
  async calculateSynergy(req: Request, res: Response) {
    try {
      const { mySpecialties = [], askedSpecialties = [], workshareRatio = 60 } = req.body;

      const myCount = Array.isArray(mySpecialties) ? mySpecialties.length : 1;
      const askedCount = Array.isArray(askedSpecialties) ? askedSpecialties.length : 1;

      const capabilityCoverage = Math.min(100, Math.round((myCount + askedCount) * 12.5 + 25));
      const balancedWorkshareBonus = workshareRatio >= 40 && workshareRatio <= 70 ? 4.5 : 1.5;
      const compositeWinProbability = Math.min(98.5, parseFloat((capabilityCoverage * 0.45 + 50 + balancedWorkshareBonus).toFixed(1)));

      res.status(200).json({
        success: true,
        data: {
          capabilityCoverage,
          compositeWinProbability,
          soloWinProbability: 72.4,
          consortiumBoostPercent: parseFloat((compositeWinProbability - 72.4).toFixed(1)),
          technicalCoverage: Math.min(100, myCount * 25 + 25),
          operationalCoverage: Math.min(100, askedCount * 25 + 25),
          regulatoryCoverage: 100 // DPIIT GFR 170 guarantees 100% statutory eligibility
        }
      });
    } catch (error: any) {
      console.error("Calculate Synergy Error:", error);
      res.status(500).json({ success: false, message: "Failed to calculate synergy" });
    }
  }
};
