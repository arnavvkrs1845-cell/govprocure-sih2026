"use client";

import { useState } from "react";
import StartupDashboardPage from "@/app/dashboard/startup/page";
import DepartmentDashboardPage from "@/app/dashboard/department/page";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Process from "@/components/sections/Process";
import Stats from "@/components/sections/Stats";
import Challenges from "@/components/sections/Challenges";
import Cta from "@/components/sections/Cta";
import { Rocket, Landmark, Globe } from "lucide-react";

export default function UnifiedMasterPage() {
  const [activePortal, setActivePortal] = useState<"startup" | "department" | "overview">("startup");

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Unified Master Navigation Bar */}
      <div className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-xl border-b border-slate-800 shadow-xl px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 via-indigo-600 to-amber-500 flex items-center justify-center text-white font-black text-sm shadow-md shadow-blue-500/20">
              GP
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-white">GovProcure Master Workspace</span>
                <span className="bg-blue-500/10 text-blue-400 border border-blue-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Unified Localhost:3000
                </span>
              </div>
              <p className="text-[11px] text-slate-400">All Portals, Startup AI & Custom Tender Studio Combined</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-slate-950/80 rounded-xl border border-slate-800">
            <button
              onClick={() => setActivePortal("startup")}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activePortal === "startup"
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
              }`}
            >
              <Rocket className="w-3.5 h-3.5 text-cyan-400" />
              <span>Startup Portal & AI</span>
              <span className="text-[9px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.2 rounded-full font-bold">
                Gemini
              </span>
            </button>

            <button
              onClick={() => setActivePortal("department")}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activePortal === "department"
                  ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
              }`}
            >
              <Landmark className="w-3.5 h-3.5 text-amber-300" />
              <span>Government Portal</span>
              <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1.5 py-0.2 rounded-full font-bold">
                Tender Studio
              </span>
            </button>

            <button
              onClick={() => setActivePortal("overview")}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activePortal === "overview"
                  ? "bg-slate-800 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-slate-300" />
              <span>Public Overview</span>
            </button>
          </div>
        </div>
      </div>

      {/* Render Selected View on the exact same localhost URL */}
      {activePortal === "startup" && <StartupDashboardPage />}
      {activePortal === "department" && <DepartmentDashboardPage />}
      {activePortal === "overview" && (
        <div className="bg-bright-snow text-slate-900">
          <Navbar />
          <main>
            <Hero />
            <Process />
            <Stats />
            <Challenges />
            <Cta />
          </main>
          <Footer />
        </div>
      )}
    </div>
  );
}
