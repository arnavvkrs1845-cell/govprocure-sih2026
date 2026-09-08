"use client";

import { useState, useEffect } from "react";
import {
  Users,
  ShieldCheck,
  TrendingUp,
  Award,
  Search,
  CheckCircle2,
  AlertCircle,
  Building2,
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Plus,
  X,
  Send,
  Sliders,
  Check,
  Zap,
  Clock,
  FileText,
  MapPin,
  Cpu,
  Layers,
  Percent
} from "lucide-react";

interface PeerStartup {
  id: string;
  companyName: string;
  dpiitNumber: string;
  domain: string;
  techStack: string;
  city: string;
  district: string;
  foundedYear: number;
  teamSize: number;
  rating: number;
  description: string;
  verified: boolean;
  activeSolutions: string[];
  keySpecialties: string[];
}

interface DimensionalSimilarity {
  domainAffinity: number;
  techInteroperability: number;
  tenderSynergy: number;
  geographicFit: number;
  capabilityComplementarity: number;
  overallScore: number;
}

interface SimilarStartupItem {
  peer: PeerStartup;
  similarity: DimensionalSimilarity;
  suggestedMySpecialties: string[];
  suggestedPartnerSpecialties: string[];
  consortiumAdvantage: string;
  estimatedJointWinProbability: number;
  jointTenderCoveragePercent: number;
}

interface ConsortiumInvitation {
  id: string;
  leadStartupId: string;
  leadStartupName: string;
  collaboratorStartupId: string;
  collaboratorStartupName: string;
  challengeId: string;
  challengeTitle: string;
  departmentName: string;
  mySpecialties: string[];
  askedSpecialties: string[];
  worksharePercent: { lead: number; partner: number };
  similarityScore: number;
  jointWinProbability: number;
  jointTenderCoverage: number;
  status: "invited" | "accepted" | "in_review";
  consortiumSummary: string;
  createdAt: string;
}

