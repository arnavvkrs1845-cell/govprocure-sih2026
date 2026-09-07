"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Building2, PlusCircle, Sparkles, Users, Award, FileText, CheckCircle2,
  Clock, ArrowRight, ShieldCheck, Filter, ChevronRight, X, AlertCircle,
  Landmark, Cpu
} from "lucide-react";
import GrowthComparisonChart from "@/components/analytics/GrowthComparisonChart";

export default function DepartmentDashboardPage() {
  const [challenges, setChallenges] = useState<any[]>([]);
  const [selectedChallenge, setSelectedChallenge] = useState<any | null>(null);
  const [aiMatches, setAiMatches] = useState<any[]>([]);
  const [isMatchingLoading, setIsMatchingLoading] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [domain, setDomain] = useState("Smart Cities");
  const [budgetMin, setBudgetMin] = useState("1500000");
  const [budgetMax, setBudgetMax] = useState("3500000");
  const [requirements, setRequirements] = useState("Edge AI cameras, real-time sync under 200ms latency, 99.5% uptime.");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successNotice, setSuccessNotice] = useState("");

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
      } else {
        // Fallback default challenges for visual demo
        setChallenges([
          {
            id: "ch-1",
            title: "AI-Powered Adaptive Traffic Congestion Reduction for High-Density Corridors",
            domain: "Smart Cities",
            budgetMin: 1500000,
            budgetMax: 3500000,
            status: "open",
            description: "Pune Smart City requires edge-computing AI to autonomously synchronize traffic lights across 15 junctions.",
            _count: { applications: 3 }
          },
          {
            id: "ch-2",
            title: "Real-Time Bacterial Contamination Telemetry in Rural Water Schemes",
            domain: "CleanTech",
            budgetMin: 1000000,
            budgetMax: 2500000,
            status: "open",
            description: "Jal Jeevan Mission Maharashtra seeks ultra-low-cost IoT sensor pods operating without grid power.",
            _count: { applications: 2 }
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
          status: "open",
          description: "Pune Smart City requires edge-computing AI to autonomously synchronize traffic lights across 15 junctions.",
          _count: { applications: 3 }
        }
      ]);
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
  };

  const handlePublishTender = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("http://localhost:5000/api/challenges", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          departmentId: "dept-pune-1",
          title,
          description,
          domain,
          budgetMin,
          budgetMax,
          requirements
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccessNotice("Tender successfully published under GFR 2017 Rules! AI is now indexing eligible startups.");
        setShowPublishModal(false);
        fetchChallenges();
        setTimeout(() => setSuccessNotice(""), 5000);
      }
    } catch (e) {
      // Local addition
      setChallenges((prev) => [
        {
          id: `ch-custom-${Date.now()}`,
          title,
          description,
          domain,
          budgetMin: Number(budgetMin),
          budgetMax: Number(budgetMax),
          status: "open",
          _count: { applications: 0 }
        },
        ...prev
      ]);
      setSuccessNotice("Tender successfully published under GFR 2017 Rules! AI is now indexing eligible startups.");
      setShowPublishModal(false);
      setTimeout(() => setSuccessNotice(""), 5000);
    } finally {
      setIsSubmitting(false);
    }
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
                <span className="font-bold text-slate-100 text-sm sm:text-base">Pune Smart City Development Corp (PSCDCL)</span>
                <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Govt of Maharashtra
                </span>
              </div>
              <p className="text-xs text-slate-400">Urban Development Department • District: Pune</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowPublishModal(true)}
              className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg shadow-amber-500/20 flex items-center gap-2 transition-all hover:scale-[1.02]"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Publish Tender</span>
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

        {/* Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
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
              <span className="text-xs font-semibold uppercase tracking-wider">Sandbox Pilots</span>
              <Clock className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-2xl font-black text-white">1 Active</div>
            <p className="text-xs text-slate-400 mt-1">Swargate Junction (60 Days)</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Direct Procurement</span>
              <Award className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-black text-white">₹ 15.0 Lakhs</div>
            <p className="text-xs text-slate-400 mt-1">GFR 2017 Rule 170 waived</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Matched Startups</span>
              <Sparkles className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-2xl font-black text-white">12 Verified</div>
            <p className="text-xs text-slate-400 mt-1">Ready for automated pilot</p>
          </div>
        </div>

        {/* Growth & Vendor ROI Benchmark Comparison */}
        <div className="mb-8">
          <GrowthComparisonChart />
        </div>

        {/* Two-Column Section: Tenders on Left, AI Pushed Matches on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Department Tenders */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <span>Published Department Asks</span>
                <span className="text-xs text-slate-400 font-normal">({challenges.length} active)</span>
              </h2>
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
                <p className="text-xs text-slate-400 line-clamp-2 mb-4">{ch.description}</p>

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
                    <span>Run AI Matching</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: AI Startups Pushed for Selected Challenge */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sticky top-24">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <h3 className="font-bold text-sm text-white">AI Startup Matching Engine</h3>
                </div>
                {selectedChallenge && (
                  <span className="text-[11px] font-semibold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
                    Active Filter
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
                  <p className="text-xs text-slate-400">Scanning Maharashtra startup repository via NLTK...</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-xs">
                    <span className="text-slate-400">Target Tender: </span>
                    <span className="font-semibold text-slate-200">{selectedChallenge.title}</span>
                  </div>

                  <p className="text-xs text-slate-400">
                    Showing top startups matching this ask by domain, past pilots, and technical capabilities:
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
                            <span>DPIIT Sandbox Ready</span>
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
      </main>

      {/* Publish Tender Modal */}
      {showPublishModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setShowPublishModal(false)}
              className="absolute right-6 top-6 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-5 h-5 text-amber-400" />
              <h3 className="text-xl font-bold text-white">Publish New Department Tender</h3>
            </div>
            <p className="text-xs text-slate-400 mb-6">
              Compliant with Maharashtra State Startup Policy & GFR 2017 Rule 170.
            </p>

            <form onSubmit={handlePublishTender} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">
                  Tender Title / Problem Statement
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. AI-Based Real-time Water Quality Monitoring"
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">
                  Domain / Sector
                </label>
                <select
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option>Smart Cities</option>
                  <option>CleanTech & Water</option>
                  <option>AgriTech</option>
                  <option>Public Health</option>
                  <option>Education Tech</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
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
                  Scope of Work & Challenge Details
                </label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detail the operational challenge, field testbed, and required outcomes..."
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">
                  Technical Requirements & Uptime Specs
                </label>
                <input
                  type="text"
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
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
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-bold text-xs shadow-lg shadow-amber-500/20"
                >
                  {isSubmitting ? "Publishing..." : "Publish & Notify Matching Startups"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
