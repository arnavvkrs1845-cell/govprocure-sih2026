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
  HelpCircle,
  Clock,
  ArrowRight,
  RotateCcw,
  BookOpen,
  ChevronRight,
  Bot,
  User,
  Zap
} from "lucide-react";

interface AdvisorMessage {
  id: string;
  sender: "user" | "advisor";
  text: string;
  topic?: string;
  legalCitation?: string;
  tacticalSteps?: string[];
  redFlagsToAvoid?: string[];
  suggestedFollowUps?: string[];
  timestamp: string;
}

const defaultQuestions = [
  {
    category: "Active Tenders",
    icon: Building2,
    question: "What are the strict delivery window & thermal retention rules for the Mid-Day Meal tender?"
  },
  {
    category: "Beating Giants",
    icon: TrendingUp,
    question: "How can our small 12-person startup beat Siemens or L&T on Smart City bids?"
  },
  {
    category: "Legal & GFR 170",
    icon: ShieldCheck,
    question: "How do I cite GFR 2017 Rule 170 to waive EMD and prior turnover requirements?"
  },
  {
    category: "Milestones & Cashflow",
    icon: Zap,
    question: "How do 60-day sandbox milestone payments work and how do we convert to a GeM contract?"
  }
];

export default function StartupAiAdvisor() {
  const [messages, setMessages] = useState<AdvisorMessage[]>([
    {
      id: "intro-msg",
      sender: "advisor",
      text: "Namaste! I am your dedicated GovProcure Startup Intelligence Copilot. Ask me any doubt regarding active government tenders, operational criteria (like the PM-POSHAN Mid-Day Meal delivery window), GFR 2017 statutory legal defenses, or strategic playbooks on how to beat multinational conglomerates. What would you like to solve?",
      topic: "GovProcure AI Startup Intelligence Copilot",
      legalCitation: "General Financial Rules (GFR) 2017 Rule 170 • DPIIT Public Procurement Guidelines",
      tacticalSteps: [
        "Ask doubts about any active tender (PM-POSHAN Mid-Day Meal, Traffic AI, Rural Water IoT).",
        "Generate legal citations to overturn unlawful tender rejections or EMD demands.",
        "Get actionable pricing & SLA tactics to beat legacy bids from Siemens, Veolia, or Sodexo."
      ],
      suggestedFollowUps: [
        "What are the strict delivery window & thermal retention rules for the Mid-Day Meal tender?",
        "How can our small 12-person startup beat Siemens or L&T on Smart City bids?",
        "How do I cite GFR 2017 Rule 170 to waive EMD and prior turnover requirements?"
      ],
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }
  ]);

  const [inputQuery, setInputQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const [geminiApiKey, setGeminiApiKey] = useState("");
  const [showKeyModal, setShowKeyModal] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("govprocure_gemini_key");
    if (saved) setGeminiApiKey(saved);
  }, []);

  const handleSaveKey = (key: string) => {
    setGeminiApiKey(key);
    localStorage.setItem("govprocure_gemini_key", key);
    setShowKeyModal(false);
  };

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
      const res = await fetch("http://localhost:3000/api/pilots/startup-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, geminiApiKey })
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
          tacticalSteps: data.tacticalSteps,
          redFlagsToAvoid: data.redFlagsToAvoid,
          suggestedFollowUps: data.suggestedFollowUps,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        };
        setMessages((prev) => [...prev, advisorReply]);
      } else {
        throw new Error("Invalid response format");
      }
    } catch (err) {
      // Fallback response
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

  const handleResetChat = () => {
    setMessages([messages[0]]);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-indigo-950/60 border border-blue-500/30 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30">
                <Bot className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-black text-white">
                GovProcure Startup AI Mentor & Doubts Copilot
              </h2>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                24x7 Procurement Intelligence
              </span>
            </div>
            <p className="text-xs text-slate-300 max-w-3xl">
              Ask any doubt about active government tenders (like the PM-POSHAN Mid-Day Meal delivery window), GFR 2017 legal exemptions, beating multinational conglomerates (Siemens, Veolia, Sodexo), and scaling your startup through GeM.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start lg:self-center">
            <button
              onClick={() => setShowKeyModal(!showKeyModal)}
              className="flex items-center gap-1.5 text-xs text-cyan-300 hover:text-cyan-200 border border-cyan-500/40 bg-cyan-950/40 px-3 py-1.5 rounded-xl transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>{geminiApiKey ? "Gemini Key Active" : "Connect Gemini Key (Optional)"}</span>
            </button>

            <button
              onClick={handleResetChat}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700 bg-slate-900/60 px-3 py-1.5 rounded-xl transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Chat</span>
            </button>
          </div>
        </div>

        {/* Optional Gemini Key Input Drawer */}
        {showKeyModal && (
          <div className="mt-4 p-4 rounded-2xl bg-slate-950 border border-cyan-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Custom Google Gemini API Key</span>
              </span>
              <span className="text-[11px] text-slate-400">Optional • Zero-Setup Engine Active by Default</span>
            </div>
            <p className="text-[11px] text-slate-400">
              By default, GovProcure runs an integrated institutional procurement knowledge engine. If you want direct live Google Gemini 1.5 Flash generation, paste your Gemini API key below:
            </p>
            <div className="flex items-center gap-2">
              <input
                type="password"
                placeholder="AIzaSy..."
                value={geminiApiKey}
                onChange={(e) => setGeminiApiKey(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
              <button
                onClick={() => handleSaveKey(geminiApiKey)}
                className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition"
              >
                Save
              </button>
              {geminiApiKey && (
                <button
                  onClick={() => handleSaveKey("")}
                  className="text-xs text-rose-400 hover:text-rose-300 border border-slate-800 px-2.5 py-1.5 rounded-xl"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        )}

        {/* Quick Question Chips */}
        <div className="mt-6 pt-4 border-t border-slate-800/80">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2.5">
            Suggested Quick Doubts (Click to Ask AI):
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {defaultQuestions.map((q, idx) => {
              const Icon = q.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleAsk(q.question)}
                  className="p-2.5 rounded-xl bg-slate-950/80 hover:bg-slate-800/80 border border-slate-800 hover:border-blue-500/40 text-left transition flex items-start gap-2.5 group"
                >
                  <Icon className="w-4 h-4 text-blue-400 shrink-0 mt-0.5 group-hover:text-blue-300" />
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-blue-400/90 uppercase tracking-wide block">
                      {q.category}
                    </span>
                    <span className="text-xs text-slate-300 group-hover:text-white line-clamp-1">
                      {q.question}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Chat Stream Window */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-xl space-y-6">
        <div className="space-y-5 max-h-[580px] overflow-y-auto pr-1">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3.5 ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.sender === "advisor" && (
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shrink-0 shadow-md shadow-blue-500/20">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-2xl rounded-2xl p-4 sm:p-5 space-y-3 ${
                  msg.sender === "user"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white ml-12"
                    : "bg-slate-950/90 border border-slate-800/90 text-slate-200"
                }`}
              >
                {/* Topic & Legal Authority Header for Advisor */}
                {msg.sender === "advisor" && msg.topic && (
                  <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-slate-800/80">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {msg.topic}
                    </span>
                    {msg.legalCitation && (
                      <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{msg.legalCitation}</span>
                      </span>
                    )}
                  </div>
                )}

                {/* Main Message Text */}
                <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
                  {msg.text}
                </p>

                {/* Tactical Actionable Steps */}
                {msg.tacticalSteps && msg.tacticalSteps.length > 0 && (
                  <div className="pt-2">
                    <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Founder Tactical Action Plan:</span>
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {msg.tacticalSteps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2 bg-slate-900/60 p-2 rounded-xl border border-slate-800">
                          <span className="w-4 h-4 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="leading-snug">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Red Flags / Pitfalls */}
                {msg.redFlagsToAvoid && msg.redFlagsToAvoid.length > 0 && (
                  <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-800/40 space-y-1 text-xs">
                    <span className="text-[11px] font-bold text-rose-300 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                      <span>Critical Pitfalls to Avoid:</span>
                    </span>
                    <ul className="space-y-1 text-rose-200/90 text-[11px]">
                      {msg.redFlagsToAvoid.map((rf, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-rose-400">•</span>
                          <span>{rf}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Follow-up question suggestions */}
                {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                  <div className="pt-2 border-t border-slate-800/80">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                      Relevant Follow-Up Doubts:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.suggestedFollowUps.map((fu, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleAsk(fu)}
                          className="text-[11px] font-medium text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-blue-500/40 px-2.5 py-1 rounded-lg transition flex items-center gap-1"
                        >
                          <span>{fu}</span>
                          <ChevronRight className="w-3 h-3 text-blue-400" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className={`text-[10px] ${msg.sender === "user" ? "text-blue-200" : "text-slate-500"} text-right`}>
                  {msg.timestamp}
                </div>
              </div>

              {msg.sender === "user" && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3.5 justify-start">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shrink-0 shadow-md">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 text-xs text-slate-400 flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <span>Analyzing statutory procurement laws, tender criteria, and market data...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="pt-2 border-t border-slate-800">
          <div className="relative flex items-center">
            <textarea
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything (e.g. How do we beat Sodexo in the Mid-Day Meal tender? How to enforce GFR 170?)..."
              rows={2}
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 pr-28 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none"
            />
            <div className="absolute right-3 bottom-3 flex items-center gap-2">
              <button
                onClick={() => handleAsk(inputQuery)}
                disabled={!inputQuery.trim() || isLoading}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-lg shadow-blue-500/20 flex items-center gap-1.5 transition"
              >
                <span>Ask AI</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2 px-1">
            <span>Press <strong>Enter</strong> to submit, <strong>Shift + Enter</strong> for newline</span>
            <span>Backed by GFR 2017 & DPIIT Public Procurement Data</span>
          </div>
        </div>
      </div>
    </div>
  );
}
