"use client";

import { useState } from "react";
import Link from "next/link";
import StartupDashboardPage from "@/app/dashboard/startup/page";
import DepartmentDashboardPage from "@/app/dashboard/department/page";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Rocket,
  Search,
  Globe,
  ChevronRight,
  Sparkles,
  Building2,
  Layers,
  Home,
} from "lucide-react";

export default function PresentationCombinedPage() {
  const [activeTab, setActiveTab] = useState<"home" | "startup" | "department">("home");

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Presentation Fast-Switcher Toolbar (Single Combined URL) */}
      <div className="sticky top-0 z-[100] bg-slate-950/95 backdrop-blur-xl border-b border-slate-800 text-white shadow-2xl px-4 py-2.5 transition-all">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Logo & Hackathon Badge */}
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/30">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm tracking-tight text-white">
                  startup<span className="text-blue-400">.</span>sarthi
                </span>
                <span className="bg-blue-500/20 text-blue-300 border border-blue-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  SIH 2026 · PS-136
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Unified Presentation Link: Home + Startup AI + Govt Studio
              </p>
            </div>
          </div>

          {/* 1-Click Presentation Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-900 rounded-xl border border-slate-800 shadow-inner">
            <button
              onClick={() => setActiveTab("home")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === "home"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              }`}
            >
              <Home className="h-3.5 w-3.5 text-blue-300" />
              <span>1. Home Page</span>
            </button>

            <button
              onClick={() => setActiveTab("startup")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === "startup"
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/30"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              <span>2. Startup Portal & AI</span>
              <span className="text-[9px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.2 rounded-full font-bold">
                Live
              </span>
            </button>

            <button
              onClick={() => setActiveTab("department")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === "department"
                  ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/30"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              }`}
            >
              <Building2 className="h-3.5 w-3.5 text-amber-300" />
              <span>3. Government Portal</span>
              <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1.5 py-0.2 rounded-full font-bold">
                Tenders
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* VIEW 1: HOME PAGE */}
      {activeTab === "home" && (
        <div className="flex-1 flex flex-col">
          {/* Main Navigation Header */}
          <header className="sticky top-[53px] z-40 w-full border-b bg-white/90 backdrop-blur-md shadow-sm">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <span className="text-xl font-extrabold tracking-tight text-slate-900">
                  startup<span className="text-blue-600">.</span>sarthi
                </span>
              </div>
              <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-600 items-center">
                <a href="#process" className="hover:text-blue-600 transition-colors">
                  How it Works
                </a>
                <Link href="/marketplace" className="hover:text-blue-600 transition-colors">
                  Marketplace
                </Link>
                <button
                  onClick={() => setActiveTab("startup")}
                  className="hover:text-blue-600 transition-colors flex items-center gap-1.5 font-semibold text-blue-600"
                >
                  <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                  Startup Portal & AI
                </button>
                <button
                  onClick={() => setActiveTab("department")}
                  className="hover:text-blue-600 transition-colors flex items-center gap-1.5 font-semibold text-slate-700"
                >
                  <Building2 className="h-3.5 w-3.5 text-slate-500" />
                  Government Portal
                </button>
              </nav>
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="text-sm font-medium text-slate-600 hover:text-blue-600 px-3 py-2"
                >
                  Log in
                </Link>
                <button
                  onClick={() => setActiveTab("startup")}
                  className="text-sm font-semibold px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all shadow-sm shadow-blue-600/20"
                >
                  Get Started
                </button>
              </div>
            </div>
          </header>

          <main className="flex-1">
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-20 pb-28">
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>
              <div className="absolute top-0 -translate-y-12 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-400/20 blur-[120px] rounded-full pointer-events-none"></div>

              <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center space-y-8">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs sm:text-sm font-semibold mb-2 shadow-sm">
                    <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
                    Official SIH 2026 Solution for PS-136
                  </div>

                  <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.08]">
                    startup<span className="text-blue-600">.</span>sarthi
                    <span className="block mt-2 text-3xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800">
                      Innovation Meets Governance.
                    </span>
                  </h1>

                  <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                    A unified digital platform bridging the gap between Government Departments and
                    DPIIT-recognized startups. Discover, pilot, and scale innovative solutions with
                    full GFR compliance.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                    <button
                      onClick={() => setActiveTab("startup")}
                      className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 group cursor-pointer"
                    >
                      <Sparkles className="h-4 w-4 text-blue-200" />
                      Enter Startup Portal & AI
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <Link
                      href="/marketplace"
                      className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-900/20"
                    >
                      Explore Challenges <ChevronRight className="h-4 w-4" />
                    </Link>
                    <button
                      onClick={() => setActiveTab("department")}
                      className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-full font-semibold hover:bg-slate-50 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                    >
                      <Building2 className="h-4 w-4 text-slate-500" />
                      Government Portal
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* The 4-Step Process Section */}
            <section id="process" className="py-24 bg-white border-y border-slate-100">
              <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">
                    The Complete Procurement Cycle
                  </h2>
                  <p className="text-slate-500 max-w-2xl mx-auto">
                    End-to-end management from discovery to statewide scaling.
                  </p>
                </div>

                <div className="grid md:grid-cols-4 gap-8">
                  {[
                    {
                      title: "Identify",
                      desc: "AI-powered semantic matching connects govt challenges with startup solutions.",
                      icon: Search,
                      color: "text-blue-500",
                      bg: "bg-blue-50",
                    },
                    {
                      title: "Pilot",
                      desc: "Run controlled sandboxed evaluations with KPI tracking and auto-generated reports.",
                      icon: Zap,
                      color: "text-amber-500",
                      bg: "bg-amber-50",
                    },
                    {
                      title: "Procure",
                      desc: "GFR compliant workflow engine with built-in DPIIT exemptions (EMD waiver).",
                      icon: ShieldCheck,
                      color: "text-green-500",
                      bg: "bg-green-50",
                    },
                    {
                      title: "Scale",
                      desc: "One-click replication allows successful pilots to be adopted by other districts.",
                      icon: Globe,
                      color: "text-purple-500",
                      bg: "bg-purple-50",
                    },
                  ].map((step, i) => (
                    <div
                      key={i}
                      className="relative p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-md transition-all group"
                    >
                      <div
                        className={`w-12 h-12 rounded-2xl ${step.bg} ${step.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                      >
                        <step.icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">
                        {i + 1}. {step.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Live Challenges Preview */}
            <section className="py-24 bg-slate-50">
              <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-12">
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-2">
                      Live Government Challenges
                    </h2>
                    <p className="text-slate-500">
                      Apply to solve high-impact problems across Maharashtra.
                    </p>
                  </div>
                  <Link
                    href="/marketplace"
                    className="hidden sm:flex items-center gap-1 text-blue-600 font-medium hover:text-blue-700"
                  >
                    View all <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    {
                      title: "AI-Powered Traffic Optimization",
                      dept: "Transport Dept, Pune",
                      budget: "₹15L - 25L",
                      deadline: "12 Days left",
                      tags: ["AI/ML", "IoT"],
                    },
                    {
                      title: "Blockchain Land Registry",
                      dept: "Revenue Dept, Mumbai",
                      budget: "₹30L - 50L",
                      deadline: "5 Days left",
                      tags: ["Web3", "Security"],
                    },
                    {
                      title: "Drone-based Crop Surveillance",
                      dept: "Agriculture Dept, Nagpur",
                      budget: "₹10L - 15L",
                      deadline: "18 Days left",
                      tags: ["Drones", "AgriTech"],
                    },
                  ].map((challenge, i) => (
                    <div
                      key={i}
                      className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                    >
                      <div className="flex gap-2 mb-4">
                        {challenge.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-semibold px-2 py-1 bg-slate-100 text-slate-600 rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {challenge.title}
                      </h3>
                      <p className="text-sm text-slate-500 mb-6 flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-blue-500" /> {challenge.dept}
                      </p>

                      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                        <div>
                          <p className="text-xs text-slate-400">Budget</p>
                          <p className="font-semibold text-slate-900">{challenge.budget}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-slate-400">Deadline</p>
                          <p className="font-semibold text-amber-600">{challenge.deadline}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 text-center sm:hidden">
                  <Link
                    href="/marketplace"
                    className="inline-flex items-center gap-1 text-blue-600 font-medium hover:text-blue-700"
                  >
                    View all challenges <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </section>
          </main>

          {/* Footer */}
          <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <span className="text-lg font-bold text-white">
                  startup<span className="text-blue-400">.</span>sarthi
                </span>
              </div>
              <p className="text-sm text-slate-500">
                Built for SIH 2026. Made with dedication for PS-136.
              </p>
            </div>
          </footer>
        </div>
      )}

      {/* VIEW 2: STARTUP PORTAL & AI */}
      {activeTab === "startup" && (
        <div className="flex-1">
          <StartupDashboardPage />
        </div>
      )}

      {/* VIEW 3: GOVERNMENT PORTAL */}
      {activeTab === "department" && (
        <div className="flex-1">
          <DepartmentDashboardPage />
        </div>
      )}
    </div>
  );
}
