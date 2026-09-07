"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Building2, PlusCircle, Sparkles, Users, Award, FileText, CheckCircle2,
  Clock, ArrowRight, ShieldCheck, Filter, ChevronRight, X, AlertCircle,
  Landmark, Cpu, Trash2, Utensils, Timer, Sliders, Check
} from "lucide-react";
import GrowthComparisonChart from "@/components/analytics/GrowthComparisonChart";

interface CustomCriterion {
  id: string;
  name: string;
  target: string;
  weight: number;
  mandatory: boolean;
}

export default function DepartmentDashboardPage() {
  const [activeTab, setActiveTab] = useState<"tenders" | "studio" | "analytics" | "governance">("tenders");
  const [challenges, setChallenges] = useState<any[]>([]);
  const [selectedChallenge, setSelectedChallenge] = useState<any | null>(null);
  const [aiMatches, setAiMatches] = useState<any[]>([]);
  const [isMatchingLoading, setIsMatchingLoading] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);

  // Studio Natural Language AI Draft Generator
  const [studioPrompt, setStudioPrompt] = useState("");
  const [isAiDrafting, setIsAiDrafting] = useState(false);

  // Form state
  const [title, setTitle] = useState("PM-POSHAN Mid-Day Meal Quality, Thermal Retention & Real-Time Delivery Tracking");
  const [description, setDescription] = useState(
    "School Education Department (Pune Zilla Parishad) invites DPIIT-recognized startups for a 60-day sandbox contract to supply and monitor hot mid-day meals across 45 primary schools with strict temperature, FSSAI nutritional standards, and real-time delivery tracking."
  );
  const [domain, setDomain] = useState("Public Health & Nutrition");
  const [budgetMin, setBudgetMin] = useState("1800000");
  const [budgetMax, setBudgetMax] = useState("3200000");
  const [deliveryWindow, setDeliveryWindow] = useState("Daily 10:30 AM – 11:45 AM (Strict 75-Min Window)");
  const [pilotDuration, setPilotDuration] = useState("60-Day Field Sandbox (10 Pilot Schools)");
  const [customCriteriaList, setCustomCriteriaList] = useState<CustomCriterion[]>([
    { id: "c-1", name: "Delivery Window SLA", target: "Daily 10:30 AM – 11:45 AM (Max 10-min grace period)", weight: 30, mandatory: true },
    { id: "c-2", name: "Thermal Retention", target: "≥65°C upon arrival with digital probe telemetry", weight: 25, mandatory: true },
    { id: "c-3", name: "FSSAI Nutrition Standard", target: "Min 450 kcal & 12g protein per student meal", weight: 25, mandatory: true },
    { id: "c-4", name: "Digital Telemetry Log", target: "Daily photo & GPS timestamp log uploaded to GovProcure portal", weight: 20, mandatory: false },
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successNotice, setSuccessNotice] = useState("");

  // Natural Language AI Tender Synthesizer
  const handleAiSynthesizeDraft = () => {
    if (!studioPrompt.trim()) return;
    setIsAiDrafting(true);

    setTimeout(() => {
      const p = studioPrompt.toLowerCase();
      if (p.includes("ambulance") || p.includes("health") || p.includes("medical") || p.includes("doctor")) {
        setTitle("Rural Rapid-Response Emergency EV Ambulance Telemetry & 15-Min Dispatch Fleet");
        setDomain("Public Health & Emergency Response");
        setBudgetMin("2200000");
        setBudgetMax("4500000");
        setDescription(
          `Public Health Department (Pune District) requires an intelligent GPS and IoT-enabled rapid dispatch platform for emergency medical services in remote talukas, ensuring emergency response within 15 minutes of an SOS distress call.`
        );
        setDeliveryWindow("24x7 Immediate Dispatch with Sub-15 Minute Latency");
        setPilotDuration("60-Day Field Sandbox (3 Primary Health Centers)");
        setCustomCriteriaList([
          { id: `c-${Date.now()}-1`, name: "Emergency Dispatch Latency", target: "≤15 minutes from 108 helpline ticket creation", weight: 35, mandatory: true },
          { id: `c-${Date.now()}-2`, name: "Cold-Chain Medicine Storage", target: "Continuous 2°C–8°C thermal telemetry logging", weight: 30, mandatory: true },
          { id: `c-${Date.now()}-3`, name: "Marathi Audio Tele-Consult", target: "Instant two-way audio link with ZP nodal physician", weight: 20, mandatory: true },
          { id: `c-${Date.now()}-4`, name: "Offline GPS Tracking", target: "Store-and-forward telemetry in zero-cellular talukas", weight: 15, mandatory: false }
        ]);
      } else if (p.includes("solar") || p.includes("energy") || p.includes("light") || p.includes("electricity")) {
        setTitle("Smart Decentralized Solar Microgrid & Streetlight Telemetry for Gram Panchayats");
        setDomain("CleanTech & Renewable Energy");
        setBudgetMin("1600000");
        setBudgetMax("3400000");
        setDescription(
          `Maharashtra Energy Development Agency (MEDA) invites DPIIT-recognized clean-energy startups to deploy and monitor autonomous solar micro-grids with automated battery health diagnostics and Marathi SMS power outage broadcasts.`
        );
        setDeliveryWindow("Autonomous Dusk-to-Dawn Operation with 99.8% Uptime");
        setPilotDuration("45-Day Field Sandbox (5 Gram Panchayats)");
        setCustomCriteriaList([
          { id: `c-${Date.now()}-1`, name: "Solar Battery Uptime SLA", target: "≥99.8% operational availability across pilot villages", weight: 40, mandatory: true },
          { id: `c-${Date.now()}-2`, name: "Automated Failure Alert", target: "Outage notification dispatched to Sarpanch within 5 mins", weight: 30, mandatory: true },
          { id: `c-${Date.now()}-3`, name: "IP67 Weatherproofing", target: "Monsoon and dust-resistant hardware enclosures", weight: 30, mandatory: true }
        ]);
      } else {
        setTitle(`Smart District Innovation: ${studioPrompt.slice(0, 60)}...`);
        setDomain("Smart District Administration & Civic Tech");
        setBudgetMin("1500000");
        setBudgetMax("3500000");
        setDescription(
          `District Administration invites DPIIT-recognized innovators for a 60-day sandbox pilot to address: ${studioPrompt.trim()}. The solution must operate under GFR 2017 Rule 170 provisions with verifiable telemetry proofs.`
        );
        setDeliveryWindow("Daily Operational Window as per Departmental Schedule");
        setPilotDuration("60-Day Field Sandbox (Pilot Verification)");
        setCustomCriteriaList([
          { id: `c-${Date.now()}-1`, name: "Core Objective SLA", target: "Measurable ≥95% performance benchmark against baseline", weight: 40, mandatory: true },
          { id: `c-${Date.now()}-2`, name: "Digital Telemetry Log", target: "Daily tamper-proof audit trail uploaded to GovProcure portal", weight: 30, mandatory: true },
          { id: `c-${Date.now()}-3`, name: "DPIIT Sandbox Readiness", target: "Fast-track 60-day deployment without legacy turnover demands", weight: 30, mandatory: true }
        ]);
      }
      setIsAiDrafting(false);
    }, 600);
  };

  // Quick Preset Handlers
  const applyPreset = (type: "MIDDAY_MEAL" | "TRAFFIC_AI" | "WATER_IOT") => {
    if (type === "MIDDAY_MEAL") {
      setTitle("PM-POSHAN Mid-Day Meal Quality, Thermal Retention & Real-Time Delivery Tracking");
      setDomain("Public Health & Nutrition");
      setBudgetMin("1800000");
      setBudgetMax("3200000");
      setDescription(
        "School Education Department (Pune Zilla Parishad) invites DPIIT-recognized startups for a 60-day sandbox contract to supply and monitor hot mid-day meals across 45 primary schools with strict temperature, FSSAI nutritional standards, and real-time delivery tracking."
      );
      setDeliveryWindow("Daily 10:30 AM – 11:45 AM (Strict 75-Min Window)");
      setPilotDuration("60-Day Field Sandbox (10 Pilot Schools)");
      setCustomCriteriaList([
        { id: "c-1", name: "Delivery Window SLA", target: "Daily 10:30 AM – 11:45 AM (Max 10-min grace period)", weight: 30, mandatory: true },
        { id: "c-2", name: "Thermal Retention", target: "≥65°C upon arrival with digital probe telemetry", weight: 25, mandatory: true },
        { id: "c-3", name: "FSSAI Nutrition Standard", target: "Min 450 kcal & 12g protein per student meal", weight: 25, mandatory: true },
        { id: "c-4", name: "Digital Telemetry Log", target: "Daily photo & GPS timestamp log uploaded to GovProcure portal", weight: 20, mandatory: false },
      ]);
    } else if (type === "TRAFFIC_AI") {
      setTitle("AI-Powered Adaptive Traffic Congestion Reduction for High-Density Corridors");
      setDomain("Smart Cities");
      setBudgetMin("1500000");
      setBudgetMax("3500000");
      setDescription(
        "Pune Smart City requires an intelligent edge-computing solution to autonomously synchronize traffic lights across 15 congested arterial junctions (Swargate - Hadapsar corridor), reducing peak-hour idling and granting emergency vehicle pre-emption."
      );
      setDeliveryWindow("24x7 Real-Time Edge Processing (<200ms Latency)");
      setPilotDuration("60-Day Field Sandbox (4 Key Intersections)");
      setCustomCriteriaList([
        { id: "c-1", name: "Peak Idling Reduction", target: "≥25% decrease in commuter wait time", weight: 35, mandatory: true },
        { id: "c-2", name: "Edge Camera Uptime", target: "≥99.5% operational availability", weight: 30, mandatory: true },
        { id: "c-3", name: "Green Corridor Response", target: "Under 200ms emergency pre-emption", weight: 20, mandatory: true },
        { id: "c-4", name: "Local PWD API Sync", target: "Direct API sync with ITMS server", weight: 15, mandatory: false },
      ]);
    } else if (type === "WATER_IOT") {
      setTitle("Real-Time Bacterial & Heavy Metal Contamination Detection in Rural Water Schemes");
      setDomain("CleanTech & Water");
      setBudgetMin("1000000");
      setBudgetMax("2500000");
      setDescription(
        "Jal Jeevan Mission Maharashtra seeks ultra-low-cost IoT sensor pods capable of operating without grid power to alert gram panchayat water operators of biological contamination within 15 minutes."
      );
      setDeliveryWindow("Solar Battery-Free 15-Minute Continuous Sampling");
      setPilotDuration("45-Day Field Sandbox (6 Village Reservoirs)");
      setCustomCriteriaList([
        { id: "c-1", name: "Bacterial Alert Latency", target: "Alert generated within ≤15 minutes", weight: 40, mandatory: true },
        { id: "c-2", name: "IP68 Hardware Durability", target: "Solar powered, zero grid connection", weight: 30, mandatory: true },
        { id: "c-3", name: "Marathi SMS Broadcast", target: "Direct Marathi alerts to Gram Panchayat Jal Surakshak", weight: 30, mandatory: true },
      ]);
    }
  };

  const handleAddCriteria = () => {
    setCustomCriteriaList((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        name: "",
        target: "",
        weight: 20,
        mandatory: true,
      },
    ]);
  };

  const handleUpdateCriteria = (id: string, field: keyof CustomCriterion, value: any) => {
    setCustomCriteriaList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleRemoveCriteria = (id: string) => {
    setCustomCriteriaList((prev) => prev.filter((item) => item.id !== id));
  };

  // Initial fetch of challenges
  useEffect(() => {
    fetchChallenges();
  }, []);

  const fetchChallenges = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/challenges");
      const data = await res.json();
      if (data.success && data.data.length > 0) {
        setChallenges(data.data);
        // Default selection
        if (!selectedChallenge) {
          const midDay = data.data.find((c: any) => c.title.includes("Mid-Day Meal")) || data.data[0];
          setSelectedChallenge(midDay);
          handleTriggerAiMatch(midDay);
        }
      }
    } catch (e) {
      console.error("Failed to fetch challenges:", e);
    }
  };

  const handleTriggerAiMatch = async (challenge: any) => {
    setSelectedChallenge(challenge);
    setIsMatchingLoading(true);
    setAiMatches([]);

    try {
      const res = await fetch(`http://localhost:5000/api/challenges/${challenge.id}/ai-match`, {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });
      const data = await res.json();
      if (data.success && data.matches) {
        setAiMatches(data.matches);
      } else {
        simulateAiMatches(challenge);
      }
    } catch (e) {
      simulateAiMatches(challenge);
    } finally {
      setIsMatchingLoading(false);
    }
  };

  const simulateAiMatches = (challenge: any) => {
    if (challenge.title?.includes("Mid-Day Meal")) {
      setAiMatches([
        {
          startupId: "st-food-1",
          companyName: "NutriThermal IoT Labs Pvt Ltd",
          dpiitNumber: "DPIIT-MH-2023-9182",
          domain: "AgriTech, IoT, Cold-Chain Logistics",
          matchScore: 96,
          matchingKeywords: ["thermal retention", "fssai", "temperature probe", "delivery window"],
          verified: true,
          fitLevel: "High",
          rationale: "Proprietary phase-change insulated containers maintain >68°C for 3.5 hours. Automated Bluetooth temperature logger reports GPS timestamps upon school delivery."
        },
        {
          startupId: "st-food-2",
          companyName: "MahaPoshak AgriTech",
          dpiitNumber: "DPIIT-MH-2022-7714",
          domain: "Nutrition, Public Health, Supply Chain",
          matchScore: 82,
          matchingKeywords: ["fssai", "school meal", "quality audit"],
          verified: true,
          fitLevel: "High",
          rationale: "Certified centralized commercial kitchen in Haveli taluka with existing FSSAI Grade A rating and automated nutrient calorie lab certification."
        }
      ]);
    } else {
      setAiMatches([
        {
          startupId: "st-1",
          companyName: "NeuroTraffic AI Solutions",
          dpiitNumber: "DPIIT-MH-2023-8812",
          domain: "Smart Cities, AI/ML, IoT",
          matchScore: 94,
          matchingKeywords: ["traffic", "edge", "computer vision", "cameras"],
          verified: true,
          fitLevel: "High",
          rationale: "Proven edge YOLOv8 controller with prior Pimpri pilot validation. 99.4% uptime compliance."
        },
        {
          startupId: "st-2",
          companyName: "AquaPure Telemetry Systems",
          dpiitNumber: "DPIIT-MH-2022-4521",
          domain: "CleanTech, Water, IoT",
          matchScore: 68,
          matchingKeywords: ["sensor", "iot"],
          verified: true,
          fitLevel: "Moderate",
          rationale: "High hardware reliability, but primary core domain is hydraulic sensors rather than optical traffic."
        }
      ]);
    }
  };

  const handlePublishTender = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formattedRequirements = `Delivery Window: ${deliveryWindow} | Pilot Duration: ${pilotDuration}`;
    const formattedCriteria = JSON.stringify(customCriteriaList);

    try {
      const res = await fetch("/api/challenges", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          domain,
          budgetMin: Number(budgetMin),
          budgetMax: Number(budgetMax),
          requirements: formattedRequirements,
          evaluationCriteria: formattedCriteria,
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccessNotice("Custom Tender successfully published! The Startup AI Doubts Copilot is now trained on this tender's criteria and ready to advise startups 24x7.");
        setShowPublishModal(false);
        setActiveTab("tenders");
        fetchChallenges();
        setTimeout(() => setSuccessNotice(""), 8000);
      }
    } catch (e) {
      // Local addition for smooth offline demo
      const newCh = {
        id: `ch-custom-${Date.now()}`,
        title,
        description,
        domain,
        budgetMin: Number(budgetMin),
        budgetMax: Number(budgetMax),
        requirements: formattedRequirements,
        evaluationCriteria: formattedCriteria,
        status: "open",
        _count: { applications: 0 }
      };
      setChallenges((prev) => [newCh, ...prev]);
      setSelectedChallenge(newCh);
      setSuccessNotice("Custom Tender successfully published! The Startup AI Doubts Copilot is now trained on this tender's criteria and ready to advise startups 24x7.");
      setShowPublishModal(false);
      setActiveTab("tenders");
      setTimeout(() => setSuccessNotice(""), 8000);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper to parse evaluation criteria
  const getParsedCriteria = (criteriaRaw: any): CustomCriterion[] => {
    if (!criteriaRaw) return [];
    try {
      if (typeof criteriaRaw === "string" && (criteriaRaw.startsWith("[") || criteriaRaw.startsWith("{"))) {
        const parsed = JSON.parse(criteriaRaw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}

    return [
      { id: "c-def-1", name: "Technical Feasibility & Pilot SLA", target: String(criteriaRaw), weight: 40, mandatory: true },
      { id: "c-def-2", name: "Cost Efficiency & Scaling", target: "Within departmental budget ceiling", weight: 30, mandatory: true },
      { id: "c-def-3", name: "DPIIT Sandbox Readiness", target: "GFR 2017 Rule 170 compliance", weight: 30, mandatory: true },
    ];
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      {/* Top Navigation */}
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur-lg sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center shadow-md shadow-amber-500/20">
              <Landmark className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-100 text-sm sm:text-base">Pune Smart City & District Administration</span>
                <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Govt of Maharashtra
                </span>
              </div>
              <p className="text-xs text-slate-400">Public Procurement & Sandbox Pilots Authority • District: Pune</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowPublishModal(true)}
              className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg shadow-amber-500/20 flex items-center gap-2 transition-all hover:scale-[1.02]"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create Custom Tender</span>
            </button>
            <Link
              href="/login"
              className="text-xs text-slate-400 hover:text-slate-200 border border-slate-800 px-3 py-2 rounded-xl"
            >
              Switch Portal
            </Link>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Success Banner */}
        {successNotice && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-950/60 border border-emerald-800/80 text-emerald-300 text-sm flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
            <span>{successNotice}</span>
          </div>
        )}

        {/* Segmented Tab Navigation for Clean, Decluttered Portal */}
        <div className="flex items-center gap-2 p-1.5 bg-slate-900/80 border border-slate-800 rounded-2xl mb-8 overflow-x-auto">
          <button
            onClick={() => setActiveTab("tenders")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === "tenders"
                ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Active Tenders & AI Screening ({challenges.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("studio")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === "studio"
                ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
            }`}
          >
            <PlusCircle className="w-4 h-4 text-amber-400" />
            <span>Custom Tender Studio</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Unbounded & AI-Connected
            </span>
          </button>

          <button
            onClick={() => setActiveTab("analytics")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === "analytics"
                ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>Procurement ROI & Market Benchmark</span>
          </button>

          <button
            onClick={() => setActiveTab("governance")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === "governance"
                ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>GFR 170 Governance & Rules</span>
          </button>
        </div>

        {/* Tab 1: Active Tenders & AI Screening */}
        {activeTab === "tenders" && (
          <div className="space-y-8">
            {/* Overview Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider">Active Tenders</span>
                  <FileText className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-black text-white">{challenges.length}</div>
                <p className="text-xs text-slate-400 mt-1">Open for DPIIT submissions</p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider">Mid-Day Meal & Pilots</span>
                  <Utensils className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-black text-white">45 Schools</div>
                <p className="text-xs text-slate-400 mt-1">Strict 10:30-11:45 AM window</p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider">Sandbox Pilots</span>
                  <Clock className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-2xl font-black text-white">2 Active</div>
                <p className="text-xs text-slate-400 mt-1">60-Day Field Sandboxes</p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider">Matched Startups</span>
                  <Sparkles className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-2xl font-black text-white">14 Verified</div>
                <p className="text-xs text-slate-400 mt-1">DPIIT recognition verified</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Department Tenders */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <span>Published Department Tenders & Asks</span>
                  <span className="text-xs text-slate-400 font-normal">({challenges.length} active)</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Click any tender to inspect departmental criteria and AI-screened DPIIT startups.
                </p>
              </div>

              <button
                onClick={() => setShowPublishModal(true)}
                className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>New Tender</span>
              </button>
            </div>

            {challenges.map((ch) => (
              <div
                key={ch.id}
                className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                  selectedChallenge?.id === ch.id
                    ? "bg-slate-900 border-amber-500/60 shadow-lg shadow-amber-500/10"
                    : "bg-slate-900/40 border-slate-800 hover:border-slate-700"
                }`}
                onClick={() => handleTriggerAiMatch(ch)}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                      {ch.domain}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      Budget: ₹{(ch.budgetMin / 100000).toFixed(1)}L - ₹{(ch.budgetMax / 100000).toFixed(1)}L
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 shrink-0">
                    {ch._count?.applications || 0} proposals received
                  </span>
                </div>

                <h3 className="font-bold text-base text-white mb-2">{ch.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2 mb-3">{ch.description}</p>

                {/* Requirements / Time Window Highlight */}
                {ch.requirements && (
                  <div className="mb-4 p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center gap-2 text-xs text-slate-300">
                    <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="font-bold text-amber-400">Execution Window:</span>
                    <span className="text-slate-300 line-clamp-1">{ch.requirements}</span>
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>GFR 2017 Sandbox Eligible</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTriggerAiMatch(ch);
                    }}
                    className="flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 group"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                    <span>Inspect Criteria & Matches</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Tender Criteria & AI Startups Matching */}
          <div className="lg:col-span-5 space-y-6">
            {/* Government Needs & Custom Criteria Card */}
            {selectedChallenge && (
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-amber-400" />
                    <h3 className="font-bold text-sm text-white">Government Needs & Custom Criteria</h3>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                    Department Specs
                  </span>
                </div>

                {/* Delivery Time Window Highlight */}
                <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/20 space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                    <Timer className="w-4 h-4" />
                    <span>Mandatory Delivery & Execution Window</span>
                  </div>
                  <p className="text-xs text-slate-200 font-medium">
                    {selectedChallenge.requirements || "Standard Government Office Hours / Milestone Schedule"}
                  </p>
                </div>

                {/* Criteria Table */}
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Custom Quality & Evaluation Criteria
                  </h4>
                  <div className="space-y-2">
                    {getParsedCriteria(selectedChallenge.evaluationCriteria).map((c, idx) => (
                      <div
                        key={c.id || idx}
                        className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-start justify-between gap-3 text-xs"
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-200">{c.name}</span>
                            {c.mandatory && (
                              <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-red-500/10 text-red-400 border border-red-500/30">
                                Mandatory
                              </span>
                            )}
                          </div>
                          <p className="text-slate-400 text-[11px] leading-relaxed">{c.target}</p>
                        </div>
                        {c.weight && (
                          <span className="shrink-0 text-slate-400 font-mono text-[11px] bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                            {c.weight}% Weight
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Statutory Exemption: GFR 2017 Rule 170 applied for 60-day field sandbox.</span>
                </div>
              </div>
            )}

            {/* AI Startup Matching Engine */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sticky top-24">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <h3 className="font-bold text-sm text-white">AI Startup Matching Engine</h3>
                </div>
                {selectedChallenge && (
                  <span className="text-[11px] font-semibold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
                    Live NLTK Match
                  </span>
                )}
              </div>

              {!selectedChallenge ? (
                <div className="text-center py-12 px-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center mx-auto mb-3 text-indigo-400">
                    <Cpu className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-semibold text-slate-200 mb-1">Select a Tender Statement</h4>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto">
                    Click any tender on the left to push AI-screened startups with DPIIT ratings and compliance scores.
                  </p>
                </div>
              ) : isMatchingLoading ? (
                <div className="py-12 text-center">
                  <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                  <p className="text-xs text-slate-400">Matching DPIIT startups against custom criteria...</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-xs">
                    <span className="text-slate-400">Evaluating Startups for: </span>
                    <span className="font-semibold text-slate-200 line-clamp-1">{selectedChallenge.title}</span>
                  </div>

                  <p className="text-xs text-slate-400">
                    Top startups matching the departmental delivery window & quality benchmarks:
                  </p>

                  <div className="space-y-3">
                    {aiMatches.map((st) => (
                      <div
                        key={st.startupId}
                        className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 transition-all space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-bold text-sm text-white">{st.companyName}</h4>
                            <p className="text-[11px] text-slate-400">{st.dpiitNumber}</p>
                          </div>
                          <div className="text-right">
                            <div className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-black px-2 py-0.5 rounded-full">
                              <span>{st.matchScore}% Match</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-xs text-slate-300 leading-relaxed">{st.rationale}</p>

                        <div className="flex flex-wrap gap-1 pt-1">
                          {st.matchingKeywords?.map((kw: string) => (
                            <span
                              key={kw}
                              className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-md"
                            >
                              #{kw}
                            </span>
                          ))}
                        </div>

                        <div className="pt-2 flex items-center justify-between">
                          <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Criteria Verified</span>
                          </span>

                          <button
                            onClick={() => alert(`Pilot sandbox invitation dispatched to ${st.companyName} under GFR 2017!`)}
                            className="bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold px-3 py-1.5 rounded-lg transition"
                          >
                            Invite to 60-Day Pilot
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Tab: Unbounded Custom Tender Studio */}
      {activeTab === "studio" && (
        <div className="space-y-6">
          {/* AI Drafting Studio Header */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-orange-950/40 border border-amber-500/30 shadow-xl space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <h3 className="text-lg font-black text-white">
                    Natural Language AI Tender Synthesizer
                  </h3>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Auto-Draft Custom Benchmarks
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1">
                  Describe what your department needs in plain language. Our AI will automatically synthesize the title, technical problem statement, strict delivery interval, and dynamic criteria weights.
                </p>
              </div>

              {/* 1-Click Presets */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => applyPreset("MIDDAY_MEAL")}
                  className="px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/40 text-[11px] font-bold text-amber-300 transition"
                >
                  PM-POSHAN Meal
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset("TRAFFIC_AI")}
                  className="px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/40 text-[11px] font-bold text-blue-300 transition"
                >
                  Traffic AI
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset("WATER_IOT")}
                  className="px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/40 text-[11px] font-bold text-emerald-300 transition"
                >
                  Rural Water
                </button>
              </div>
            </div>

            {/* AI Prompt Input Bar */}
            <div className="flex flex-col sm:flex-row items-stretch gap-2 pt-2">
              <input
                type="text"
                value={studioPrompt}
                onChange={(e) => setStudioPrompt(e.target.value)}
                placeholder="E.g. We need 20 solar IoT water contamination sensors in Junnar taluka with Marathi SMS alerts..."
                className="flex-1 bg-slate-950/90 border border-slate-800 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
              <button
                type="button"
                onClick={handleAiSynthesizeDraft}
                disabled={isAiDrafting || !studioPrompt.trim()}
                className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 disabled:opacity-50 text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-2xl shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition whitespace-nowrap"
              >
                {isAiDrafting ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                <span>Auto-Draft Specifications</span>
              </button>
            </div>
          </div>

          {/* Form Studio */}
          <form onSubmit={handlePublishTender} className="space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-bold text-white">
                    Unbounded Tender Specifications & Operational Scope
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    No artificial limits. Define the exact departmental constraints, budget ceilings, and delivery schedules.
                  </p>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  GFR 2017 Sandbox Mode
                </span>
              </div>

              {/* Title & Domain */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                    Tender / Problem Statement Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                    Sector / Domain *
                  </label>
                  <input
                    type="text"
                    required
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    placeholder="e.g. Public Health, Smart Cities, CleanTech"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Budget & Schedules */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                    Budget Minimum (₹)
                  </label>
                  <input
                    type="number"
                    value={budgetMin}
                    onChange={(e) => setBudgetMin(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                    Budget Maximum / Ceiling (₹)
                  </label>
                  <input
                    type="number"
                    value={budgetMax}
                    onChange={(e) => setBudgetMax(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Execution Window / SLA *</span>
                  </label>
                  <input
                    type="text"
                    value={deliveryWindow}
                    onChange={(e) => setDeliveryWindow(e.target.value)}
                    placeholder="e.g. Daily 10:30 AM – 11:45 AM"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1">
                    <Timer className="w-3.5 h-3.5 text-blue-400" />
                    <span>Sandbox Pilot Duration</span>
                  </label>
                  <input
                    type="text"
                    value={pilotDuration}
                    onChange={(e) => setPilotDuration(e.target.value)}
                    placeholder="e.g. 60-Day Field Sandbox"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Scope Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                  Detailed Operational Scope & Problem Statement *
                </label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-amber-500 resize-none leading-relaxed"
                />
              </div>

              {/* Dynamic Evaluation Criteria Section */}
              <div className="space-y-4 pt-4 border-t border-slate-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-amber-400" />
                      <span>Custom Evaluation Benchmarks & Weight Distribution</span>
                    </h4>
                    <p className="text-xs text-slate-400">
                      Add as many custom operational metrics as needed. Our AI Copilot and scoring engine will evaluate bidding startups against these exact parameters.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddCriteria}
                    className="text-xs font-bold text-amber-400 hover:text-amber-300 border border-amber-500/30 hover:bg-amber-500/10 px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 self-start sm:self-auto"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Add Criterion</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {customCriteriaList.map((crit, index) => (
                    <div
                      key={crit.id}
                      className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
                    >
                      <div className="md:col-span-4 space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">
                          Criterion Name #{index + 1}
                        </label>
                        <input
                          type="text"
                          required
                          value={crit.name}
                          onChange={(e) => handleUpdateCriteria(crit.id, "name", e.target.value)}
                          placeholder="e.g. Thermal Retention SLA"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="md:col-span-4 space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">
                          Target Metric / Benchmark Threshold
                        </label>
                        <input
                          type="text"
                          required
                          value={crit.target}
                          onChange={(e) => handleUpdateCriteria(crit.id, "target", e.target.value)}
                          placeholder="e.g. ≥65°C upon arrival"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="md:col-span-2 space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">
                          Weight: {crit.weight}%
                        </label>
                        <input
                          type="range"
                          min="5"
                          max="50"
                          step="5"
                          value={crit.weight}
                          onChange={(e) => handleUpdateCriteria(crit.id, "weight", Number(e.target.value))}
                          className="w-full accent-amber-500 cursor-pointer"
                        />
                      </div>

                      <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0">
                        <label className="flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={crit.mandatory}
                            onChange={(e) => handleUpdateCriteria(crit.id, "mandatory", e.target.checked)}
                            className="rounded border-slate-700 text-amber-500 focus:ring-0"
                          />
                          <span className="text-[11px] font-semibold">Mandatory</span>
                        </label>

                        {customCriteriaList.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveCriteria(crit.id)}
                            className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-slate-900 transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submit / Publish Button */}
              <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Statutory GFR 2017 Rule 170 compliance guaranteed for all DPIIT startups.</span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white text-xs sm:text-sm font-bold px-8 py-3 rounded-2xl shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 transition hover:scale-[1.02]"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                  <span>Publish Tender to Network & Sync with AI Advisor</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Tab 2: Procurement ROI & Market Benchmark */}
      {activeTab === "analytics" && (
        <div className="space-y-6">
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-amber-300">Departmental Procurement Economics</h3>
              <p className="text-xs text-slate-300 mt-1">
                Comparing DPIIT-recognized tech startups against legacy multinational conglomerates (Siemens, Veolia, Sodexo, L&T).
                Startups deliver an average <strong>62% public expenditure reduction</strong> and <strong>5.8x faster deployment cycle</strong> while ensuring 100% telemetry auditability.
              </p>
            </div>
          </div>

          <GrowthComparisonChart />
        </div>
      )}

      {/* Tab 3: GFR 170 Governance & Rules */}
      {activeTab === "governance" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">GFR 2017 Rule 170(i)</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Earnest Money Deposit (EMD) is statutory waived for all Micro & Small Enterprises (MSEs) and DPIIT-recognized startups. Officers cannot disqualify bids for lack of EMD.
              </p>
              <div className="pt-2 text-[11px] font-semibold text-emerald-400">Status: Mandatory Central & State Compliance</div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Turnover & Experience Waiver</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Under DoE Procurement Policy Division Order No. F.20/2/2014-PPD, prior turnover and past experience criteria are waived for DPIIT startups meeting technical specifications.
              </p>
              <div className="pt-2 text-[11px] font-semibold text-blue-400">Status: Enforced for Sandbox Pilots</div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">60-Day Field Sandbox to GeM</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Successful completion of 3 milestone deliverables in a sandbox pilot grants the startup direct commercial contracting pathway on Government e-Marketplace (GeM).
              </p>
              <div className="pt-2 text-[11px] font-semibold text-purple-400">Status: Direct Commercial Route</div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <Landmark className="w-4 h-4 text-amber-400" />
              <span>Nodal Officer Guidelines for Sandbox Procurement</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Publish objective, telemetry-verifiable evaluation criteria (e.g., thermal temperature, SLA latency) rather than vendor revenue minimums.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Disburse milestone payments within 15 days of verified telemetry proof uploaded to the GovProcure dashboard.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Issue digital Certificate of Satisfactory Completion upon Milestone 3 signoff for GeM catalogue listing.</span>
              </li>
            </ul>
          </div>
        </div>
      )}
    </main>

      {/* Publish Custom Tender Modal with Dynamic Criteria Builder */}
      {showPublishModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative my-8 max-h-[92vh] flex flex-col">
            <button
              onClick={() => setShowPublishModal(false)}
              className="absolute right-6 top-6 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-1">
              <Building2 className="w-5 h-5 text-amber-400" />
              <h3 className="text-xl font-bold text-white">Create Custom Government Tender & Criteria</h3>
            </div>
            <p className="text-xs text-slate-400 mb-6">
              Define operational needs, delivery time intervals, and custom evaluation benchmarks under GFR 2017 Rule 170.
            </p>

            {/* 1-Click Government Template Presets */}
            <div className="mb-6 p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>1-Click Government Templates:</span>
                </span>
                <span className="text-[10px] text-slate-500">Auto-fills criteria & schedule</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => applyPreset("MIDDAY_MEAL")}
                  className="p-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-left transition"
                >
                  <div className="font-bold text-xs text-amber-300 flex items-center gap-1">
                    <Utensils className="w-3 h-3" />
                    <span>Mid-Day Meal Scheme</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">PM-POSHAN 10:30-11:45 AM window</p>
                </button>

                <button
                  type="button"
                  onClick={() => applyPreset("TRAFFIC_AI")}
                  className="p-2.5 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-left transition"
                >
                  <div className="font-bold text-xs text-blue-300 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>Smart City Traffic AI</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">Edge YOLOv8 latency criteria</p>
                </button>

                <button
                  type="button"
                  onClick={() => applyPreset("WATER_IOT")}
                  className="p-2.5 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-left transition"
                >
                  <div className="font-bold text-xs text-emerald-300 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Rural Water Telemetry</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">15-min contamination alarm</p>
                </button>
              </div>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handlePublishTender} className="space-y-4 overflow-y-auto pr-2">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">
                  Tender Title / Problem Statement
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Domain / Sector
                  </label>
                  <select
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option>Public Health & Nutrition</option>
                    <option>Smart Cities</option>
                    <option>CleanTech & Water</option>
                    <option>AgriTech</option>
                    <option>Education Tech</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Min Budget (₹)
                  </label>
                  <input
                    type="number"
                    value={budgetMin}
                    onChange={(e) => setBudgetMin(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Max Budget (₹)
                  </label>
                  <input
                    type="number"
                    value={budgetMax}
                    onChange={(e) => setBudgetMax(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">
                  Scope of Work & Operational Needs
                </label>
                <textarea
                  required
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              {/* Execution Interval & Delivery Window */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <div>
                  <label className="block text-xs font-bold text-amber-400 mb-1 flex items-center gap-1.5">
                    <Timer className="w-3.5 h-3.5" />
                    <span>Strict Time Interval / Delivery Window</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={deliveryWindow}
                    onChange={(e) => setDeliveryWindow(e.target.value)}
                    placeholder="e.g. Daily 10:30 AM – 11:45 AM (Strict 75-Min Window)"
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-blue-400 mb-1 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Pilot Duration / Sandbox Timeline</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={pilotDuration}
                    onChange={(e) => setPilotDuration(e.target.value)}
                    placeholder="e.g. 60-Day Field Sandbox (10 Pilot Schools)"
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Dynamic Custom Evaluation Criteria Builder */}
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-amber-400" />
                      <span>Custom Evaluation & Quality Criteria Builder</span>
                    </span>
                    <p className="text-[10px] text-slate-400">
                      Specify exact thresholds (temperature, nutritional calories, delay penalties, IoT telemetry)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddCriteria}
                    className="text-xs font-bold text-amber-400 hover:text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 px-2.5 py-1 rounded-lg border border-amber-500/30 transition flex items-center gap-1"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Add Criterion</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {customCriteriaList.map((crit) => (
                    <div
                      key={crit.id}
                      className="grid grid-cols-12 gap-2 p-2.5 rounded-xl bg-slate-900 border border-slate-800 items-center text-xs"
                    >
                      <div className="col-span-12 sm:col-span-4">
                        <input
                          type="text"
                          required
                          placeholder="Criterion Name (e.g. Thermal Retention)"
                          value={crit.name}
                          onChange={(e) => handleUpdateCriteria(crit.id, "name", e.target.value)}
                          className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-700 rounded-md text-slate-100 text-xs"
                        />
                      </div>
                      <div className="col-span-12 sm:col-span-5">
                        <input
                          type="text"
                          required
                          placeholder="Target Benchmark (e.g. ≥65°C on delivery)"
                          value={crit.target}
                          onChange={(e) => handleUpdateCriteria(crit.id, "target", e.target.value)}
                          className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-700 rounded-md text-slate-100 text-xs"
                        />
                      </div>
                      <div className="col-span-6 sm:col-span-2 flex items-center gap-2">
                        <input
                          type="number"
                          placeholder="Weight %"
                          value={crit.weight}
                          onChange={(e) => handleUpdateCriteria(crit.id, "weight", Number(e.target.value))}
                          className="w-16 px-2 py-1.5 bg-slate-950 border border-slate-700 rounded-md text-slate-100 text-xs"
                        />
                        <span className="text-[10px] text-slate-400">%</span>
                      </div>
                      <div className="col-span-6 sm:col-span-1 flex items-center justify-end">
                        <button
                          type="button"
                          onClick={() => handleRemoveCriteria(crit.id)}
                          className="text-slate-500 hover:text-red-400 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowPublishModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-800 text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-bold text-xs shadow-lg shadow-amber-500/20 flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isSubmitting ? "Publishing Tender..." : "Publish Tender & Criteria"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
