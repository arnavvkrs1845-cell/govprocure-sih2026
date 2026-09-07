"use client";

import { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { TrendingUp, Clock, DollarSign, ShieldCheck, BarChart3, ArrowUpRight } from "lucide-react";

interface ComparisonDataPoint {
  period: string;
  startupsGrowth: number;
  enterpriseGrowth: number;
  startupCost: number;
  enterpriseCost: number;
  cycleDaysStartups: number;
  cycleDaysEnterprise: number;
}

const defaultTimeline: ComparisonDataPoint[] = [
  { period: "Q1", startupsGrowth: 28, enterpriseGrowth: 8, startupCost: 16.5, enterpriseCost: 65.0, cycleDaysStartups: 24, cycleDaysEnterprise: 310 },
  { period: "Q2", startupsGrowth: 64, enterpriseGrowth: 14, startupCost: 22.0, enterpriseCost: 110.0, cycleDaysStartups: 28, cycleDaysEnterprise: 295 },
  { period: "Q3", startupsGrowth: 118, enterpriseGrowth: 21, startupCost: 31.5, enterpriseCost: 175.0, cycleDaysStartups: 32, cycleDaysEnterprise: 320 },
  { period: "Q4", startupsGrowth: 195, enterpriseGrowth: 29, startupCost: 44.0, enterpriseCost: 240.0, cycleDaysStartups: 35, cycleDaysEnterprise: 340 },
];

export default function GrowthComparisonChart({
  timelineData = defaultTimeline,
}: {
  timelineData?: ComparisonDataPoint[];
}) {
  const [activeMetric, setActiveMetric] = useState<"growth" | "cost" | "speed">("growth");

  const getMetricConfig = () => {
    switch (activeMetric) {
      case "growth":
        return {
          title: "Public Tech Adoption & Growth Velocity",
          unit: "%",
          startupKey: "startupsGrowth",
          enterpriseKey: "enterpriseGrowth",
          startupLabel: "DPIIT Startups (Agile Sandbox)",
          enterpriseLabel: "Enterprise Incumbents (Legacy PSU/RFP)",
          startupColor: "#3b82f6", // blue-500
          enterpriseColor: "#f59e0b", // amber-500
        };
      case "cost":
        return {
          title: "Total Fiscal Expenditure per District Deployment",
          unit: "₹ Lakhs",
          startupKey: "startupCost",
          enterpriseKey: "enterpriseCost",
          startupLabel: "DPIIT Startup Solution (₹ Lakhs)",
          enterpriseLabel: "Enterprise Legacy Bid (₹ Lakhs)",
          startupColor: "#10b981", // emerald-500
          enterpriseColor: "#ef4444", // red-500
        };
      case "speed":
        return {
          title: "Procurement & Field Deployment Velocity",
          unit: "Days",
          startupKey: "cycleDaysStartups",
          enterpriseKey: "cycleDaysEnterprise",
          startupLabel: "Startup Sandbox Route (Days)",
          enterpriseLabel: "Legacy Tender RFP Route (Days)",
          startupColor: "#06b6d4", // cyan-500
          enterpriseColor: "#8b5cf6", // violet-500
        };
    }
  };

  const config = getMetricConfig();

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <BarChart3 className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
              Comparative Impact Analytics
            </span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            Startups vs. Enterprise Incumbents
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Empirical benchmarking under Maharashtra GFR 2017 Rule 170 Procurement Exemptions
          </p>
        </div>

        {/* Metric Selector Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setActiveMetric("growth")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeMetric === "growth"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Growth Rate</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveMetric("cost")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeMetric === "cost"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <DollarSign className="w-3.5 h-3.5" />
            <span>Cost Savings</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveMetric("speed")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeMetric === "speed"
                ? "bg-cyan-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Cycle Days</span>
          </button>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="pt-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-semibold text-slate-300">
            {config.title} ({config.unit})
          </span>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: config.startupColor }}
              />
              {config.startupLabel}
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: config.enterpriseColor }}
              />
              {config.enterpriseLabel}
            </span>
          </div>
        </div>

        <div className="h-64 sm:h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timelineData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
              <defs>
                <linearGradient id="startupGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={config.startupColor} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={config.startupColor} stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="enterpriseGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={config.enterpriseColor} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={config.enterpriseColor} stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis
                dataKey="period"
                stroke="#64748b"
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                axisLine={{ stroke: "#334155" }}
              />
              <YAxis
                stroke="#64748b"
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                axisLine={{ stroke: "#334155" }}
                unit={` ${config.unit}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#334155",
                  borderRadius: "0.75rem",
                  color: "#f8fafc",
                  fontSize: "12px",
                }}
              />
              <Area
                type="monotone"
                dataKey={config.startupKey}
                name={config.startupLabel}
                stroke={config.startupColor}
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#startupGradient)"
              />
              <Area
                type="monotone"
                dataKey={config.enterpriseKey}
                name={config.enterpriseLabel}
                stroke={config.enterpriseColor}
                strokeWidth={2}
                strokeDasharray="4 4"
                fillOpacity={1}
                fill="url(#enterpriseGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* KPI Benchmark Stat Cards */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 pt-6 border-t border-slate-800">
        <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Adoption Speed</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <p className="text-xl font-black text-white">4.2x Faster</p>
          <p className="text-[11px] text-slate-500 mt-0.5">vs. 12-month PSU cycles</p>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Ex-chequer Savings</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <p className="text-xl font-black text-white">68% Lower</p>
          <p className="text-[11px] text-slate-500 mt-0.5">per innovation pilot</p>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Cycle Time</span>
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <p className="text-xl font-black text-white">28 Days</p>
          <p className="text-[11px] text-slate-500 mt-0.5">down from 320 days</p>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Statutory Exemption</span>
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <p className="text-xl font-black text-white">GFR 170</p>
          <p className="text-[11px] text-slate-500 mt-0.5">EMD & turnover waived</p>
        </div>
      </div>
    </div>
  );
}
