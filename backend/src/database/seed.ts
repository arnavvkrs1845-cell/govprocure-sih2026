import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding GovProcure SQLite database with realistic Maharashtra Hackathon data...");

  // Clean existing data
  await prisma.auditLog.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.procurementDoc.deleteMany();
  await prisma.procurement.deleteMany();
  await prisma.evaluation.deleteMany();
  await prisma.kPI.deleteMany();
  await prisma.milestone.deleteMany();
  await prisma.pilot.deleteMany();
  await prisma.application.deleteMany();
  await prisma.challenge.deleteMany();
  await prisma.solution.deleteMany();
  await prisma.startup.deleteMany();
  await prisma.department.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.user.deleteMany();

  const salt = await bcrypt.genSalt(10);
  const defaultPasswordHash = await bcrypt.hash("password123", salt);

  // 1. Create Admin
  await prisma.user.create({
    data: {
      email: "admin@maharashtra.gov.in",
      passwordHash: defaultPasswordHash,
      name: "Maharashtra State Procurement Directorate",
      role: "ADMIN"
    }
  });

  // 2. Create Government Departments
  const deptUser1 = await prisma.user.create({
    data: {
      email: "pune.smartcity@maharashtra.gov.in",
      passwordHash: defaultPasswordHash,
      name: "Pune Smart City Development Corp (PSCDCL)",
      role: "DEPARTMENT"
    }
  });
  const dept1 = await prisma.department.create({
    data: {
      userId: deptUser1.id,
      deptName: "Pune Smart City Development Corp",
      ministry: "Urban Development Department",
      district: "Pune",
      budgetCode: "UDD-MH-2026-PUNE-04",
      contactInfo: "nodal.officer@pscdcl.org.in"
    }
  });

  const deptUser2 = await prisma.user.create({
    data: {
      email: "water.sanitation@maharashtra.gov.in",
      passwordHash: defaultPasswordHash,
      name: "Jal Jeevan Mission (Rural Water Supply)",
      role: "DEPARTMENT"
    }
  });
  const dept2 = await prisma.department.create({
    data: {
      userId: deptUser2.id,
      deptName: "Jal Jeevan Mission Maharashtra",
      ministry: "Water Supply and Sanitation Department",
      district: "Nashik",
      budgetCode: "WSS-MH-2026-RURAL-11",
      contactInfo: "chief.engineer@jaljeevan.mh.gov.in"
    }
  });

  const deptUser3 = await prisma.user.create({
    data: {
      email: "agri.innovation@maharashtra.gov.in",
      passwordHash: defaultPasswordHash,
      name: "Maharashtra Agriculture Innovation Mission",
      role: "DEPARTMENT"
    }
  });
  const dept3 = await prisma.department.create({
    data: {
      userId: deptUser3.id,
      deptName: "Directorate of Agriculture Maharashtra",
      ministry: "Agriculture and Farmers Welfare Department",
      district: "Nagpur",
      budgetCode: "AGR-MH-2026-TECH-08",
      contactInfo: "innovation.cell@krishi.maharashtra.gov.in"
    }
  });

  // 3. Create DPIIT Startups
  const startupUser1 = await prisma.user.create({
    data: {
      email: "founder@neurotraffic.ai",
      passwordHash: defaultPasswordHash,
      name: "NeuroTraffic AI Pvt Ltd",
      role: "STARTUP"
    }
  });
  const startup1 = await prisma.startup.create({
    data: {
      userId: startupUser1.id,
      companyName: "NeuroTraffic AI Solutions",
      dpiitNumber: "DPIIT-MH-2023-8812",
      description: "Edge-AI computer vision camera modules for real-time traffic signal dynamic timing and emergency vehicle green corridors.",
      domain: "Smart Cities, AI/ML, IoT, Urban Mobility",
      techStack: "Python, PyTorch, OpenCV, TensorRT, C++",
      teamSize: 12,
      foundedYear: 2023,
      city: "Pune",
      district: "Pune",
      verified: true,
      rating: 4.8
    }
  });

  const startupUser2 = await prisma.user.create({
    data: {
      email: "contact@aquapuresensors.in",
      passwordHash: defaultPasswordHash,
      name: "AquaPure Telemetry Systems",
      role: "STARTUP"
    }
  });
  const startup2 = await prisma.startup.create({
    data: {
      userId: startupUser2.id,
      companyName: "AquaPure Telemetry Systems",
      dpiitNumber: "DPIIT-MH-2022-4521",
      description: "Solar-powered LoRaWAN remote water quality and contamination monitoring sensors for rural piped water distribution.",
      domain: "CleanTech, Water, IoT, Rural Infrastructure",
      techStack: "Embedded C, LoRaWAN, Node.js, React",
      teamSize: 8,
      foundedYear: 2022,
      city: "Thane",
      district: "Thane",
      verified: true,
      rating: 4.6
    }
  });

  const startupUser3 = await prisma.user.create({
    data: {
      email: "ceo@kisandrishti.com",
      passwordHash: defaultPasswordHash,
      name: "KisanDrishti AgroTech",
      role: "STARTUP"
    }
  });
  const startup3 = await prisma.startup.create({
    data: {
      userId: startupUser3.id,
      companyName: "KisanDrishti AgroTech",
      dpiitNumber: "DPIIT-MH-2024-9104",
      description: "Drone & smartphone-based hyperspectral crop disease detection and automated pesticide recommendation engine in Marathi & Hindi.",
      domain: "AgriTech, AI/ML, Drone Tech",
      techStack: "TensorFlow, Flutter, FastAPI, PostgreSQL",
      teamSize: 6,
      foundedYear: 2024,
      city: "Nagpur",
      district: "Nagpur",
      verified: true,
      rating: 4.9
    }
  });

  // 4. Create Marketplace Solutions
  await prisma.solution.create({
    data: {
      startupId: startup1.id,
      title: "FlowPulse - Edge AI Adaptive Traffic Signal Unit",
      description: "Plug-and-play AI controller retrofits onto existing traffic lights to cut commuter wait times by 28% and provide automated ambulances green corridors.",
      domainTags: "Smart Cities, Traffic, AI, Computer Vision",
      techStack: "PyTorch, Jetson Xavier, MQTT",
      pricingModel: "usage-based",
      priceRange: "₹ 1,50,000 / junction unit",
      demoUrl: "https://demo.neurotraffic.ai/flowpulse",
      status: "active"
    }
  });

  await prisma.solution.create({
    data: {
      startupId: startup2.id,
      title: "HydroGuard - Village Reservoir IoT Telemetry Station",
      description: "Battery-less solar water purity probe measuring pH, turbidity, dissolved solids, and microbial risk transmitted via cellular LoRa mesh.",
      domainTags: "Water, Public Health, IoT, CleanTech",
      techStack: "STM32, LoRaWAN, Cloud Telemetry",
      pricingModel: "one-time",
      priceRange: "₹ 45,000 / node",
      demoUrl: "https://demo.aquapuresensors.in/dashboard",
      status: "active"
    }
  });

  // 5. Create Realistic Maharashtra Government Challenges
  const ch1 = await prisma.challenge.create({
    data: {
      departmentId: dept1.id,
      title: "AI-Powered Adaptive Traffic Congestion Reduction for High-Density Corridors",
      description: "Pune Smart City requires an intelligent edge-computing solution to autonomously synchronize traffic lights across 15 congested arterial junctions (Swargate - Hadapsar corridor), reducing peak-hour idling and granting emergency vehicle pre-emption.",
      domain: "Smart Cities",
      budgetMin: 1500000,
      budgetMax: 3500000,
      deadline: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
      requirements: "Must integrate with existing ITMS cameras; 99.5% uptime; latency under 200ms for green corridor triggering; GFR 2017 compliant pilot testbed provided.",
      evaluationCriteria: "Traffic wait time reduction (40%), Edge hardware reliability (30%), Cost effectiveness (20%), DPIIT Startup readiness (10%)",
      status: "open"
    }
  });

  const ch2 = await prisma.challenge.create({
    data: {
      departmentId: dept2.id,
      title: "Real-Time Bacterial & Heavy Metal Contamination Detection in Rural Water Schemes",
      description: "Jal Jeevan Mission Maharashtra seeks ultra-low-cost IoT sensor pods capable of operating without grid power to alert gram panchayat water operators of biological contamination within 15 minutes.",
      domain: "CleanTech",
      budgetMin: 1000000,
      budgetMax: 2500000,
      deadline: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000),
      requirements: "Solar powered, tamper-proof IP68 casing, automated SMS alerts in Marathi to local water guard (Jal Surakshak).",
      evaluationCriteria: "Sensor precision (35%), Maintenance-free lifespan (35%), Low unit cost at scale (30%)",
      status: "open"
    }
  });

  const ch3 = await prisma.challenge.create({
    data: {
      departmentId: dept3.id,
      title: "Automated Pink Bollworm & Fall Armyworm Early Warning via Village Drone Surveys",
      description: "Directorate of Agriculture seeks automated image-processing drone analytics to detect pest infestations across Vidarbha cotton farms 10 days before visible foliage destruction occurs.",
      domain: "AgriTech",
      budgetMin: 800000,
      budgetMax: 2000000,
      deadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      requirements: "Offline inference capability, multi-lingual farmer advisory reports, integration with MahaDBT portal.",
      evaluationCriteria: "Accuracy of pest detection (40%), Farmer accessibility (30%), Feasibility of drone battery logistics (30%)",
      status: "open"
    }
  });

  const ch4 = await prisma.challenge.create({
    data: {
      departmentId: dept1.id,
      title: "Automated Municipal Pothole Detection & Geotagged Repair Dispatch System",
      description: "Real-time AI detection of road surface depressions and potholes mounted on city buses and garbage trucks, generating auto-prioritized road repair tickets for PWD engineers.",
      domain: "Smart Cities",
      budgetMin: 1200000,
      budgetMax: 2800000,
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      requirements: "Accurate depth estimation (>3cm), auto-geotagging within 2 meters, daily heatmaps.",
      evaluationCriteria: "Detection accuracy (35%), Real-time processing (35%), Dashboard usability (30%)",
      status: "open"
    }
  });

  const ch5 = await prisma.challenge.create({
    data: {
      departmentId: dept1.id,
      title: "PM-POSHAN Mid-Day Meal Quality, Thermal Retention & Real-Time Delivery Tracking",
      description: "School Education Department (Pune Zilla Parishad) invites DPIIT-recognized startups for a 60-day sandbox contract to supply and monitor hot mid-day meals across 45 primary schools with strict temperature, FSSAI nutritional standards, and real-time delivery tracking.",
      domain: "Public Health & Nutrition",
      budgetMin: 1800000,
      budgetMax: 3200000,
      deadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
      requirements: "Delivery Window: Daily 10:30 AM – 11:45 AM (Strict 75-Min Window) | Pilot Duration: 60-Day Field Sandbox (10 Pilot Schools)",
      evaluationCriteria: JSON.stringify([
        { id: "c-1", name: "Delivery Window SLA", target: "Daily 10:30 AM – 11:45 AM (Max 10-min grace period)", weight: 30, mandatory: true },
        { id: "c-2", name: "Thermal Retention", target: "≥65°C upon arrival with digital probe telemetry", weight: 25, mandatory: true },
        { id: "c-3", name: "FSSAI Nutrition Standard", target: "Min 450 kcal & 12g protein per student meal", weight: 25, mandatory: true },
        { id: "c-4", name: "Digital Telemetry Log", target: "Daily photo & GPS timestamp log uploaded to GovProcure portal", weight: 20, mandatory: false }
      ]),
      status: "open"
    }
  });

  // 6. Create Application & Active Pilot for neurotraffic.ai on Challenge 1
  const application1 = await prisma.application.create({
    data: {
      startupId: startup1.id,
      challengeId: ch1.id,
      proposal: "We propose deploying 15 FlowPulse Edge AI controllers at the Swargate - Hadapsar corridor. Our system runs lightweight YOLOv8 models directly on solar-powered edge hardware, requiring zero trenching or fiber cabling.",
      attachments: "https://govprocure.gov.in/proposals/neurotraffic-pscdcl-pune.pdf",
      status: "pilot-initiated",
      score: 92.5,
      feedback: "Strong technical feasibility and prior testing in Pimpri-Chinchwad municipal limits."
    }
  });

  const pilot1 = await prisma.pilot.create({
    data: {
      applicationId: application1.id,
      startupId: startup1.id,
      departmentId: dept1.id,
      title: "60-Day Field Sandbox Pilot: Swargate Junction Corridor",
      description: "Live operational testing across 4 busy intersections to benchmark reduction in vehicle stoppage time under GFR 2017 Rule 170 sandbox provisions.",
      startDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000), // 20 days ago
      endDate: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000),   // 40 days remaining
      budget: 1500000,
      status: "active",
      evaluationScore: 8.8
    }
  });

  // Milestones for Pilot
  await prisma.milestone.create({
    data: {
      pilotId: pilot1.id,
      title: "Milestone 1: Edge Camera Deployment & Baseline Calibration",
      description: "Installation of 12 IP67 edge AI camera nodes and 7-day passive baseline traffic count collection.",
      dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      status: "completed",
      evidence: "https://govprocure.gov.in/evidence/m1-calibration-report.pdf",
      completedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000)
    }
  });

  await prisma.milestone.create({
    data: {
      pilotId: pilot1.id,
      title: "Milestone 2: Autonomous Dynamic Signal Timing & Green Corridor Trial",
      description: "Live adaptive actuation active during morning & evening rush hours; 5 simulated ambulance green wave runs.",
      dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      status: "in-progress"
    }
  });

  await prisma.milestone.create({
    data: {
      pilotId: pilot1.id,
      title: "Milestone 3: Final Departmental Validation & GFR 2017 Direct Procurement Certification",
      description: "Joint evaluation report by Traffic Police & PSCDCL for issuance of commercial procurement contract.",
      dueDate: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000),
      status: "pending"
    }
  });

  // KPIs for Pilot
  await prisma.kPI.create({
    data: {
      pilotId: pilot1.id,
      name: "Average Peak Hour Wait Time Reduction",
      target: 25.0,
      current: 22.4,
      unit: "%"
    }
  });

  await prisma.kPI.create({
    data: {
      pilotId: pilot1.id,
      name: "Emergency Vehicle Transit Time",
      target: 40.0,
      current: 38.5,
      unit: "% faster"
    }
  });

  console.log("✅ Seed completed successfully!");
  console.log("-----------------------------------------------");
  console.log("👤 Admin User:        admin@maharashtra.gov.in (password123)");
  console.log("🏛️ Dept User (Pune):  pune.smartcity@maharashtra.gov.in (password123)");
  console.log("🚀 Startup User:      founder@neurotraffic.ai (password123)");
  console.log("-----------------------------------------------");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
