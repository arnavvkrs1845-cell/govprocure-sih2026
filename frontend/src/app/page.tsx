"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import StartupDashboardPage from "@/app/dashboard/startup/page";
import DepartmentDashboardPage from "@/app/dashboard/department/page";
import MarketplacePage from "@/app/marketplace/page";
import {
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Zap,
  Rocket,
  Search,
  Globe,
  Sparkles,
  Building2,
  Home,
  Activity,
  FileText,
  TrendingUp,
  Users,
  Bot,
  Sliders,
  PlusCircle,
  Maximize2,
  Minimize2,
  CheckCircle2,
  Award,
  Layers,
} from "lucide-react";

interface SlideDef {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  badge: string;
  category: "Overview" | "Market" | "Startup" | "Government";
  icon: any;
  summary: string;
  highlights: string[];
}

const SLIDES: SlideDef[] = [
  {
    id: "mission",
    number: 1,
    title: "SIH PS-136 Mission & 4-Step Procurement Lifecycle",
    shortTitle: "1. Mission & Overview",
    badge: "Problem & Architecture",
    category: "Overview",
    icon: Home,
    summary:
      "Bridging Maharashtra Government Departments and DPIIT-recognized startups with GFR 2017 Rule 170 compliance, removing turnover and prior experience entry barriers.",
    highlights: ["SIH 2026 PS-136", "GFR 2017 Rule 170", "4-Stage Lifecycle Engine"],
  },
  {
    id: "marketplace",
    number: 2,
    title: "Public Innovation Marketplace & Sector Dynamics",
    shortTitle: "2. Sector Marketplace",
    badge: "Demand Discovery",
    category: "Market",
    icon: Activity,
    summary:
      "Real-time market sector statistics, growth indices, and live state department challenge directory for smart cities, agri-tech, and healthcare.",
    highlights: ["Sector Trends & Volume", "Live State Challenges", "Semantic Matching"],
  },
  {
    id: "bid-optimizer",
    number: 3,
    title: "Startup AI Bid Optimizer & Statutory GFR Addendum",
    shortTitle: "3. AI Bid Optimizer",
    badge: "Startup Copilot",
    category: "Startup",
    icon: FileText,
    summary:
      "Calibrates quotes against departmental budget ceilings and automatically embeds GFR Rule 170 exemption citations and sandbox milestones into proposals.",
    highlights: ["Optimal Price Bracket", "Rule 170 EMD Waiver", "Automated Compliance"],
  },
  {
    id: "ai-advisor",
    number: 4,
    title: "Startup Strategic AI Advisor & 5-Year Moat Simulation",
    shortTitle: "4. Strategic AI Advisor",
    badge: "Startup Copilot",
    category: "Startup",
    icon: Bot,
    summary:
      "Autonomous strategic advisor delivering institutional customer voice insights, competitive moats, financial bleed alerts, and 5-year growth forecasting.",
    highlights: ["Gemini Reasoning", "5-Year Runway", "Institutional Moats"],
  },
  {
    id: "growth-lab",
    number: 5,
    title: "Unit Economics Growth Lab & Telemetry Sliders",
    shortTitle: "5. Growth Lab Sliders",
    badge: "Financial Engine",
    category: "Startup",
    icon: Sliders,
    summary:
      "Interactive telemetry sliders (gross margin, delivery SLA, discount sensitivity) backed by Kaggle dataset benchmarking to compare startups against legacy vendors.",
    highlights: ["Interactive Telemetry", "Kaggle Benchmark Model", "Health Index"],
  },
  {
    id: "consortium",
    number: 6,
    title: "Joint Bidding Consortium Hub & Similarity Matrix",
    shortTitle: "6. Joint Bidding Hub",
    badge: "Startup Synergy",
    category: "Startup",
    icon: Users,
    summary:
      "5-metric startup similarity engine and complementary skills exchange enabling early-stage startups to form joint consortiums for high-budget government tenders.",
    highlights: ["5-Metric Similarity", "Complementary Exchange", "Workshare Split Slider"],
  },
  {
    id: "tender-studio",
    number: 7,
    title: "Government AI Tender Studio & Weighted Criteria",
    shortTitle: "7. Govt AI Studio",
    badge: "Govt Studio",
    category: "Government",
    icon: PlusCircle,
    summary:
      "Transforms plain-English requirements into GFR-compliant RFP tenders with dynamic, custom-weighted evaluation criteria, SLA targets, and sandbox mandates.",
    highlights: ["Prompt-to-Tender", "Weighted Custom Criteria", "Sandbox Milestones"],
  },
  {
    id: "governance",
    number: 8,
    title: "Department Evaluation, Screening & GFR Audit",
    shortTitle: "8. Dept Evaluation",
    badge: "Govt Governance",
    category: "Government",
    icon: ShieldCheck,
    summary:
      "AI-driven candidate screening, automated scorecards against custom criteria, DPIIT registry verification, and transparent regulatory compliance audit logs.",
    highlights: ["Automated Screening", "DPIIT Verification", "GFR 2017 Audit Trail"],
  },
];

