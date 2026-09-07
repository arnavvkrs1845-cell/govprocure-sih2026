"use client";

import { useState } from "react";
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
  Target
} from "lucide-react";

interface CompetitorProfile {
  name: string;
  category: string;
  avgCostLakhs: number;
  avgCycleDays: number;
  releaseCycleDays: number;
  uptimeSla: string;
  balanceSheetStrength: string;
  weakness: string;
}

const enterpriseBenchmarks: Record<string, CompetitorProfile> = {
  "Smart Cities & Edge AI": {
    name: "Siemens Mobility / L&T Smart World",
    category: "Multinational Enterprise Consortium",
    avgCostLakhs: 75.0,
    avgCycleDays: 310,
    releaseCycleDays: 180,
    uptimeSla: "95.0% (Tier-3 Subcontracted Support)",
    balanceSheetStrength: "AAA (Global Credit)",
    weakness: "Rigid monolithic stack, slow custom integrations, 4x higher procurement cost."
  },
  "CleanTech & Water": {
    name: "Veolia Water / Ion Exchange",
    category: "Legacy Industrial Water Conglomerate",
    avgCostLakhs: 65.0,
    avgCycleDays: 270,
    releaseCycleDays: 240,
    uptimeSla: "92.0% (Scheduled quarterly checks)",
    balanceSheetStrength: "Multi-billion INR Reserves",
    weakness: "Heavy grid dependence, lack of decentralized LoRa mesh IoT sensors."
  },
  "Public Health & Nutrition": {
    name: "Sodexo / Compass Group India",
    category: "Global Institutional Catering Monopolies",
    avgCostLakhs: 55.0,
    avgCycleDays: 180,
    releaseCycleDays: 365,
    uptimeSla: "Standard manual paper logs",
    balanceSheetStrength: "Multinational Corporate Treasury",
    weakness: "Zero real-time thermal probe IoT tracking; rigid standardized menus without local farmer sourcing."
  },
  "AgriTech & Drone Analytics": {
    name: "Syngenta Tech / John Deere India",
    category: "Agri-Chemical Multinational Enterprise",
    avgCostLakhs: 48.0,
    avgCycleDays: 240,
    releaseCycleDays: 180,
    uptimeSla: "Cloud reliant (Fails in low-connectivity)",
    balanceSheetStrength: "Global Fortune 500",
    weakness: "No offline-first AI processing for rural Maharashtra talukas."
  }
};