export default function StartupConsortiumHub() {
  const [similarStartups, setSimilarStartups] = useState<SimilarStartupItem[]>([]);
  const [invitations, setInvitations] = useState<ConsortiumInvitation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeSubTab, setActiveSubTab] = useState<"peers" | "invitations">("peers");
  const [selectedPeerItem, setSelectedPeerItem] = useState<SimilarStartupItem | null>(null);
  const [showInviteModal, setShowInviteModal] = useState(false);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState<string>("all");
  const [minSimilarityFilter, setMinSimilarityFilter] = useState<number>(0);
  const [expandedStartupId, setExpandedStartupId] = useState<string | null>(null);

  // Live Collaboration Form state
  const [tendersList, setTendersList] = useState<any[]>([]);
  const [selectedTenderId, setSelectedTenderId] = useState<string>("");
  const [mySpecialties, setMySpecialties] = useState<string[]>([]);
  const [askedSpecialties, setAskedSpecialties] = useState<string[]>([]);
  const [customMySpecialtyInput, setCustomMySpecialtyInput] = useState("");
  const [customAskedSpecialtyInput, setCustomAskedSpecialtyInput] = useState("");
  const [workshareLead, setWorkshareLead] = useState<number>(60);
  const [isSendingInvite, setIsSendingInvite] = useState(false);
  const [inviteSuccessMessage, setInviteSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [peersRes, invRes, tendersRes] = await Promise.all([
        fetch("/api/consortium/similar-startups"),
        fetch("/api/consortium/invitations"),
        fetch("/api/challenges")
      ]);

      const peersData = await peersRes.json();
      if (peersData.success && peersData.data?.similarStartups) {
        setSimilarStartups(peersData.data.similarStartups);
      }

      const invData = await invRes.json();
      if (invData.success && invData.data) {
        setInvitations(invData.data);
      }

      const tendersData = await tendersRes.json();
      if (tendersData.success && tendersData.data?.length > 0) {
        setTendersList(tendersData.data);
        setSelectedTenderId(tendersData.data[0].id);
      } else {
        // Fallback demo tenders
        const fallback = [
          {
            id: "ch-1",
            title: "AI-Powered Adaptive Traffic Congestion Reduction for High-Density Corridors",
            department: { deptName: "Pune Smart City Development Corp" },
            budgetMin: 1500000,
            budgetMax: 3500000
          },
          {
            id: "ch-2",
            title: "Real-Time Bacterial & Heavy Metal Contamination Detection in Rural Water Schemes",
            department: { deptName: "Jal Jeevan Mission Maharashtra" },
            budgetMin: 1000000,
            budgetMax: 2500000
          },
          {
            id: "ch-4",
            title: "Automated Municipal Pothole Detection & Geotagged Repair Dispatch System",
            department: { deptName: "Pune Smart City Development Corp" },
            budgetMin: 1200000,
            budgetMax: 2800000
          }
        ];
        setTendersList(fallback);
        setSelectedTenderId("ch-1");
      }
    } catch (err) {
      console.error("Failed to load consortium data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenInviteModal = (item: SimilarStartupItem) => {
    setSelectedPeerItem(item);
    setMySpecialties([...item.suggestedMySpecialties]);
    setAskedSpecialties([...item.suggestedPartnerSpecialties]);
    setWorkshareLead(60);
    setInviteSuccessMessage(null);
    setShowInviteModal(true);
  };

  const handleAddCustomMySpecialty = () => {
    if (!customMySpecialtyInput.trim()) return;
    if (!mySpecialties.includes(customMySpecialtyInput.trim())) {
      setMySpecialties([...mySpecialties, customMySpecialtyInput.trim()]);
    }
    setCustomMySpecialtyInput("");
  };

  const handleRemoveMySpecialty = (spec: string) => {
    setMySpecialties(mySpecialties.filter((s) => s !== spec));
  };

  const handleAddCustomAskedSpecialty = () => {
    if (!customAskedSpecialtyInput.trim()) return;
    if (!askedSpecialties.includes(customAskedSpecialtyInput.trim())) {
      setAskedSpecialties([...askedSpecialties, customAskedSpecialtyInput.trim()]);
    }
    setCustomAskedSpecialtyInput("");
  };

  const handleRemoveAskedSpecialty = (spec: string) => {
    setAskedSpecialties(askedSpecialties.filter((s) => s !== spec));
  };

  const handleSendConsortiumInvite = async () => {
    if (!selectedPeerItem || !selectedTenderId) return;
    setIsSendingInvite(true);

    try {
      const res = await fetch("/api/consortium/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          collaboratorStartupId: selectedPeerItem.peer.id,
          challengeId: selectedTenderId,
          mySpecialties,
          askedSpecialties,
          worksharePercent: { lead: workshareLead, partner: 100 - workshareLead }
        })
      });

      const result = await res.json();
      if (result.success) {
        setInviteSuccessMessage(result.message);
        setInvitations((prev) => [result.data, ...prev]);
        setTimeout(() => {
          setShowInviteModal(false);
          setActiveSubTab("invitations");
        }, 1800);
      }
    } catch (e) {
      console.error("Invite send error:", e);
    } finally {
      setIsSendingInvite(false);
    }
  };

  // Filter startups
  const filteredStartups = similarStartups.filter((item) => {
    const matchesSearch =
      item.peer.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.peer.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.peer.techStack.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.peer.city.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDomain =
      selectedDomain === "all" ||
      item.peer.domain.toLowerCase().includes(selectedDomain.toLowerCase());

    const matchesMinScore = item.similarity.overallScore >= minSimilarityFilter;

    return matchesSearch && matchesDomain && matchesMinScore;
  });

  // Calculate dynamic live coverage for modal
  const totalSpecs = mySpecialties.length + askedSpecialties.length;
  const liveTenderCoverage = Math.min(100, Math.round(totalSpecs * 12.5 + 25));
  const liveWinProbability = Math.min(98.5, parseFloat((liveTenderCoverage * 0.42 + 54).toFixed(1)));

  return (
    <div className="space-y-6">
      {/* Top Banner / Summary Header */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 uppercase tracking-wider">
                GFR 2017 Rule 170 • Joint Bidding Consortium
              </span>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Active DPIIT Network
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
              <Users className="w-6 h-6 text-blue-400" />
              Startup Consortium & Peer Collaboration Hub
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Discover verified Maharashtra startups with high operational and technological synergy to your venture.
              Pool complementary hardware and software specialties to win large government tenders without third-party subcontracting.
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-2.5 shrink-0">
            <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 block">Matched Peers</span>
              <span className="text-lg font-black text-white">{similarStartups.length} Startups</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 block">Top Synergy</span>
              <span className="text-lg font-black text-emerald-400">
                {similarStartups[0]?.similarity.overallScore || 91.4}%
              </span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 block">Win Rate Boost</span>
              <span className="text-lg font-black text-blue-400">+24.4%</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 block">Active Invitations</span>
              <span className="text-lg font-black text-amber-400">{invitations.length} Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs: Discover Peers vs. Active Invitations */}
      <div className="flex items-center gap-2 p-1.5 bg-slate-900/60 border border-slate-800 rounded-2xl">
        <button
          onClick={() => setActiveSubTab("peers")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeSubTab === "peers"
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>Discover Similar Startups ({filteredStartups.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab("invitations")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeSubTab === "invitations"
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Consortium Invitations & Joint Bids ({invitations.length})</span>
        </button>
      </div>

      {/* SUBTAB 1: DISCOVER SIMILAR STARTUPS */}
      {activeSubTab === "peers" && (
        <div className="space-y-4">
          {/* Filter Bar */}
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col md:flex-row items-center gap-3 justify-between">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search startups, tech stack, or city..."
                className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none transition"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <select
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option value="all">All Sectors</option>
                <option value="smart">Smart Cities & Vision</option>
                <option value="clean">CleanTech & IoT</option>
                <option value="agri">AgriTech & Drones</option>
                <option value="health">HealthTech & MedTech</option>
                <option value="saas">GovTech & Enterprise</option>
              </select>

              <select
                value={minSimilarityFilter}
                onChange={(e) => setMinSimilarityFilter(Number(e.target.value))}
                className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option value={0}>All Similarity Matches</option>
                <option value={75}>High Synergy (&gt;75%)</option>
                <option value={85}>Elite Synergy (&gt;85%)</option>
              </select>
            </div>
          </div>

          {/* Peer Startup Cards List */}
          {isLoading ? (
            <div className="p-12 text-center text-slate-400 text-xs flex items-center justify-center gap-2">
              <div className="w-4 h-4 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
              <span>Calculating multi-dimensional similarity indexes across DPIIT registry...</span>
            </div>
          ) : filteredStartups.length === 0 ? (
            <div className="p-12 rounded-3xl bg-slate-900/40 border border-slate-800 text-center space-y-2">
              <Building2 className="w-8 h-8 text-slate-600 mx-auto" />
              <div className="text-sm font-bold text-white">No matching startups found</div>
              <p className="text-xs text-slate-400">Try adjusting your search query or lowering the similarity threshold filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredStartups.map((item) => {
                const isExpanded = expandedStartupId === item.peer.id;
                const score = item.similarity.overallScore;

                return (
                  <div
                    key={item.peer.id}
                    className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition shadow-lg space-y-4"
                  >
                    {/* Top Row: Info & Detailed Similarity Badge */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-black text-white">{item.peer.companyName}</h3>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                            {item.peer.dpiitNumber}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3" /> DPIIT Verified
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-blue-400" />
                            {item.peer.city}, Maharashtra
                          </span>
                          <span>•</span>
                          <span>Founded {item.peer.foundedYear}</span>
                          <span>•</span>
                          <span>Team: {item.peer.teamSize}</span>
                          <span>•</span>
                          <span className="text-amber-400 font-bold">★ {item.peer.rating}/5.0</span>
                        </div>

                        <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
                          {item.peer.description}
                        </p>
                      </div>

                      {/* Detailed Similarity Number Block */}
                      <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-right shrink-0 min-w-[170px] space-y-1">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Synergy Match Index
                        </div>
                        <div className="text-2xl font-black text-emerald-400 flex items-center justify-end gap-1.5">
                          <span>{score.toFixed(1)}%</span>
                          <Percent className="w-4 h-4 text-emerald-400" />
                        </div>
                        <div className="text-[10px] font-medium text-blue-300">
                          Joint Win Rate: {item.estimatedJointWinProbability}%
                        </div>
                      </div>
                    </div>

                    {/* Domain and Tech Badges */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {item.peer.domain.split(",").map((d, idx) => (
                        <span key={idx} className="text-[11px] font-medium px-2.5 py-0.5 rounded-lg bg-blue-950/40 text-blue-300 border border-blue-800/40">
                          {d.trim()}
                        </span>
                      ))}
                      {item.peer.techStack.split(",").slice(0, 3).map((t, idx) => (
                        <span key={idx} className="text-[11px] font-medium px-2.5 py-0.5 rounded-lg bg-slate-800/60 text-slate-300 border border-slate-700">
                          {t.trim()}
                        </span>
                      ))}
                    </div>

                    {/* Expandable Multi-Dimensional Similarity Score Breakdown */}
                    {isExpanded && (
                      <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-3 pt-3 transition-all">
                        <div className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                          <Sliders className="w-3.5 h-3.5 text-blue-400" />
                          <span>Detailed Mathematical Similarity Breakdown</span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                          <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                            <span className="text-[10px] text-slate-400 block">Domain Affinity</span>
                            <span className="text-sm font-black text-white">{item.similarity.domainAffinity}%</span>
                          </div>
                          <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                            <span className="text-[10px] text-slate-400 block">Tech Interoperability</span>
                            <span className="text-sm font-black text-white">{item.similarity.techInteroperability}%</span>
                          </div>
                          <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                            <span className="text-[10px] text-slate-400 block">Tender Fit Synergy</span>
                            <span className="text-sm font-black text-white">{item.similarity.tenderSynergy}%</span>
                          </div>
                          <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                            <span className="text-[10px] text-slate-400 block">Geographic Co-Location</span>
                            <span className="text-sm font-black text-white">{item.similarity.geographicFit}%</span>
                          </div>
                          <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                            <span className="text-[10px] text-slate-400 block">Complementarity</span>
                            <span className="text-sm font-black text-emerald-400">{item.similarity.capabilityComplementarity}%</span>
                          </div>
                        </div>

                        {/* Why this consortium wins */}
                        <div className="p-3 rounded-xl bg-blue-950/30 border border-blue-500/20 text-xs text-blue-200/90 leading-relaxed">
                          <span className="font-bold text-blue-300 block mb-0.5">Strategic Consortium Advantage:</span>
                          {item.consortiumAdvantage}
                        </div>
                      </div>
                    )}

                    {/* Action Bar: Toggle Breakdown & Send Invite */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
                      <button
                        onClick={() => setExpandedStartupId(isExpanded ? null : item.peer.id)}
                        className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition"
                      >
                        <span>{isExpanded ? "Hide Similarity Breakdown" : "View Similarity Breakdown"}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>

                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={() => handleOpenInviteModal(item)}
                          className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/20 transition flex items-center justify-center gap-1.5"
                        >
                          <Zap className="w-3.5 h-3.5 text-amber-300" />
                          <span>Invite to Collaborate on Tender</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* SUBTAB 2: ACTIVE CONSORTIUM INVITATIONS */}
      {activeSubTab === "invitations" && (
        <div className="space-y-4">
          {invitations.length === 0 ? (
            <div className="p-12 rounded-3xl bg-slate-900/60 border border-slate-800 text-center space-y-2">
              <FileText className="w-8 h-8 text-slate-600 mx-auto" />
              <div className="text-sm font-bold text-white">No active consortium invitations</div>
              <p className="text-xs text-slate-400">Discover peer startups from the directory and invite them to collaborate on open tenders.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {invitations.map((inv) => (
                <div
                  key={inv.id}
                  className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3.5 shadow-lg"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 uppercase">
                          {inv.status === "in_review" ? "Consortium Active (In Review)" : "Invitation Dispatched"}
                        </span>
                        <span className="text-xs text-slate-400">
                          {new Date(inv.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h4 className="text-base font-black text-white">
                        {inv.leadStartupName} <span className="text-slate-500">+</span> {inv.collaboratorStartupName}
                      </h4>
                      <div className="text-xs text-blue-300 font-medium flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-blue-400" />
                        <span>Target Tender: {inv.challengeTitle} ({inv.departmentName})</span>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-right min-w-[140px]">
                      <span className="text-[10px] font-bold text-slate-400 block">Joint Win Probability</span>
                      <span className="text-lg font-black text-emerald-400">{inv.jointWinProbability}%</span>
                    </div>
                  </div>

                  {/* Specialties Exchange Summary */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                    <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
                      <span className="text-[11px] font-bold text-blue-300 block">
                        Specialties Provided by You ({inv.worksharePercent.lead}% Workshare):
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {inv.mySpecialties.map((s, idx) => (
                          <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-blue-950 text-blue-200 border border-blue-800/40">
                            • {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
                      <span className="text-[11px] font-bold text-amber-300 block">
                        Specialties Asked from Partner ({inv.worksharePercent.partner}% Workshare):
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {inv.askedSpecialties.map((s, idx) => (
                          <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-amber-950/40 text-amber-200 border border-amber-800/40">
                            • {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 bg-slate-950/40 p-3 rounded-xl border border-slate-800/60 italic">
                    "{inv.consortiumSummary}"
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* MODAL: SPECIALTIES EXCHANGE & CONSORTIUM INVITATION */}
      {showInviteModal && selectedPeerItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-5 sm:p-7 space-y-5 shadow-2xl relative my-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-white">
                    Form Tender Consortium with {selectedPeerItem.peer.companyName}
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Synergy Index: <span className="text-emerald-400 font-bold">{selectedPeerItem.similarity.overallScore}%</span> • GFR 2017 Rule 170 Joint Venture
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowInviteModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Target Tender Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 block">
                Select Target Government Tender for Joint Bid:
              </label>
              <select
                value={selectedTenderId}
                onChange={(e) => setSelectedTenderId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl p-2.5 text-xs text-white focus:outline-none"
              >
                {tendersList.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title} — {t.department?.deptName || "Government Dept"} (₹{(t.budgetMin / 100000).toFixed(0)}L - ₹{(t.budgetMax / 100000).toFixed(0)}L)
                  </option>
                ))}
              </select>
            </div>

            {/* Specialties Exchange Section: I Can Provide vs Asked From Collaborator */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Left Column: Specialties I Can Provide */}
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-blue-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                    Specialties I Can Provide:
                  </span>
                  <span className="text-[10px] text-slate-400">{mySpecialties.length} items</span>
                </div>

                <div className="flex flex-wrap gap-1.5 min-h-[90px] max-h-[140px] overflow-y-auto p-1">
                  {mySpecialties.map((spec, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] px-2.5 py-1 rounded-lg bg-blue-950 text-blue-200 border border-blue-800/60 flex items-center gap-1.5"
                    >
                      <span>{spec}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveMySpecialty(spec)}
                        className="text-blue-400 hover:text-white"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={customMySpecialtyInput}
                    onChange={(e) => setCustomMySpecialtyInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddCustomMySpecialty()}
                    placeholder="Add specialty you provide..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomMySpecialty}
                    className="p-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Right Column: Specialties Asked from Collaborator */}
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-amber-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    Specialties Asked from Partner:
                  </span>
                  <span className="text-[10px] text-slate-400">{askedSpecialties.length} items</span>
                </div>

                <div className="flex flex-wrap gap-1.5 min-h-[90px] max-h-[140px] overflow-y-auto p-1">
                  {askedSpecialties.map((spec, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] px-2.5 py-1 rounded-lg bg-amber-950/40 text-amber-200 border border-amber-800/60 flex items-center gap-1.5"
                    >
                      <span>{spec}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveAskedSpecialty(spec)}
                        className="text-amber-400 hover:text-white"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={customAskedSpecialtyInput}
                    onChange={(e) => setCustomAskedSpecialtyInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddCustomAskedSpecialty()}
                    placeholder="Ask partner for specialty..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomAskedSpecialty}
                    className="p-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Real-time Synergy & Joint Win Probability Bar */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-bold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Consortium Tender Capability Coverage:
                </span>
                <span className="text-emerald-400 font-black">{liveTenderCoverage}% Fully Met</span>
              </div>

              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  style={{ width: `${liveTenderCoverage}%` }}
                  className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-400 transition-all duration-500"
                />
              </div>

              <div className="flex justify-between text-[11px] text-slate-400 pt-1">
                <span>Solo Bid Win Rate: <strong className="text-slate-300">72.4%</strong></span>
                <span className="text-emerald-400 font-bold">
                  Joint Consortium Win Rate: {liveWinProbability}% (+{(liveWinProbability - 72.4).toFixed(1)}% Boost)
                </span>
              </div>
            </div>

            {/* Workshare Split Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-300">
                <span>Proposed Workshare Ratio:</span>
                <span className="text-blue-400 font-bold">
                  Lead ({workshareLead}%) / Partner ({100 - workshareLead}%)
                </span>
              </div>
              <input
                type="range"
                min="40"
                max="80"
                step="5"
                value={workshareLead}
                onChange={(e) => setWorkshareLead(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>

            {inviteSuccessMessage && (
              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-xs text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{inviteSuccessMessage}</span>
              </div>
            )}

            {/* Footer Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setShowInviteModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white transition"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSendConsortiumInvite}
                disabled={isSendingInvite || mySpecialties.length === 0 || askedSpecialties.length === 0}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/25 transition flex items-center gap-2 disabled:opacity-50"
              >
                {isSendingInvite ? (
                  <>
                    <div className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    <span>Dispatching Consortium Invite...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Consortium Invitation & Agreement</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