export default function PresentationCombinedPage() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isFocusMode, setIsFocusMode] = useState(false);

  const currentSlide = SLIDES[currentSlideIndex];
  const progressPercent = Math.round(((currentSlideIndex + 1) / SLIDES.length) * 100);

  // Keyboard navigation: Left Arrow (prev), Right Arrow (next)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input or textarea
      const target = e.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable) {
        return;
      }

      if (e.key === "ArrowRight") {
        setCurrentSlideIndex((prev) => Math.min(prev + 1, SLIDES.length - 1));
      } else if (e.key === "ArrowLeft") {
        setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const goToPrevSlide = () => {
    setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToNextSlide = () => {
    setCurrentSlideIndex((prev) => Math.min(prev + 1, SLIDES.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* 1. Presentation Deck Header Bar (Sticky Top) */}
      <header className="sticky top-0 z-[100] bg-slate-950/95 backdrop-blur-xl border-b border-slate-800 text-white shadow-2xl transition-all">
        {/* Progress Bar */}
        <div className="w-full bg-slate-800/80 h-1">
          <div
            className="h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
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
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <span className="font-semibold text-slate-300">
                  Slide {currentSlide.number} of {SLIDES.length}
                </span>
                <span>•</span>
                <span className="text-slate-400 truncate max-w-[200px] sm:max-w-none">
                  {currentSlide.shortTitle}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Slide Navigation & Mode Toggle */}
          <div className="flex items-center gap-2">
            {/* Keyboard shortcut hint */}
            <span className="hidden lg:inline-flex items-center gap-1 text-[11px] text-slate-500 bg-slate-900 border border-slate-800 px-2 py-1 rounded-md">
              <kbd className="font-mono text-slate-400">←</kbd>
              <kbd className="font-mono text-slate-400">→</kbd> to navigate
            </span>

            {/* Prev / Next controls */}
            <button
              onClick={goToPrevSlide}
              disabled={currentSlideIndex === 0}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              title="Previous Slide (Left Arrow)"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Prev</span>
            </button>

            <button
              onClick={goToNextSlide}
              disabled={currentSlideIndex === SLIDES.length - 1}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed shadow-sm shadow-blue-600/30 transition-all"
              title="Next Slide (Right Arrow)"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>

            {/* Presentation Focus Mode Toggle */}
            <button
              onClick={() => setIsFocusMode(!isFocusMode)}
              className="p-1.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
              title={isFocusMode ? "Exit Focus Mode" : "Focus / Presentation View"}
            >
              {isFocusMode ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* 2. Slide Deck Navigation Thumbnails / Pills (decluttered & responsive) */}
        {!isFocusMode && (
          <div className="border-t border-slate-800/80 bg-slate-900/60 px-3 sm:px-6 py-1.5 overflow-x-auto">
            <div className="max-w-7xl mx-auto flex items-center gap-1.5 min-w-max">
              {SLIDES.map((slide, idx) => {
                const IconComponent = slide.icon;
                const isActive = currentSlideIndex === idx;

                return (
                  <button
                    key={slide.id}
                    onClick={() => {
                      setCurrentSlideIndex(idx);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                      isActive
                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/30 font-bold"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-mono ${
                        isActive ? "bg-white text-blue-700 font-bold" : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {slide.number}
                    </span>
                    <IconComponent className="h-3.5 w-3.5" />
                    <span>{slide.shortTitle.split(". ")[1]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* 3. Executive Slide Context Banner (Reduces Content Overload) */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800/80 py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                {currentSlide.badge}
              </span>
              <span className="text-xs font-semibold text-slate-400">
                Slide {currentSlide.number} of {SLIDES.length}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <currentSlide.icon className="h-6 w-6 text-blue-400" />
              {currentSlide.title}
            </h1>
            <p className="text-sm text-slate-400 max-w-3xl leading-relaxed">
              {currentSlide.summary}
            </p>
          </div>

          {/* Highlights Pills */}
          <div className="flex md:flex-col lg:flex-row flex-wrap gap-1.5 self-start md:self-auto shrink-0">
            {currentSlide.highlights.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700/60 text-slate-300 flex items-center gap-1.5"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Slide Content Area (Each focused and uncluttered) */}
      <main className="flex-1">
        {/* SLIDE 1: SIH-136 Mission & 4-Step Lifecycle */}
        {currentSlide.id === "mission" && (
          <div className="bg-slate-900 text-slate-100 py-12 px-4 sm:px-6 space-y-16">
            <div className="max-w-5xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs sm:text-sm font-semibold">
                <span className="flex h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
                SIH 2026 Problem Statement #136 · Govt. of Maharashtra
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
                Empowering DPIIT Startups in <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-300">
                  Public Procurement & Sandboxes
                </span>
              </h2>

              <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
                GovProcure (Startup.sarthi) operationalizes GFR 2017 Rule 170. Early-stage startups no
                longer get disqualified for lack of 3-year turnover or legacy experience.
              </p>

              {/* Quick Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left">
                  <p className="text-xs text-slate-400 font-semibold uppercase">Mandate</p>
                  <p className="text-2xl font-black text-blue-400 mt-1">Rule 170</p>
                  <p className="text-xs text-slate-400 mt-0.5">EMD & turnover waiver</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left">
                  <p className="text-xs text-slate-400 font-semibold uppercase">Sandbox Window</p>
                  <p className="text-2xl font-black text-amber-400 mt-1">60 Days</p>
                  <p className="text-xs text-slate-400 mt-0.5">Low-risk field validation</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left">
                  <p className="text-xs text-slate-400 font-semibold uppercase">Evaluation</p>
                  <p className="text-2xl font-black text-emerald-400 mt-1">100% Transparent</p>
                  <p className="text-xs text-slate-400 mt-0.5">Weighted criteria metrics</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left">
                  <p className="text-xs text-slate-400 font-semibold uppercase">Consortium</p>
                  <p className="text-2xl font-black text-cyan-400 mt-1">Joint Bidding</p>
                  <p className="text-xs text-slate-400 mt-0.5">Team up to meet high scales</p>
                </div>
              </div>
            </div>

            {/* The 4-Step Procurement Engine */}
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-10">
                <h3 className="text-2xl font-bold text-white mb-2">The 4-Step Statutory Lifecycle</h3>
                <p className="text-slate-400 text-sm">
                  Seamlessly bridging departmental discovery to statewide replication.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  {
                    title: "Identify",
                    desc: "AI semantic matching pairs department pain-points with registered startup capabilities.",
                    icon: Search,
                    color: "text-blue-400",
                    bg: "bg-blue-500/10 border-blue-500/20",
                  },
                  {
                    title: "Pilot Sandbox",
                    desc: "Controlled 60-day sandbox pilot with real-time telemetry, GPS logs, and milestone KPIs.",
                    icon: Zap,
                    color: "text-amber-400",
                    bg: "bg-amber-500/10 border-amber-500/20",
                  },
                  {
                    title: "Procure",
                    desc: "GFR 2017 compliant evaluation engine with automated DPIIT verification and audit logs.",
                    icon: ShieldCheck,
                    color: "text-emerald-400",
                    bg: "bg-emerald-500/10 border-emerald-500/20",
                  },
                  {
                    title: "Scale",
                    desc: "One-click statewide replication allows other districts to adopt verified pilot outcomes.",
                    icon: Globe,
                    color: "text-purple-400",
                    bg: "bg-purple-500/10 border-purple-500/20",
                  },
                ].map((step, i) => (
                  <div
                    key={i}
                    className={`p-6 rounded-2xl border ${step.bg} bg-slate-950/70 hover:scale-[1.02] transition-transform`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${step.bg} ${step.color}`}>
                      <step.icon className="h-6 w-6" />
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">
                      {i + 1}. {step.title}
                    </h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>

              {/* Slide Call to Action */}
              <div className="text-center pt-10">
                <button
                  onClick={goToNextSlide}
                  className="px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold shadow-lg shadow-blue-600/30 inline-flex items-center gap-2 group transition-all"
                >
                  <span>Explore Slide 2: Sector Marketplace</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 2: Innovation Marketplace & Sector Dynamics */}
        {currentSlide.id === "marketplace" && (
          <div className="bg-slate-50 min-h-[70vh]">
            <MarketplacePage hideHeader={true} />
          </div>
        )}

        {/* SLIDE 3: Startup AI Bid Optimizer & Tenders */}
        {currentSlide.id === "bid-optimizer" && (
          <div className="bg-slate-950 min-h-[70vh]">
            <StartupDashboardPage controlledTab="tenders" hideSubNav={true} />
          </div>
        )}

        {/* SLIDE 4: Startup Strategic AI Advisor & Moat */}
        {currentSlide.id === "ai-advisor" && (
          <div className="bg-slate-950 min-h-[70vh]">
            <StartupDashboardPage controlledTab="aiAdvisor" hideSubNav={true} />
          </div>
        )}

        {/* SLIDE 5: Unit Economics Growth Lab & Telemetry */}
        {currentSlide.id === "growth-lab" && (
          <div className="bg-slate-950 min-h-[70vh]">
            <StartupDashboardPage controlledTab="growthLab" hideSubNav={true} />
          </div>
        )}

        {/* SLIDE 6: Joint Bidding Consortium Hub */}
        {currentSlide.id === "consortium" && (
          <div className="bg-slate-950 min-h-[70vh]">
            <StartupDashboardPage controlledTab="consortium" hideSubNav={true} />
          </div>
        )}

        {/* SLIDE 7: Government AI Tender Studio */}
        {currentSlide.id === "tender-studio" && (
          <div className="bg-slate-950 min-h-[70vh]">
            <DepartmentDashboardPage controlledTab="studio" hideSubNav={true} />
          </div>
        )}

        {/* SLIDE 8: Department Evaluation & Governance */}
        {currentSlide.id === "governance" && (
          <div className="bg-slate-950 min-h-[70vh]">
            <DepartmentDashboardPage controlledTab="tenders" hideSubNav={true} />
          </div>
        )}
      </main>

      {/* 5. Sticky Bottom Presentation Navigation Toolbar */}
      <footer className="sticky bottom-0 z-40 bg-slate-950/90 backdrop-blur-md border-t border-slate-800 py-3 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="font-bold text-white">Slide {currentSlide.number}</span>
            <span>of {SLIDES.length}:</span>
            <span className="text-blue-400 font-medium truncate max-w-[200px] sm:max-w-none">
              {currentSlide.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={goToPrevSlide}
              disabled={currentSlideIndex === 0}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous Slide</span>
            </button>

            {currentSlideIndex < SLIDES.length - 1 ? (
              <button
                onClick={goToNextSlide}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-sm shadow-blue-600/30 transition-all"
              >
                <span>Next Slide</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                onClick={() => {
                  setCurrentSlideIndex(0);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm shadow-emerald-600/30 transition-all"
              >
                <span>Restart Presentation (Slide 1)</span>
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
