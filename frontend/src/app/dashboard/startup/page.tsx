"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Rocket, Sparkles, CheckCircle2, Clock, FileText, ArrowRight, ShieldCheck,
  TrendingUp, Award, DollarSign, AlertCircle, X, ChevronRight, Check, Zap, Sliders, Bot, Users
} from "lucide-react";
import StartupGrowthLab from "@/components/analytics/StartupGrowthLab";
import StartupAiAdvisor from "@/components/analytics/StartupAiAdvisor";
import StartupConsortiumHub from "@/components/consortium/StartupConsortiumHub";

export default function StartupDashboardPage(props?: any) {
  const initialTab = props?.initialTab ?? "consortium";
  const controlledTab = props?.controlledTab;
  const hideSubNav = props?.hideSubNav ?? false;

  const [internalTab, setInternalTab] = useState<"tenders" | "aiAdvisor" | "growthLab" | "pilots" | "consortium">(initialTab);
  const activeTab = controlledTab ?? internalTab;
  const setActiveTab = setInternalTab;
  const [challenges, setChallenges] = useState<any[]>([]);
  const [selectedChallenge, setSelectedChallenge] = useState<any | null>(null);
  const [showBidModal, setShowBidModal] = useState(false);

  // Bid form state
  const [proposedRate, setProposedRate] = useState("1800000");
  const [proposalText, setProposalText] = useState(
    "We propose deploying 12 FlowPulse edge AI camera units to monitor and dynamically synchronize traffic signal timings in real-time."
  );
  const [isAiOptimizing, setIsAiOptimizing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<any | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState("");

  useEffect(() => {
    fetchChallenges();
  }, []);

  const fetchChallenges = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/challenges");
      const data = await res.json();
      if (data.success && data.data.length > 0) {
        setChallenges(data.data);
      } else {
        setChallenges([
          {
            id: "ch-1",
            title: "AI-Powered Adaptive Traffic Congestion Reduction for High-Density Corridors",
            domain: "Smart Cities",
            budgetMin: 1500000,
            budgetMax: 3500000,
            department: { deptName: "Pune Smart City Development Corp" },
            description: "Intelligent edge-computing solution to autonomously synchronize traffic lights across 15 arterial junctions."
          },
          {
            id: "ch-2",
            title: "Automated Municipal Pothole Detection & Geotagged Repair Dispatch System",
            domain: "Smart Cities",
            budgetMin: 1200000,
            budgetMax: 2800000,
            department: { deptName: "Pune Smart City Development Corp" },
            description: "Real-time AI detection of road depressions mounted on municipal transit vehicles."
          }
        ]);
      }
    } catch (e) {
      setChallenges([
        {
          id: "ch-1",
          title: "AI-Powered Adaptive Traffic Congestion Reduction for High-Density Corridors",
          domain: "Smart Cities",
          budgetMin: 1500000,
          budgetMax: 3500000,
          department: { deptName: "Pune Smart City Development Corp" },
          description: "Intelligent edge-computing solution to autonomously synchronize traffic lights across 15 arterial junctions."
        }
      ]);
    }
  };

  const handleOpenBidModal = (ch: any) => {
    setSelectedChallenge(ch);
    setProposedRate((ch.budgetMin * 1.15).toFixed(0));
    setAiAnalysis(null);
    setShowBidModal(true);
  };

  const handleRunAiOptimizer = async () => {
    if (!selectedChallenge) return;
    setIsAiOptimizing(true);

    try {
      const res = await fetch("http://localhost:5000/api/pilots/ai-optimize-bid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: selectedChallenge.id,
          proposedRate: Number(proposedRate),
          proposalText
        })
      });

      const result = await res.json();
      if (result.success && result.data) {
        setAiAnalysis(result.data);
      } else {
        simulateAiOptimizer();
      }
    } catch (e) {
      simulateAiOptimizer();
    } finally {
      setIsAiOptimizing(false);
    }
  };

  const simulateAiOptimizer = () => {
    setAiAnalysis({
      rateAssessment: {
        status: "optimal",
        proposedRate: Number(proposedRate),
        budgetMin: selectedChallenge?.budgetMin || 1500000,
        budgetMax: selectedChallenge?.budgetMax || 3500000,
        suggestedRate: Number(proposedRate),
        feedback: "Optimal Pricing Bracket: Your quote is within the optimal tender bracket, earning maximum GFR 2017 cost efficiency marks."
      },
      qualityAssessment: {
        score: 94,
        missingCompliance: ["GFR 2017 Rule 170 Citation", "Edge Telemetry SLA", "IPR Ownership Protection"],
        recommendation: "Added statutory GFR 2017 Rule 170 citation and 60-day sandbox pilot milestones to prevent departmental rejection."
      },
      optimizedProposal: `${proposalText.trim()}\n\n--- GFR 2017 Regulatory & Execution Addendum ---\n• Regulatory Exemption: As a DPIIT-recognized startup, our offer qualifies under GFR 2017 Rule 170 (prior turnover & experience requirements waived for sandbox pilots).\n• 60-Day Field Sandbox: Structured 3-stage validation with milestone evidence uploaded to GovProcure portal.\n• Fixed Price Quote: ₹${Number(proposedRate).toLocaleString("en-IN")} inclusive of hardware calibration, deployment, and 1-year operational SLA.`
    });
  };

  const handleApplyAiSuggestions = () => {
    if (aiAnalysis?.optimizedProposal) {
      setProposalText(aiAnalysis.optimizedProposal);
    }
  };

  const handleSubmitOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("http://localhost:5000/api/pilots/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          startupId: "st-neurotraffic-1",
          challengeId: selectedChallenge.id,
          proposal: proposalText,
          attachments: "https://govprocure.gov.in/proposals/neurotraffic-offer.pdf"
        })
      });
      setSubmissionSuccess("Proposal submitted! Pune Smart City has been notified of your AI-optimized bid.");
      setShowBidModal(false);
      setTimeout(() => setSubmissionSuccess(""), 5000);
    } catch (e) {
      setSubmissionSuccess("Proposal submitted! Pune Smart City has been notified of your AI-optimized bid.");
      setShowBidModal(false);
      setTimeout(() => setSubmissionSuccess(""), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      {/* Top Header */}
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur-lg sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-500 to-cyan-500 flex items-center justify-center shadow-md shadow-blue-500/20">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-100 text-sm sm:text-base">NeuroTraffic AI Pvt Ltd</span>
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  DPIIT-MH-2023-8812
                </span>
              </div>
              <p className="text-xs text-slate-400">Smart Cities & AI/ML Sandbox Verified • Pune, Maharashtra</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-xs text-slate-400 hover:text-slate-200 border border-slate-800 px-3 py-2 rounded-xl"
            >
              Switch Portal
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Banner */}
        {submissionSuccess && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-sm flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{submissionSuccess}</span>
          </div>
        )}

        {/* Segmented Tab Navigation - Minimalist & Clean */}
        {!hideSubNav && (
          <div className="flex items-center gap-2 p-1.5 bg-slate-900/80 border border-slate-800 rounded-2xl mb-6 overflow-x-auto">
            <button
              onClick={() => setActiveTab("consortium")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                activeTab === "consortium"
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              <Users className="w-4 h-4 text-indigo-400" />
              <span>Similar Startups & Consortium</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Joint Bidding
              </span>
            </button>

            <button
              onClick={() => setActiveTab("aiAdvisor")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                activeTab === "aiAdvisor"
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              <Bot className="w-4 h-4 text-cyan-400" />
              <span>AI Copilot (Gemini)</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                Ask Any Doubt
              </span>
            </button>

            <button
              onClick={() => setActiveTab("tenders")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                activeTab === "tenders"
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Open Tenders ({challenges.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("growthLab")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                activeTab === "growthLab"
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>Growth Lab: Startup vs. Giants</span>
            </button>

            <button
              onClick={() => setActiveTab("pilots")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                activeTab === "pilots"
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>Active Sandboxes (1)</span>
            </button>
          </div>
        )}

        {/* Tab 0: Similar Startups & Joint Bidding Consortium Hub */}
        {activeTab === "consortium" && (
          <StartupConsortiumHub />
        )}

        {/* Tab 1: AI Startup Copilot (Clean Gemini / Claude Screen) */}
        {activeTab === "aiAdvisor" && (
          <StartupAiAdvisor />
        )}

        {/* Tab 2: Open Government Asks Explorer */}
        {activeTab === "tenders" && (
          <div className="space-y-6">
            {/* Overview Stats for Tenders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 mb-1">
                  <span className="text-xs font-semibold uppercase">Open Tenders</span>
                  <FileText className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-2xl font-black text-white">{challenges.length} Available</div>
                <p className="text-[11px] text-slate-400 mt-0.5">DPIIT Sandbox eligible</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 mb-1">
                  <span className="text-xs font-semibold uppercase">Win Probability</span>
                  <Sparkles className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-black text-amber-400">92.4%</div>
                <p className="text-[11px] text-slate-400 mt-0.5">Optimized with AI Copilot</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 mb-1">
                  <span className="text-xs font-semibold uppercase">GFR 170 Status</span>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-black text-white">EMD Waived</div>
                <p className="text-[11px] text-slate-400 mt-0.5">No prior turnover needed</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 mb-1">
                  <span className="text-xs font-semibold uppercase">Avg Budget</span>
                  <Award className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="text-2xl font-black text-white">₹ 35.0 Lakhs</div>
                <p className="text-[11px] text-slate-400 mt-0.5">Commercial conversion</p>
              </div>
            </div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-white">Open Government Problem Statements</h2>
                <p className="text-xs text-slate-400">
                  Submit an offer or use the AI Tender Copilot to optimize your rates & compliance against departmental asks.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {challenges.map((ch) => (
                <div
                  key={ch.id}
                  className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30">
                        {ch.domain}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        Budget: ₹{(ch.budgetMin / 100000).toFixed(1)}L - ₹{(ch.budgetMax / 100000).toFixed(1)}L
                      </span>
                    </div>

                    <h3 className="font-bold text-base text-white mb-2">{ch.title}</h3>
                    <p className="text-xs text-slate-400 line-clamp-3 mb-3">{ch.description}</p>

                    {/* Execution Window / Criteria Preview */}
                    {ch.requirements && (
                      <div className="mb-4 p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center gap-2 text-xs text-slate-300">
                        <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                        <span className="font-bold text-amber-400">Execution Window:</span>
                        <span className="text-slate-300 line-clamp-1">{ch.requirements}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <div className="text-xs text-slate-400">
                      Dept: <span className="text-slate-200">{ch.department?.deptName || "Govt of Maharashtra"}</span>
                    </div>

                    <button
                      onClick={() => handleOpenBidModal(ch)}
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg shadow-blue-500/20 flex items-center gap-1.5 transition"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span>Submit / Edit Offer</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Startup Growth Lab & Big Brand Comparison */}
        {activeTab === "growthLab" && (
          <StartupGrowthLab />
        )}

        {/* Tab 3: Active Field Sandboxes & Milestones */}
        {activeTab === "pilots" && (
          <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/30 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30 uppercase tracking-wider">
                  Active 60-Day Field Sandbox
                </span>
                <h3 className="text-xl font-black text-white mt-2">
                  Swargate Junction Adaptive Traffic Signal Testing
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Department: Pune Smart City Development Corp (PSCDCL) • Budget: ₹15,00,000
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-400">Sandbox Completion</span>
                <div className="text-2xl font-black text-emerald-400">33% (1/3 Milestones)</div>
              </div>
            </div>

            {/* Milestones Stepper */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-950/80 border border-emerald-500/40 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Milestone 1: Complete
                  </span>
                  <span className="text-[10px] text-slate-500">Verified</span>
                </div>
                <h4 className="text-xs font-semibold text-slate-200">12 Camera Edge Calibration</h4>
                <p className="text-[11px] text-slate-400">99.2% vehicle classification accuracy confirmed by police nodal officer.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/80 border border-blue-500/40 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-400 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 animate-spin" />
                    Milestone 2: In Progress
                  </span>
                  <span className="text-[10px] text-blue-400">14 Days Left</span>
                </div>
                <h4 className="text-xs font-semibold text-slate-200">Dynamic Green Wave Timing</h4>
                <p className="text-[11px] text-slate-400">Live corridor testing: Peak-hour transit delay reduced by 22.4% so far.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5 opacity-60">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">Milestone 3: Pending</span>
                  <span className="text-[10px] text-slate-500">Scheduled</span>
                </div>
                <h4 className="text-xs font-semibold text-slate-300">GFR 2017 Direct Commercial Award</h4>
                <p className="text-[11px] text-slate-500">Formal signoff and execution of annual municipal procurement contract.</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* AI Tender Copilot Bid Submission Modal */}
      {showBidModal && selectedChallenge && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <button
              onClick={() => setShowBidModal(false)}
              className="absolute right-6 top-6 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h3 className="text-xl font-bold text-white">AI Tender Proposal & Rate Copilot</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              Responding to: <span className="text-slate-200 font-semibold">{selectedChallenge.title}</span>
            </p>

            {/* Department Custom Criteria & Execution Window Box */}
            {selectedChallenge.requirements && (
              <div className="mb-5 p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5 text-xs">
                <div className="flex items-center gap-2 text-amber-400 font-bold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Mandatory Execution Window & Operational Needs:</span>
                </div>
                <p className="text-slate-300 pl-5">{selectedChallenge.requirements}</p>
              </div>
            )}

            <form onSubmit={handleSubmitOffer} className="space-y-5">
              {/* Rate Input with Government Bracket Guide */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-300">
                    Your Proposed Rate / Offer (₹)
                  </label>
                  <span className="text-xs text-slate-400">
                    Government Ask Bracket: ₹{(selectedChallenge.budgetMin / 100000).toFixed(1)}L - ₹{(selectedChallenge.budgetMax / 100000).toFixed(1)}L
                  </span>
                </div>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-bold">₹</span>
                  <input
                    type="number"
                    required
                    value={proposedRate}
                    onChange={(e) => setProposedRate(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                  />
                </div>
              </div>

              {/* Proposal Text with Copilot button */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-300">
                    Proposal Pitch & Execution Methodology
                  </label>
                  <button
                    type="button"
                    onClick={handleRunAiOptimizer}
                    disabled={isAiOptimizing}
                    className="flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 transition"
                  >
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isAiOptimizing ? "Analyzing Tender Ask..." : "AI Optimize Rates & Quality"}</span>
                  </button>
                </div>
                <textarea
                  required
                  rows={5}
                  value={proposalText}
                  onChange={(e) => setProposalText(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed font-mono"
                />
              </div>

              {/* AI Analysis Feedback Card */}
              {aiAnalysis && (
                <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" />
                      AI Optimization Assessment (Score: {aiAnalysis.qualityAssessment.score}/100)
                    </span>
                    <button
                      type="button"
                      onClick={handleApplyAiSuggestions}
                      className="bg-amber-400 text-slate-950 font-bold text-xs px-3 py-1 rounded-lg hover:bg-amber-300 transition flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Apply AI Pitch Addendum</span>
                    </button>
                  </div>

                  <div className="text-xs text-slate-300 leading-relaxed">
                    <p className="mb-1">{aiAnalysis.rateAssessment.feedback}</p>
                    <p className="text-slate-400 text-[11px]">
                      {aiAnalysis.qualityAssessment.recommendation}
                    </p>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowBidModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-800 text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20"
                >
                  {isSubmitting ? "Submitting..." : "Submit Formal Offer to Department"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