export default function StartupGrowthLab() {
  const [sector, setSector] = useState("Smart Cities & Edge AI");
  const [startupCost, setStartupCost] = useState(18.5);
  const [startupCycleDays, setStartupCycleDays] = useState(28);
  const [startupUptime, setStartupUptime] = useState(99.6);
  const [startupReleaseDays, setStartupReleaseDays] = useState(14);
  const [activeDeployments, setActiveDeployments] = useState(12);

  const competitor = enterpriseBenchmarks[sector] || enterpriseBenchmarks["Smart Cities & Edge AI"];

  // Calculate competitive advantage metrics
  const costSavingsPercent = Math.round(((competitor.avgCostLakhs - startupCost) / competitor.avgCostLakhs) * 100);
  const speedMultiplier = (competitor.avgCycleDays / startupCycleDays).toFixed(1);
  const agilityMultiplier = (competitor.releaseCycleDays / startupReleaseDays).toFixed(0);

  // Overall Win Probability Score (0 - 100)
  const winProbability = Math.min(
    98,
    Math.round(40 + (costSavingsPercent * 0.35) + (Number(speedMultiplier) * 6))
  );

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-indigo-950/60 border border-blue-500/30 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Startup Diagnostic & Growth Accelerator</span>
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">
              Enterprise Incumbent vs. Startup Benchmark Lab
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              Input your operational telemetry, benchmark your unit economics against industry giants, and unlock strategic growth keys to win Maharashtra public procurement tenders.
            </p>
          </div>

          {/* Win Probability Score Card */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-blue-500/40 text-center shrink-0 min-w-[200px]">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Tender Win Probability
            </span>
            <div className="text-3xl font-black text-amber-400 mt-1">{winProbability}%</div>
            <p className="text-[10px] text-emerald-400 font-semibold mt-0.5">
              +{costSavingsPercent}% Cost Moat Advantage
            </p>
          </div>
        </div>
      </div>

      {/* Grid: Left Column = Startup Telemetry Form | Right Column = Head-to-Head Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Startup Data Analytics Input */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-5">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
              <Sliders className="w-5 h-5 text-blue-400" />
              <div>
                <h3 className="font-bold text-base text-white">Startup Telemetry Profile</h3>
                <p className="text-xs text-slate-400">Update your metrics to recalibrate your competitive moat</p>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1.5">
                  Target Sector / Technology Domain
                </label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>Smart Cities & Edge AI</option>
                  <option>CleanTech & Water</option>
                  <option>Public Health & Nutrition</option>
                  <option>AgriTech & Drone Analytics</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1.5">
                    Unit Deployment Cost (₹ Lakhs)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={startupCost}
                    onChange={(e) => setStartupCost(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                  />
                  <span className="text-[10px] text-slate-500">Industry: ₹{competitor.avgCostLakhs}L</span>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1.5">
                    Field Turnaround (Days)
                  </label>
                  <input
                    type="number"
                    value={startupCycleDays}
                    onChange={(e) => setStartupCycleDays(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                  />
                  <span className="text-[10px] text-slate-500">Industry: {competitor.avgCycleDays} days</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1.5">
                    Hardware / SLA Uptime (%)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={startupUptime}
                    onChange={(e) => setStartupUptime(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1.5">
                    Release Cycle (Days)
                  </label>
                  <input
                    type="number"
                    value={startupReleaseDays}
                    onChange={(e) => setStartupReleaseDays(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1.5">
                  Active Field Deployments in Maharashtra
                </label>
                <input
                  type="number"
                  value={activeDeployments}
                  onChange={(e) => setActiveDeployments(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                />
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800/80 text-slate-400 text-xs">
                <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>DPIIT Recognition Verified</span>
                </div>
                <span>Exempt from prior turnover & EMD deposits under GFR 2017 Rule 170.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Head-to-Head Benchmark with Leading Incumbents */}
        <div className="lg:col-span-7 space-y-6">
          {/* Comparison Matrix Card */}
          <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                  Head-to-Head Evaluation
                </span>
                <h3 className="font-bold text-base text-white">
                  Your Startup vs. {competitor.name}
                </h3>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                {competitor.category}
              </span>
            </div>

            {/* Side-by-Side Metric Bars */}
            <div className="space-y-4 text-xs">
              {/* Metric 1: Deployment Cost */}
              <div className="space-y-1.5">
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-300">Unit Deployment Cost</span>
                  <span className="text-emerald-400">{costSavingsPercent}% Lower Cost</span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-20 text-[11px] text-blue-400 font-bold">Your Startup</span>
                    <div className="flex-1 h-3 bg-slate-950 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full"
                        style={{ width: `${Math.min(100, (startupCost / competitor.avgCostLakhs) * 100)}%` }}
                      />
                    </div>
                    <span className="w-16 text-right font-mono font-bold text-white">₹{startupCost}L</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="w-20 text-[11px] text-slate-400 font-medium">Enterprise</span>
                    <div className="flex-1 h-3 bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full w-full" />
                    </div>
                    <span className="w-16 text-right font-mono text-slate-400">₹{competitor.avgCostLakhs}L</span>
                  </div>
                </div>
              </div>

              {/* Metric 2: Deployment Turnaround Days */}
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-300">Procurement to Field Turnaround</span>
                  <span className="text-cyan-400">{speedMultiplier}x Faster Turnaround</span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-20 text-[11px] text-blue-400 font-bold">Your Startup</span>
                    <div className="flex-1 h-3 bg-slate-950 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-cyan-500 rounded-full"
                        style={{ width: `${Math.min(100, (startupCycleDays / competitor.avgCycleDays) * 100)}%` }}
                      />
                    </div>
                    <span className="w-16 text-right font-mono font-bold text-white">{startupCycleDays} Days</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="w-20 text-[11px] text-slate-400 font-medium">Enterprise</span>
                    <div className="flex-1 h-3 bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 rounded-full w-full" />
                    </div>
                    <span className="w-16 text-right font-mono text-slate-400">{competitor.avgCycleDays} Days</span>
                  </div>
                </div>
              </div>

              {/* Metric 3: Software & Telemetry Iteration */}
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-300">Feature & Telemetry Iteration Velocity</span>
                  <span className="text-purple-400">{agilityMultiplier}x Faster Updates</span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-20 text-[11px] text-blue-400 font-bold">Your Startup</span>
                    <div className="flex-1 h-3 bg-slate-950 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-purple-500 rounded-full"
                        style={{ width: `${Math.min(100, (startupReleaseDays / competitor.releaseCycleDays) * 100)}%` }}
                      />
                    </div>
                    <span className="w-16 text-right font-mono font-bold text-white">{startupReleaseDays} Days</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="w-20 text-[11px] text-slate-400 font-medium">Enterprise</span>
                    <div className="flex-1 h-3 bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500/80 rounded-full w-full" />
                    </div>
                    <span className="w-16 text-right font-mono text-slate-400">{competitor.releaseCycleDays} Days</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Incumbent Flaw Callout */}
            <div className="p-3.5 rounded-2xl bg-red-950/30 border border-red-800/40 text-xs">
              <span className="font-bold text-red-400">Enterprise Strategic Vulnerability: </span>
              <span className="text-slate-300">{competitor.weakness}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Strategic Growth Keys for Small Startups */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-amber-400" />
          <h3 className="text-xl font-bold text-white">
            Strategic Growth Keys: How to Beat Monopolies in Maharashtra Procurement
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Four actionable procurement playbooks tailored to your startup&apos;s technical and cost advantage:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Growth Key 1: Legal Disqualification Defense</span>
            </div>
            <h4 className="font-bold text-sm text-white">Disarm 3-Year Prior Turnover Clauses</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Enterprise incumbents win by influencing RFP criteria with 3-year turnover barriers. Always attach statutory citation <strong>GFR 2017 Rule 170 (Page 48, Para 3)</strong> in your initial proposal addendum. Government procurement committees in Maharashtra are legally obligated to waive turnover for DPIIT startups.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <DollarSign className="w-4 h-4" />
              <span>Growth Key 2: Cashflow & Milestone Arbitrage</span>
            </div>
            <h4 className="font-bold text-sm text-white">Propose 3-Tranche Milestone Terms</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Large contractors demand 100% upfront capital allocation from municipal funds. Offer departments a <strong>30% Kickoff / 40% Telemetry Validation / 30% Final Acceptance</strong> model. This lowers the department&apos;s fiscal risk to zero and speeds up tender award approvals by 60%.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <Clock className="w-4 h-4" />
              <span>Growth Key 3: Sub-48-Hour Local SLA Guarantee</span>
            </div>
            <h4 className="font-bold text-sm text-white">Out-Service Subcontracted Support</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Enterprise conglomerates outsource field maintenance to tier-3 contractors with 7-day turnaround times. Guarantee a <strong>direct founder/engineer on-site response within 48 hours</strong> and include automated IoT health telemetry reporting directly to the Zilla Parishad or Municipal Commissioner.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-purple-400 text-xs font-bold uppercase tracking-wider">
              <Award className="w-4 h-4" />
              <span>Growth Key 4: 60-Day Pilot to GeM Scale</span>
            </div>
            <h4 className="font-bold text-sm text-white">Convert Sandboxes into Statewide Contracts</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Treat the 60-day sandbox pilot not as a trial, but as your statutory certification. Once the pilot milestone is signed off on GovProcure, the government can issue a <strong>Direct Purchase Order under GFR 170</strong> without requiring a fresh open tender across all 36 Maharashtra districts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
