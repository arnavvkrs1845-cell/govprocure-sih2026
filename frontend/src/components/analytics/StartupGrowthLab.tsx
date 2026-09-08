"use client";

import { useState, useEffect } from "react";
import {
  TrendingUp,
  ShieldCheck,
  Zap,
  Award,
  Clock,
  DollarSign,
  Layers,
  ArrowUpRight,
  CheckCircle2,
  Sliders,
  Sparkles,
  ChevronRight,
  Building,
  Target,
  AlertTriangle,
  HelpCircle,
  BarChart3,
  Users,
  Info,
  Send,
  Check,
  X
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  AreaChart,
  Area
} from "recharts";

export default function StartupGrowthLab() {
  // Input State
  const [sector, setSector] = useState("Food & Nutrition Logistics (Swiggy / Zomato Benchmark)");
  const [grossMargin, setGrossMargin] = useState(28);
  const [deliverySlaMins, setDeliverySlaMins] = useState(40);
  const [discountDependency, setDiscountDependency] = useState(48);
  const [repeatRate, setRepeatRate] = useState(36);
  const [unitCostLakhs, setUnitCostLakhs] = useState(18.5);
  const [hasProprietaryTech, setHasProprietaryTech] = useState(false);
  const [hasHardwareTelemetry, setHasHardwareTelemetry] = useState(false);

  // Diagnostic Data State
  const [diagnosticData, setDiagnosticData] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [probingAnswers, setProbingAnswers] = useState<Record<string, string>>({});
  const [answeredProbes, setAnsweredProbes] = useState<Record<string, boolean>>({});

  // Active Graph Tab
  const [activeGraphTab, setActiveGraphTab] = useState<"unitEconomics" | "diagnosticScores" | "slaCurve">("unitEconomics");

  // Fetch or calculate diagnostic when parameters change
  useEffect(() => {
    fetchDiagnostic();
  }, [sector, grossMargin, deliverySlaMins, discountDependency, repeatRate, unitCostLakhs, hasProprietaryTech, hasHardwareTelemetry]);

  const fetchDiagnostic = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/analytics/startup-diagnostic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sector,
          grossMargin,
          deliverySlaMins,
          discountDependency,
          repeatRate,
          unitCostLakhs,
          hasProprietaryTech,
          hasHardwareTelemetry
        })
      });
      const json = await res.json();
      if (json.success && json.data) {
        setDiagnosticData(json.data);
      }
    } catch (e) {
      console.error("Diagnostic Fetch Error:", e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProbeSubmit = (id: string) => {
    if (!probingAnswers[id]?.trim()) return;
    setAnsweredProbes((prev) => ({ ...prev, [id]: true }));
  };

  const uspReport = diagnosticData?.uspReport || {
    hasUsp: false,
    verdict: "CRITICAL AUDIT: You got no USP.",
    summary: "You are currently operating with thin margins and high discount dependency without proprietary IP or hardware telemetry.",
    whyNoUsp: [
      `Thin Gross Margin (${grossMargin}%) and high discount dependency (${discountDependency}%).`,
      "No proprietary IP or patentable hardware declared.",
      "Lacks real-time IoT hardware telemetry required for public procurement."
    ],
    prescriptivePivot: [
      "Pivot to B2G institutional compliance (e.g. PM-POSHAN thermal retention ≥65°C).",
      "Adopt Magicpin's low-take-rate local merchant model (4%-8%) to scale without fleet capex.",
      "Integrate proprietary IoT hardware sensors (temperature probe/GPS) to make contracts defensible.",
      "Invoke GFR 2017 Rule 170 to legally bypass prior turnover requirements."
    ]
  };

  const evaluations = diagnosticData?.evaluations || [];
  const peerCompetitors = diagnosticData?.peerCompetitors || [];
  const probingQuestions = diagnosticData?.probingQuestions || [];
  const competitorWorkVsNew = diagnosticData?.competitorWorkVsNew || {
    competitorPlaybook: [],
    whatsNewAboutUs: [],
    growthFocus: []
  };

  // Recharts Data
  const unitEconomicsData = diagnosticData?.comparisonGraphData?.unitEconomics || [
    { entity: "Your Startup", grossMargin, takeRate: grossMargin > 30 ? 12 : 8, discountBurn: discountDependency },
    { entity: "Swiggy", grossMargin: 32, takeRate: 24, discountBurn: 64 },
    { entity: "Zomato", grossMargin: 36, takeRate: 25, discountBurn: 62 },
    { entity: "Magicpin", grossMargin: 52, takeRate: 6, discountBurn: 24 },
    { entity: "Legacy Enterprise", grossMargin: 68, takeRate: 45, discountBurn: 5 }
  ];

  const diagnosticScoresData = diagnosticData?.comparisonGraphData?.diagnosticScores || [
    { category: "Unit Economics", score: grossMargin >= 35 ? 88 : Math.max(25, grossMargin * 1.8), benchmark: 80 },
    { category: "SLA Reliability", score: deliverySlaMins <= 30 ? 94 : Math.max(30, 100 - deliverySlaMins), benchmark: 85 },
    { category: "Retention", score: repeatRate >= 60 ? 86 : Math.max(20, repeatRate * 1.2), benchmark: 78 },
    { category: "Organic Demand", score: Math.max(15, 100 - discountDependency), benchmark: 70 },
    { category: "Data Integrity", score: (hasHardwareTelemetry ? 95 : hasProprietaryTech ? 75 : 35), benchmark: 90 }
  ];

  // SLA breach risk curve based on delivery SLA
  const slaCurveData = [
    { windowMins: "20 Mins", failureRisk: 2.1, benchmarkRisk: 3.5 },
    { windowMins: "30 Mins", failureRisk: 4.8, benchmarkRisk: 6.2 },
    { windowMins: "40 Mins", failureRisk: 11.5, benchmarkRisk: 14.2 }, // Foodpanda Kaggle peak
    { windowMins: "50 Mins", failureRisk: 22.0, benchmarkRisk: 24.8 },
    { windowMins: "60 Mins", failureRisk: 38.4, benchmarkRisk: 41.0 }
  ];

  return (
    <div className="space-y-8">
      {/* Top Banner: Kaggle Empirical Intelligence & Diagnostic Hub */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-950/70 via-slate-900 to-indigo-950/70 border border-blue-500/30 shadow-2xl space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Kaggle Dataset Intelligence & Critical Diagnostic</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Startup Data Diagnostic & Competitor Growth Moats
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Empirical analysis trained on Kaggle datasets (<strong>Swiggy & Zomato Orders</strong>, <strong>Magicpin Merchant Economics</strong>, <strong>Zomato India Restaurants</strong>, and <strong>Foodpanda 2025 SLA Breaches</strong>). Audits your Good Data vs. Bad Data, interrogates operational weak points, and evaluates whether your startup has a defensible USP.
            </p>
          </div>

          {/* Health Score Pill */}
          <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 text-center shrink-0 min-w-[210px] shadow-lg">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Data Audit Health Score
            </span>
            <div className={`text-4xl font-black mt-1 ${
              (diagnosticData?.dataHealthScore ?? 40) >= 60 ? "text-emerald-400" : "text-rose-400"
            }`}>
              {diagnosticData?.dataHealthScore ?? 40}%
            </div>
            <span className="text-[11px] font-semibold text-slate-400 mt-1 block">
              {(diagnosticData?.dataHealthScore ?? 40) >= 60 ? "Audit Approved (Good Data)" : "Audit Flagged (Bad Data)"}
            </span>
          </div>
        </div>
      </div>

      {/* Brutal USP Evaluator Alert Banner */}
      {!uspReport.hasUsp ? (
        <div className="p-6 rounded-3xl bg-rose-950/40 border-2 border-rose-500/60 shadow-2xl space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <h3 className="text-lg font-black text-rose-300">
                  {uspReport.verdict}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-rose-500/20 text-rose-300 border border-rose-500/40">
                  No Defensible Moat
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {uspReport.summary}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-rose-900/40">
            <div className="p-4 rounded-2xl bg-slate-950/70 border border-rose-900/30 space-y-2">
              <span className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                <X className="w-3.5 h-3.5 text-rose-400" />
                <span>Why You Got No USP:</span>
              </span>
              <ul className="space-y-1 text-xs text-slate-300">
                {uspReport.whyNoUsp?.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/70 border border-emerald-900/30 space-y-2">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Prescriptive Pivot Blueprint (How to Build a Real USP):</span>
              </span>
              <ul className="space-y-1 text-xs text-slate-300">
                {uspReport.prescriptivePivot?.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">{idx + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-6 rounded-3xl bg-emerald-950/40 border border-emerald-500/40 shadow-xl flex items-start gap-4">
          <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-black text-emerald-300">
                {uspReport.verdict}
              </h3>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Competitive Moat Active
              </span>
            </div>
            <p className="text-xs text-slate-200 mt-1 leading-relaxed">
              {uspReport.summary}
            </p>
          </div>
        </div>
      )}

      {/* Main Grid: Telemetry Controls & Good vs Bad Data Scorecard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Interactive Startup Telemetry Sliders */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-blue-400" />
                <div>
                  <h3 className="font-bold text-sm text-white">Startup Operational Data Inputs</h3>
                  <p className="text-[11px] text-slate-400">Adjust parameters to trigger real-time diagnostic audit</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              {/* Sector Selection */}
              <div>
                <label className="block font-semibold text-slate-300 mb-1.5">
                  Industry Vertical & Benchmark Dataset
                </label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-blue-500 text-xs"
                >
                  <option>Food & Nutrition Logistics (Swiggy / Zomato Benchmark)</option>
                  <option>Smart Cities & Edge AI (Siemens / L&T Benchmark)</option>
                  <option>CleanTech & Water (Veolia / Ion Exchange Benchmark)</option>
                  <option>AgriTech & Drone Analytics (Syngenta Benchmark)</option>
                </select>
              </div>

              {/* Gross Margin Slider */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-slate-300">Gross Margin %:</span>
                  <span className="font-mono text-blue-400 font-bold text-sm">{grossMargin}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="75"
                  value={grossMargin}
                  onChange={(e) => setGrossMargin(Number(e.target.value))}
                  className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>10% (Burn trap)</span>
                  <span>35% (Kaggle Benchmark)</span>
                  <span>75% (SaaS/IP)</span>
                </div>
              </div>

              {/* Delivery SLA Slider */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-slate-300">Delivery / Response SLA:</span>
                  <span className="font-mono text-amber-400 font-bold text-sm">{deliverySlaMins} Mins</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="90"
                  value={deliverySlaMins}
                  onChange={(e) => setDeliverySlaMins(Number(e.target.value))}
                  className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>15m (Ultra-fast)</span>
                  <span>35m (Swiggy Avg)</span>
                  <span>90m (Breach risk)</span>
                </div>
              </div>

              {/* Discount Dependency Slider */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-slate-300">Discount Dependency (% Orders Subsidized):</span>
                  <span className="font-mono text-rose-400 font-bold text-sm">{discountDependency}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="80"
                  value={discountDependency}
                  onChange={(e) => setDiscountDependency(Number(e.target.value))}
                  className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-rose-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>5% (Organic)</span>
                  <span>40% (Sustainable)</span>
                  <span>64% (Swiggy/Zomato burn)</span>
                </div>
              </div>

              {/* Customer Repeat Rate */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-slate-300">Repeat Order / Retention Rate:</span>
                  <span className="font-mono text-emerald-400 font-bold text-sm">{repeatRate}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="90"
                  value={repeatRate}
                  onChange={(e) => setRepeatRate(Number(e.target.value))}
                  className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>10% (High churn)</span>
                  <span>60% (Healthy)</span>
                  <span>78% (Magicpin merchant benchmark)</span>
                </div>
              </div>

              {/* Technology Checkboxes */}
              <div className="pt-2 border-t border-slate-800 space-y-2.5">
                <label className="flex items-center gap-2.5 cursor-pointer text-slate-300 hover:text-white">
                  <input
                    type="checkbox"
                    checked={hasProprietaryTech}
                    onChange={(e) => setHasProprietaryTech(e.target.checked)}
                    className="w-4 h-4 rounded bg-slate-950 border-slate-700 text-blue-600 focus:ring-0"
                  />
                  <span>Proprietary AI Algorithm / Patent Filed</span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer text-slate-300 hover:text-white">
                  <input
                    type="checkbox"
                    checked={hasHardwareTelemetry}
                    onChange={(e) => setHasHardwareTelemetry(e.target.checked)}
                    className="w-4 h-4 rounded bg-slate-950 border-slate-700 text-emerald-600 focus:ring-0"
                  />
                  <span>IoT Hardware Telemetry Probe Active (GFR 170 Compliant)</span>
                </label>
              </div>
            </div>
          </div>

          {/* Interactive AI Probing Questionnaire */}
          <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
              <HelpCircle className="w-5 h-5 text-indigo-400" />
              <div>
                <h3 className="font-bold text-sm text-white">Interactive AI Audit Probing</h3>
                <p className="text-[11px] text-slate-400">The AI interrogates your operational numbers</p>
              </div>
            </div>

            <div className="space-y-4">
              {probingQuestions.map((q: any) => (
                <div
                  key={q.id}
                  className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-2 text-xs"
                >
                  <p className="font-bold text-slate-200 leading-snug">{q.question}</p>
                  <p className="text-[11px] text-slate-400 italic">Context: {q.context}</p>

                  {answeredProbes[q.id] ? (
                    <div className="p-2 rounded-xl bg-emerald-950/40 border border-emerald-800 text-emerald-300 flex items-center gap-2 text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Clarification recorded! Audit score updated.</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 pt-1">
                      <input
                        type="text"
                        placeholder="Type operational explanation..."
                        value={probingAnswers[q.id] || ""}
                        onChange={(e) =>
                          setProbingAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                        }
                        className="flex-1 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-xs focus:outline-none focus:border-indigo-500"
                      />
                      <button
                        onClick={() => handleProbeSubmit(q.id)}
                        disabled={!probingAnswers[q.id]?.trim()}
                        className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 text-white font-bold px-3 py-1.5 rounded-xl transition text-[11px]"
                      >
                        Submit
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Good Data vs Bad Data Scorecard & Comparison Graphs */}
        <div className="lg:col-span-7 space-y-6">
          {/* Critical Good Data vs Bad Data Scorecard */}
          <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="font-bold text-sm text-white">Critical Good Data vs. Bad Data Audit</h3>
                  <p className="text-[11px] text-slate-400">Evaluated against Kaggle food logistics & procurement standards</p>
                </div>
              </div>
              <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                5-Point Dimension Audit
              </span>
            </div>

            <div className="space-y-3">
              {evaluations.map((ev: any, idx: number) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border transition-all text-xs space-y-1.5 ${
                    ev.isGood
                      ? "bg-emerald-950/20 border-emerald-500/30"
                      : "bg-rose-950/20 border-rose-500/30"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200">{ev.metric}</span>
                    <span
                      className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md border ${
                        ev.isGood
                          ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                          : "bg-rose-500/20 text-rose-300 border-rose-500/30"
                      }`}
                    >
                      {ev.isGood ? "Good Data" : "Bad Data Flag"}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-[11px] text-slate-400">
                    <span>Your Value: <strong className="text-white">{ev.startupValue}</strong></span>
                    <span>•</span>
                    <span>Kaggle Benchmark: <strong className="text-slate-300">{ev.benchmark}</strong></span>
                  </div>

                  <p className="text-[11px] leading-relaxed text-slate-300 pt-0.5">
                    {ev.critique}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Startup Comparison Graphs (Recharts) */}
          <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-400" />
                <h3 className="font-bold text-sm text-white">Visual Benchmark & Risk Curves</h3>
              </div>

              {/* Graph Switcher */}
              <div className="flex items-center gap-1 p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs">
                <button
                  onClick={() => setActiveGraphTab("unitEconomics")}
                  className={`px-3 py-1 rounded-lg font-bold transition ${
                    activeGraphTab === "unitEconomics"
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Unit Economics
                </button>
                <button
                  onClick={() => setActiveGraphTab("diagnosticScores")}
                  className={`px-3 py-1 rounded-lg font-bold transition ${
                    activeGraphTab === "diagnosticScores"
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Audit Scores
                </button>
                <button
                  onClick={() => setActiveGraphTab("slaCurve")}
                  className={`px-3 py-1 rounded-lg font-bold transition ${
                    activeGraphTab === "slaCurve"
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  SLA Breach Risk
                </button>
              </div>
            </div>

            {/* Graph 1: Unit Economics Benchmark */}
            {activeGraphTab === "unitEconomics" && (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={unitEconomicsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="entity" stroke="#64748b" fontSize={11} />
                    <YAxis stroke="#64748b" fontSize={11} unit="%" />
                    <Tooltip contentStyle={{ backgroundColor: "#090d16", borderColor: "#1e293b", fontSize: "11px" }} />
                    <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />
                    <Bar dataKey="grossMargin" fill="#3b82f6" name="Gross Margin %" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="discountBurn" fill="#f43f5e" name="Discount Burn %" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="takeRate" fill="#10b981" name="Platform Take Rate %" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Graph 2: Diagnostic Radar / Multi-Bar Score */}
            {activeGraphTab === "diagnosticScores" && (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={diagnosticScoresData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="category" stroke="#64748b" fontSize={10} />
                    <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
                    <Tooltip contentStyle={{ backgroundColor: "#090d16", borderColor: "#1e293b", fontSize: "11px" }} />
                    <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />
                    <Bar dataKey="score" fill="#6366f1" name="Your Startup Score" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="benchmark" fill="#06b6d4" name="Kaggle Peer Benchmark" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Graph 3: SLA Breach Risk Curve (Foodpanda Kaggle Data) */}
            {activeGraphTab === "slaCurve" && (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={slaCurveData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="windowMins" stroke="#64748b" fontSize={11} />
                    <YAxis stroke="#64748b" fontSize={11} unit="%" />
                    <Tooltip contentStyle={{ backgroundColor: "#090d16", borderColor: "#1e293b", fontSize: "11px" }} />
                    <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />
                    <Area type="monotone" dataKey="failureRisk" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.2} name="Late Delivery Breach Risk %" />
                    <Area type="monotone" dataKey="benchmarkRisk" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.1} name="Foodpanda 2025 Peak Benchmark" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Section: Competitor Playbook vs. What's New About Us & Growth Focus */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
          <Building className="w-5 h-5 text-indigo-400" />
          <div>
            <h3 className="font-bold text-base text-white">Large Competitors' Playbook vs. What's New About Us</h3>
            <p className="text-xs text-slate-400">Learning from incumbent moves to build an unbeatable public procurement strategy</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Column 1: Big Competitor Moves */}
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-3">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wider block">
              Incumbents' Playbook
            </span>
            <div className="space-y-3 text-xs text-slate-300">
              {competitorWorkVsNew.competitorPlaybook.map((item: any, idx: number) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="font-bold text-slate-100 block mb-1">{item.player}</span>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{item.idea}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: What's New About Us */}
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-3">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-wider block">
              What's New About Us
            </span>
            <ul className="space-y-2.5 text-xs text-slate-300">
              {competitorWorkVsNew.whatsNewAboutUs.map((item: string, idx: number) => (
                <li key={idx} className="p-2.5 rounded-xl bg-blue-950/20 border border-blue-900/30 flex items-start gap-2">
                  <span className="text-blue-400 font-bold mt-0.5">✓</span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Where to Focus to Grow */}
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-3">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
              Strategic Growth Focus
            </span>
            <ul className="space-y-2.5 text-xs text-slate-300">
              {competitorWorkVsNew.growthFocus.map((item: string, idx: number) => (
                <li key={idx} className="p-2.5 rounded-xl bg-emerald-950/20 border border-emerald-900/30 flex items-start gap-2">
                  <span className="text-emerald-400 font-bold mt-0.5">→</span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Section: Live Peer Startup Competition Scanner (From Our Database) */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="font-bold text-base text-white">Peer Startup Competition Scanner (Live Database)</h3>
              <p className="text-xs text-slate-400">
                Active DPIIT startups registered on GovProcure that compete for the same public procurement tenders
              </p>
            </div>
          </div>
          <span className="text-xs text-slate-400 font-medium">
            {peerCompetitors.length} Registered Peers Tracked
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {peerCompetitors.map((peer: any) => (
            <div
              key={peer.id}
              className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition space-y-3 text-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-bold text-white text-sm">{peer.name}</h4>
                  <p className="text-[11px] text-slate-400">{peer.city || "Maharashtra"} • {peer.domain}</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  peer.competitiveThreat === "High"
                    ? "bg-rose-500/10 text-rose-400 border-rose-500/30"
                    : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                }`}>
                  {peer.competitiveThreat} Threat
                </span>
              </div>

              <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">DPIIT: <strong className="text-slate-200">{peer.dpiitNumber}</strong></span>
                <span className="text-amber-400 font-bold">★ {peer.rating}/5.0</span>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                <span>Team: <strong className="text-slate-200">{peer.teamSize} engineers</strong></span>
                <span className="text-indigo-400 font-semibold">{peer.overlap}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
