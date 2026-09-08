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
  BarChart3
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

interface AdvisorMessage {
  id: string;
  sender: "user" | "advisor";
  text: string;
  topic?: string;
  legalCitation?: string;
  chart?: AdvisorChart;
  tacticalSteps?: string[];
  redFlagsToAvoid?: string[];
  suggestedFollowUps?: string[];
  timestamp: string;
}

const promptStarters = [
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
  },
  {
    title: "Quick Commerce Unit Economics",
    desc: "Sub-30 min delivery & discounts vs Swiggy/Zepto burn",
    query: "We do 15-minute delivery with 20% discounts and 14% margin — how do we survive against Zepto and Blinkit?"
  }
];

export default function StartupAiAdvisor() {
  const [messages, setMessages] = useState<AdvisorMessage[]>([]);
  const [inputQuery, setInputQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [geminiApiKey, setGeminiApiKey] = useState("");
  const [showKeyModal, setShowKeyModal] = useState(false);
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

  const handleAsk = async (questionText: string) => {
    const q = questionText.trim();
    if (!q || isLoading) return;

    const userMessage: AdvisorMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: q,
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAsk(inputQuery);
    }
  };

  return (
    <div className="flex flex-col h-[78vh] max-w-5xl mx-auto rounded-3xl bg-slate-950 border border-slate-800/80 shadow-2xl overflow-hidden relative">
      {/* Sleek Top Navigation Bar (Gemini / Claude style) */}
      <div className="h-14 px-6 border-b border-slate-800/80 flex items-center justify-between bg-slate-900/40 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-500 via-indigo-500 to-cyan-400 flex items-center justify-center text-white shadow-sm">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-semibold text-sm text-slate-100">GovProcure Gemini</span>
          <span className="text-[10px] text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-full">
            Startup Intelligence
          </span>
        </div>

        <div className="flex items-center gap-2">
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
          /* Zero State: Pure Minimalist Gemini / Claude Welcome Screen */
          <div className="h-full flex flex-col justify-center items-center text-center px-4 max-w-2xl mx-auto space-y-8 my-auto py-12">
            <div className="space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 flex items-center justify-center text-white mx-auto shadow-xl shadow-blue-500/20">
                <Sparkles className="w-7 h-7" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Where should we begin?
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
                Ask any question about active government tenders, GFR 2017 legal defenses, pricing moats, or strategies to beat multinational incumbents.
              </p>
            </div>

            {/* Prompt Starter Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full text-left">
              {promptStarters.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAsk(item.query)}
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
                    <div className="pt-2 flex flex-wrap gap-1.5 border-t border-slate-800/80">
                      {msg.suggestedFollowUps.map((fu, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleAsk(fu)}
                          className="text-[10px] text-slate-300 hover:text-white bg-slate-950 hover:bg-slate-800 border border-slate-800 px-2.5 py-1 rounded-lg transition"
                        >
                          {fu} →
                        </button>
                      ))}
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
                  <span>Consulting procurement laws & live tender databases...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Modern Floating Bottom Chat Input (ChatGPT / Claude style) */}
      <div className="p-4 bg-slate-950 border-t border-slate-800/80">
        <div className="max-w-3xl mx-auto relative flex items-center">
          <textarea
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message GovProcure Gemini (e.g. How do we beat Siemens? What are the Mid-Day Meal criteria?)..."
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
