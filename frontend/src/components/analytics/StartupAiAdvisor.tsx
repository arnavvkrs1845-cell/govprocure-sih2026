"use client";

import { useState, useRef, useEffect } from "react";
import {
  Sparkles,
  Send,
  ShieldCheck,
  Building2,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  RotateCcw,
  ChevronRight,
  Bot,
  User,
  Zap,
  Key,
  BarChart3,
  Star,
  ThumbsUp,
  ThumbsDown,
  Flame,
  Trophy,
  X,
  MessageSquareQuote,
  ShoppingBag,
  Sprout,
  Activity,
  Cpu,
  AlertCircle
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from "recharts";

interface AdvisorChart {
  title: string;
  type: "bar" | "line" | "radar";
  leaderName: string;
  incumbentsName: string;
  mediocreName?: string;
  metrics: {
    metric: string;
    yourStartup: number;
    incumbentsAvg: number;
    industryLeader: number;
    mediocreCo?: number;
  }[];
}

export interface ReviewAnalysis {
  totalReviewsAnalyzed: number;
  averageRating: number;
  npsEstimate: number;
  sentimentDistribution: {
    positivePercent: number;
    neutralPercent: number;
    negativePercent: number;
  };
  biggestCustomerIssue: {
    title: string;
    impact: "Critical" | "High" | "Moderate";
    percentageAffected: number;
    customerQuote: string;
    benchmarkCompetitor: string;
    howLeaderSolvedIt: string;
    cautionaryPeerLesson: string;
  };
  bestFeature: {
    title: string;
    percentagePraising: number;
    customerQuote: string;
    moatAdvantage: string;
  };
  issueBreakdown: {
    category: string;
    failureRatePercent: number;
    industryLeaderBenchmark: number;
    incumbentsAvgBenchmark: number;
  }[];
  chart: AdvisorChart;
  tacticalSolutions: string[];
}

interface AdvisorMessage {
  id: string;
  sender: "user" | "advisor";
  text: string;
  topic?: string;
  legalCitation?: string;
  chart?: AdvisorChart;
  reviewAnalysis?: ReviewAnalysis;
  tacticalSteps?: string[];
  redFlagsToAvoid?: string[];
  suggestedFollowUps?: string[];
  timestamp: string;
}

const promptStarters = [
  {
    title: "Customer Voice & Moat Audit",
    desc: "Audit customer feedback: uncover your primary operational vulnerability & superpower",
    query: "Audit our customer reviews to find our biggest issue and compare us with market leaders"
  },
  {
    title: "Analyze My Startup's Moat",
    desc: "What is my true USP against Big Tech & incumbents?",
    query: "What is my startup's USP and defensible moat compared to big companies?"
  },
  {
    title: "Healthcare / MedTech Strategy",
    desc: "Diagnostic accuracy & ABDM compliance vs Apollo/1mg",
    query: "We do 10-minute diagnostic testing with CDSCO lab validation — how do we beat Apollo and 1mg?"
  },
  {
    title: "AgriTech & Farm IoT Growth",
    desc: "Solar soil sensors with 50% gross margin vs DeHaat",
    query: "We build solar IoT soil probes for farmers with 50% margin — what is our procurement moat?"
  }
];

const sampleReviewPresets = [
  {
    name: "Quick Commerce / Food",
    iconType: "commerce",
    text: `1. The biryani taste and hot terracotta packaging is amazing! Best in town.
2. Delivery took 48 minutes instead of 20 mins promised, driver was lost.
3. Delicious food but app showed wrong live delivery tracking status.
4. Customer support was very slow to respond to my late delivery query.
5. Great portion size and fresh ingredients, but please fix delivery times!`
  },
  {
    name: "AgriTech Farm IoT",
    iconType: "agri",
    text: `1. The NPK sensor accuracy saved us 30% on urea fertilizer this crop cycle.
2. In heavy monsoon rains, Bluetooth sync failed and lost 4 days of telemetry.
3. The solar panel battery life is fantastic, hasn't died in 8 months.
4. App interface is difficult for older farmers to read in bright sunlight.
5. Exceptional build quality, withstood dust and tractors in the field.`
  },
  {
    name: "HealthTech Diagnostics",
    iconType: "health",
    text: `1. Blood sample collection was completely painless and phlebotomist was on time.
2. Took 6 hours to get our PDF test report when 2 hours was promised.
3. Accurate lab readings matching Apollo hospital pathology.
4. WhatsApp support bot kept looping and didn't connect to a doctor.
5. Loved the preventive health dashboard and trend graphs.`
  },
  {
    name: "B2B SaaS / Enterprise AI",
    iconType: "saas",
    text: `1. The automated procurement compliance generator saved us 15 hours a week.
2. Onboarding team took 4 days to configure our custom roles and permissions.
3. Feature set is 10x better than generic ERPs, team loves the UI.
4. Exporting big reports to CSV occasionally times out during month-end.
5. Excellent security certifications and DPIIT compliance templates.`
  }
];

export default function StartupAiAdvisor() {
  const [messages, setMessages] = useState<AdvisorMessage[]>([]);
  const [inputQuery, setInputQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [geminiApiKey, setGeminiApiKey] = useState("");
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewsInputText, setReviewsInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("govprocure_gemini_key");
    if (saved) setGeminiApiKey(saved);
  }, []);

  const handleSaveKey = (key: string) => {
    setGeminiApiKey(key);
    localStorage.setItem("govprocure_gemini_key", key);
    setShowKeyModal(false);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleAsk = async (questionText: string, reviewsPayload?: string) => {
    const q = questionText.trim();
    if (!q || isLoading) return;

    const userMessage: AdvisorMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: reviewsPayload
        ? `[Customer Reviews Audit — ${reviewsPayload.split('\n').filter(s => s.trim()).length} entries]:\n"${reviewsPayload.slice(0, 160)}${reviewsPayload.length > 160 ? '...' : ''}"`
        : q,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputQuery("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/pilots/startup-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q,
          reviews: reviewsPayload,
          history: messages.map((m) => ({ sender: m.sender, text: m.text })),
          geminiApiKey
        })
      });

      const json = await res.json();
      if (json.success && json.data) {
        const data = json.data;
        const advisorReply: AdvisorMessage = {
          id: `adv-${Date.now()}`,
          sender: "advisor",
          text: data.answer,
          topic: data.topic,
          legalCitation: data.legalCitation,
          chart: data.chart,
          reviewAnalysis: data.reviewAnalysis,
          tacticalSteps: data.tacticalSteps,
          redFlagsToAvoid: data.redFlagsToAvoid,
          suggestedFollowUps: data.suggestedFollowUps,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        };
        setMessages((prev) => [...prev, advisorReply]);
      } else {
        throw new Error("Invalid response");
      }
    } catch (err) {
      const fallbackReply: AdvisorMessage = {
        id: `adv-${Date.now()}`,
        sender: "advisor",
        text: `Under GFR 2017 Rule 170 and DoE Order F.20/2/2014-PPD, DPIIT-recognized startups are statutory exempt from prior turnover and Earnest Money Deposit (EMD) requirements. When bidding against multinational incumbents, highlight your 60-day sandbox delivery speed, 50%+ cost efficiency, and founder-backed 24/7 SLA.`,
        topic: "Statutory Procurement Defense & Growth Advisory",
        legalCitation: "GFR 2017 Rule 170(i) • DoE PPD Circular F.20/2/2014",
        tacticalSteps: [
          "Attach your active DPIIT Recognition Certificate (DPIIT-MH-XXXX) to Envelope A.",
          "Quote within the optimal tender budget bracket to maximize technical-commercial score.",
          "Structure the bid as a 3-stage field sandbox with verifiable digital telemetry logs."
        ],
        redFlagsToAvoid: [
          "Do not deposit EMD via Bank Guarantee if your DPIIT certificate is valid.",
          "Avoid promising features outside the 60-day pilot scope without milestone signoffs."
        ],
        suggestedFollowUps: [
          "What is the strict delivery window for the Mid-Day Meal tender?",
          "How can small startups beat Siemens on Smart City tenders?"
        ],
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
      setMessages((prev) => [...prev, fallbackReply]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReviewSubmit = () => {
    if (!reviewsInputText.trim()) return;
    setShowReviewModal(false);
    handleAsk("Audit our customer reviews to find our biggest issue and compare us with market leaders", reviewsInputText);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAsk(inputQuery);
    }
  };

  return (
    <div className="flex flex-col h-[78vh] max-w-5xl mx-auto rounded-3xl bg-slate-950 border border-slate-800/80 shadow-2xl overflow-hidden relative">
      {/* Sleek Top Navigation Bar */}
      <div className="h-14 px-6 border-b border-slate-800/80 flex items-center justify-between bg-slate-900/40 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-500 via-indigo-500 to-cyan-400 flex items-center justify-center text-white shadow-sm">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-semibold text-sm text-slate-100">GovProcure Gemini</span>
          <span className="text-[10px] text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-full hidden sm:inline">
            Startup Intelligence
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Audit Customer Reviews Action Button */}
          <button
            onClick={() => setShowReviewModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500/15 via-orange-500/15 to-amber-500/20 hover:from-amber-500/30 hover:to-orange-500/30 text-amber-300 border border-amber-500/30 transition shadow-sm"
          >
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="hidden sm:inline">Audit Customer Reviews</span>
            <span className="sm:hidden">Reviews</span>
            <span className="text-[9px] bg-amber-400 text-black px-1.5 py-0.2 rounded-full font-black">
              NEW
            </span>
          </button>

          <button
            onClick={() => setShowKeyModal(!showKeyModal)}
            title="Configure Gemini API Key"
            className={`p-2 rounded-xl text-xs transition border ${
              geminiApiKey
                ? "text-cyan-400 border-cyan-500/40 bg-cyan-950/40"
                : "text-slate-400 hover:text-slate-200 border-slate-800 hover:bg-slate-800/50"
            }`}
          >
            <Key className="w-4 h-4" />
          </button>

          {messages.length > 0 && (
            <button
              onClick={() => setMessages([])}
              title="New Chat"
              className="p-2 rounded-xl text-slate-400 hover:text-slate-200 border border-slate-800 hover:bg-slate-800/50 text-xs transition flex items-center gap-1"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Customer Reviews Input Modal / Dialog */}
      {showReviewModal && (
        <div className="absolute inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-5 sm:p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 border border-amber-500/30">
                  <Star className="w-4 h-4 fill-amber-400" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Customer Reviews & Moat Diagnostic</h3>
                  <p className="text-[11px] text-slate-400">Discover your biggest customer issue & superpower vs. industry leaders</p>
                </div>
              </div>
              <button
                onClick={() => setShowReviewModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Presets */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Load Sample Customer Reviews:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {sampleReviewPresets.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setReviewsInputText(preset.text)}
                    className="p-2.5 rounded-xl bg-slate-950/60 hover:bg-slate-800/70 border border-slate-800 hover:border-slate-700 text-left transition space-y-1 group"
                  >
                    <div className="flex items-center gap-1.5">
                      {preset.iconType === "commerce" && <ShoppingBag className="w-3.5 h-3.5 text-blue-400" />}
                      {preset.iconType === "agri" && <Sprout className="w-3.5 h-3.5 text-emerald-400" />}
                      {preset.iconType === "health" && <Activity className="w-3.5 h-3.5 text-rose-400" />}
                      {preset.iconType === "saas" && <Cpu className="w-3.5 h-3.5 text-violet-400" />}
                      <span className="text-[10px] font-bold text-slate-200 line-clamp-1 group-hover:text-white transition">{preset.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Main Textarea */}
            <div className="space-y-1">
              <textarea
                value={reviewsInputText}
                onChange={(e) => setReviewsInputText(e.target.value)}
                placeholder="Paste customer reviews, App Store feedback, Google ratings, or support transcripts here (1 per line or numbered)..."
                rows={5}
                className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500/60 rounded-2xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none resize-none leading-relaxed"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>{reviewsInputText.split('\n').filter(s => s.trim()).length} reviews entered</span>
                <span>Minimum 1 review required</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                onClick={() => setShowReviewModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleReviewSubmit}
                disabled={!reviewsInputText.trim()}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 disabled:opacity-40 text-black shadow-lg shadow-amber-500/20 transition flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Audit Reviews & Benchmark Giants</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Key Configuration Drawer */}
      {showKeyModal && (
        <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center gap-3">
          <input
            type="password"
            placeholder="Paste your Google Gemini API Key (Optional)..."
            value={geminiApiKey}
            onChange={(e) => setGeminiApiKey(e.target.value)}
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
          />
          <button
            onClick={() => handleSaveKey(geminiApiKey)}
            className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold px-3 py-2 rounded-xl transition"
          >
            Save Key
          </button>
          {geminiApiKey && (
            <button
              onClick={() => handleSaveKey("")}
              className="text-xs text-rose-400 hover:text-rose-300 px-2 py-2"
            >
              Remove
            </button>
          )}
        </div>
      )}

      {/* Main Conversational Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        {messages.length === 0 ? (
          /* Zero State: Pure Minimalist Welcome Screen */
          <div className="h-full flex flex-col justify-center items-center text-center px-4 max-w-2xl mx-auto space-y-8 my-auto py-12">
            <div className="space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 flex items-center justify-center text-white mx-auto shadow-xl shadow-blue-500/20">
                <Sparkles className="w-7 h-7" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Where should we begin?
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
                Ask any question about active government tenders, GFR 2017 legal defenses, pricing moats, or audit your customer reviews against market leaders.
              </p>
            </div>

            {/* Prompt Starter Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full text-left">
              {promptStarters.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (item.title.includes("Reviews")) {
                      setShowReviewModal(true);
                    } else {
                      handleAsk(item.query);
                    }
                  }}
                  className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-900 border border-slate-800/80 hover:border-slate-700 transition group space-y-1"
                >
                  <div className="text-xs font-bold text-slate-200 group-hover:text-blue-400 transition flex items-center justify-between">
                    <span>{item.title}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400 transition" />
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-1">{item.desc}</p>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Live Chat Thread */
          <div className="space-y-6 max-w-3xl mx-auto">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3.5 ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.sender === "advisor" && (
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shrink-0 mt-0.5 shadow-sm">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                )}

                <div
                  className={`max-w-2xl rounded-2xl p-4 sm:p-5 space-y-3 ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white ml-8"
                      : "bg-slate-900/80 border border-slate-800 text-slate-200"
                  }`}
                >
                  {msg.sender === "advisor" && msg.topic && (
                    <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-slate-800">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-blue-500/10 text-blue-400 border-blue-500/20">
                        {msg.topic}
                      </span>
                      {msg.legalCitation && (
                        <span className="text-[10px] font-medium text-slate-400 flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 text-emerald-400" />
                          <span>{msg.legalCitation}</span>
                        </span>
                      )}
                    </div>
                  )}

                  <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
                    {msg.text}
                  </p>

                  {/* PICTORIAL REPRESENTATION: Customer Voice, Superpower Moat & #1 Bleed Cards */}
                  {msg.sender === "advisor" && msg.reviewAnalysis && (
                    <div className="my-4 space-y-4">
                      {/* Scorecard Banner */}
                      <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-slate-800 space-y-3 shadow-lg">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <div className="flex items-center text-amber-400">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < Math.floor(msg.reviewAnalysis!.averageRating)
                                      ? "fill-amber-400 text-amber-400"
                                      : "text-slate-600"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-lg font-black text-white">
                              {msg.reviewAnalysis.averageRating}
                            </span>
                            <span className="text-xs text-slate-400">/ 5.0</span>
                            <span className="text-[10px] text-slate-500 font-mono">
                              ({msg.reviewAnalysis.totalReviewsAnalyzed} reviews audited)
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-400 font-medium">Estimated NPS:</span>
                            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                              msg.reviewAnalysis.npsEstimate >= 20
                                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                : msg.reviewAnalysis.npsEstimate >= 0
                                ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                            }`}>
                              {msg.reviewAnalysis.npsEstimate > 0 ? "+" : ""}{msg.reviewAnalysis.npsEstimate}
                            </span>
                          </div>
                        </div>

                        {/* Sentiment Distribution Bar */}
                        <div className="space-y-1.5 pt-1">
                          <div className="flex justify-between text-[11px] font-medium">
                            <span className="text-emerald-400 flex items-center gap-1">
                              <ThumbsUp className="w-3 h-3" /> Positive: {msg.reviewAnalysis.sentimentDistribution.positivePercent}%
                            </span>
                            <span className="text-amber-400">
                              Neutral: {msg.reviewAnalysis.sentimentDistribution.neutralPercent}%
                            </span>
                            <span className="text-rose-400 flex items-center gap-1">
                              <ThumbsDown className="w-3 h-3" /> Negative: {msg.reviewAnalysis.sentimentDistribution.negativePercent}%
                            </span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden flex">
                            <div
                              style={{ width: `${msg.reviewAnalysis.sentimentDistribution.positivePercent}%` }}
                              className="bg-emerald-500 transition-all duration-500"
                            />
                            <div
                              style={{ width: `${msg.reviewAnalysis.sentimentDistribution.neutralPercent}%` }}
                              className="bg-amber-500 transition-all duration-500"
                            />
                            <div
                              style={{ width: `${msg.reviewAnalysis.sentimentDistribution.negativePercent}%` }}
                              className="bg-rose-500 transition-all duration-500"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Side-by-Side Highlight Cards: Superpower vs. #1 Issue */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {/* Core Competitive Moat */}
                        <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                              CORE COMPETITIVE MOAT (SUPERPOWER)
                            </span>
                            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded-full">
                              {msg.reviewAnalysis.bestFeature.percentagePraising}% praise
                            </span>
                          </div>
                          <div className="text-sm font-bold text-white">
                            {msg.reviewAnalysis.bestFeature.title}
                          </div>
                          <div className="p-2.5 rounded-xl bg-slate-950/60 border border-emerald-500/20 text-xs italic text-slate-300">
                            "{msg.reviewAnalysis.bestFeature.customerQuote}"
                          </div>
                          <p className="text-[11px] text-emerald-200/80 leading-relaxed">
                            {msg.reviewAnalysis.bestFeature.moatAdvantage}
                          </p>
                        </div>

                        {/* Primary Operational Churn Risk */}
                        <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                              <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                              CRITICAL OPERATIONAL CHURN RISK
                            </span>
                            <span className="text-[10px] bg-rose-500/20 text-rose-300 font-bold px-2 py-0.5 rounded-full uppercase">
                              {msg.reviewAnalysis.biggestCustomerIssue.impact} Impact
                            </span>
                          </div>
                          <div className="text-sm font-bold text-white">
                            {msg.reviewAnalysis.biggestCustomerIssue.title}
                          </div>
                          <div className="p-2.5 rounded-xl bg-slate-950/60 border border-rose-500/20 text-xs italic text-slate-300">
                            "{msg.reviewAnalysis.biggestCustomerIssue.customerQuote}"
                          </div>
                          <div className="space-y-1 text-[11px] text-slate-300">
                            <div className="font-semibold text-blue-300 flex items-start gap-1">
                              <TrendingUp className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                              <span>Sector Leader Resolution ({msg.reviewAnalysis.biggestCustomerIssue.benchmarkCompetitor}):</span>
                            </div>
                            <p className="pl-4 text-slate-300 leading-relaxed">
                              {msg.reviewAnalysis.biggestCustomerIssue.howLeaderSolvedIt}
                            </p>
                            <div className="font-semibold text-rose-400 pt-1 flex items-start gap-1">
                              <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                              <span>Kaggle Cautionary Lesson:</span>
                            </div>
                            <p className="pl-4 text-rose-200/80 leading-relaxed">
                              {msg.reviewAnalysis.biggestCustomerIssue.cautionaryPeerLesson}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Interactive Inline Comparison Graph directly in AI chat */}
                  {msg.sender === "advisor" && msg.chart && msg.chart.metrics && msg.chart.metrics.length > 0 && (
                    <div className="my-3 p-3.5 bg-slate-950/70 border border-slate-800 rounded-xl space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-sky-400 flex items-center gap-1.5">
                          <BarChart3 className="w-3.5 h-3.5 text-blue-400" />
                          {msg.chart.title}
                        </span>
                        <span className="text-[9px] text-slate-500 font-mono">Empirical Kaggle Benchmarks</span>
                      </div>
                      <div className="h-52 w-full pt-2">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={msg.chart.metrics} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                            <XAxis dataKey="metric" stroke="#94a3b8" fontSize={10} tickLine={false} />
                            <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: "#0f172a",
                                borderColor: "#334155",
                                borderRadius: "8px",
                                fontSize: "11px",
                                color: "#f8fafc"
                              }}
                              formatter={(val: any, name: any) => [`${val}%`, name]}
                            />
                            <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "4px" }} />
                            <Bar dataKey="yourStartup" name="Your Startup" fill="#38bdf8" radius={[3, 3, 0, 0]} />
                            <Bar dataKey="industryLeader" name={msg.chart.leaderName || "Industry Leader"} fill="#10b981" radius={[3, 3, 0, 0]} />
                            <Bar dataKey="incumbentsAvg" name={msg.chart.incumbentsName || "Incumbents Avg"} fill="#60a5fa" radius={[3, 3, 0, 0]} />
                            {msg.chart.mediocreName && (
                              <Bar dataKey="mediocreCo" name={msg.chart.mediocreName || "Mediocre Peer"} fill="#f43f5e" radius={[3, 3, 0, 0]} />
                            )}
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}

                  {msg.tacticalSteps && msg.tacticalSteps.length > 0 && (
                    <div className="pt-2">
                      <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider block mb-2">
                        Action Plan:
                      </span>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {msg.tacticalSteps.map((step, idx) => (
                          <li key={idx} className="flex items-start gap-2 bg-slate-950/60 p-2 rounded-xl border border-slate-800/80">
                            <span className="w-4 h-4 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <span className="leading-snug">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {msg.redFlagsToAvoid && msg.redFlagsToAvoid.length > 0 && (
                    <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-900/40 text-[11px] text-rose-200/90 space-y-1">
                      <span className="font-bold text-rose-300 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3 text-rose-400" />
                        <span>Pitfalls to Avoid:</span>
                      </span>
                      {msg.redFlagsToAvoid.map((rf, idx) => (
                        <div key={idx} className="pl-4 leading-snug">• {rf}</div>
                      ))}
                    </div>
                  )}

                  {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                    <div className="pt-2.5 space-y-2 border-t border-slate-800/80">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <TrendingUp className="w-3 h-3 text-blue-400" />
                        <span>Recommended Next-Level Analysis:</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.suggestedFollowUps.map((fu, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleAsk(fu)}
                            className="text-[11px] font-medium text-slate-200 hover:text-white bg-slate-950/80 hover:bg-blue-950/40 border border-slate-800 hover:border-blue-500/40 px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 shadow-sm group"
                          >
                            <span>{fu}</span>
                            <ChevronRight className="w-3 h-3 text-slate-400 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-transform" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="text-[9px] text-slate-500 text-right">
                    {msg.timestamp}
                  </div>
                </div>

                {msg.sender === "user" && (
                  <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3.5 justify-start">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shrink-0">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                </div>
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-3.5 text-xs text-slate-400 flex items-center gap-2">
                  <div className="w-3.5 h-3.5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                  <span>Auditing customer reviews & Kaggle competitor benchmarks...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Modern Floating Bottom Chat Input */}
      <div className="p-4 bg-slate-950 border-t border-slate-800/80">
        <div className="max-w-3xl mx-auto relative flex items-center">
          <textarea
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message GovProcure Gemini or ask 'Audit our customer reviews'..."
            rows={1}
            className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl px-4 py-3.5 pr-14 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none leading-normal transition shadow-inner"
          />
          <button
            onClick={() => handleAsk(inputQuery)}
            disabled={!inputQuery.trim() || isLoading}
            className="absolute right-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-30 text-white p-2 rounded-xl transition shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="text-center text-[10px] text-slate-500 mt-2">
          GovProcure Gemini can make mistakes. Verify critical tender clauses against published departmental PDFs.
        </div>
      </div>
    </div>
  );
}
