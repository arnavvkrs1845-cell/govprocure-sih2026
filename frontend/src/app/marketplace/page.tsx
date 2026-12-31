"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  TrendingUp, 
  TrendingDown, 
  Search, 
  Filter, 
  Briefcase, 
  Activity, 
  Building2, 
  Cpu, 
  Leaf, 
  Stethoscope, 
  Landmark,
  ArrowLeft,
  ChevronRight,
  ShieldCheck
} from "lucide-react";

// Mock data for market sector statistics
const marketStats = [
  { id: 1, sector: "GovTech Solutions", growth: "+14.5%", trend: "up", volume: "₹4.2B", icon: Landmark, color: "text-blue-600", bg: "bg-blue-100" },
  { id: 2, sector: "AI & Machine Learning", growth: "+28.3%", trend: "up", volume: "₹12.8B", icon: Cpu, color: "text-indigo-600", bg: "bg-indigo-100" },
  { id: 3, sector: "Smart Infrastructure", growth: "+9.7%", trend: "up", volume: "₹15.2B", icon: Building2, color: "text-amber-600", bg: "bg-amber-100" },
  { id: 4, sector: "Green Energy & Tech", growth: "+18.2%", trend: "up", volume: "₹8.5B", icon: Leaf, color: "text-emerald-600", bg: "bg-emerald-100" },
  { id: 5, sector: "Healthcare Tech", growth: "-2.1%", trend: "down", volume: "₹5.1B", icon: Stethoscope, color: "text-rose-600", bg: "bg-rose-100" },
  { id: 6, sector: "EdTech Platforms", growth: "-5.4%", trend: "down", volume: "₹3.4B", icon: Briefcase, color: "text-red-600", bg: "bg-red-100" },
];

// Mock data for challenges/solutions
const challenges = [
  { id: 1, title: "AI-Powered Traffic Optimization", dept: "Transport Dept, Pune", budget: "₹15L - 25L", deadline: "12 Days left", tags: ["AI/ML", "IoT"], type: "challenge" },
  { id: 2, title: "Blockchain Land Registry System", dept: "Revenue Dept, Mumbai", budget: "₹30L - 50L", deadline: "5 Days left", tags: ["Web3", "Security"], type: "challenge" },
  { id: 3, title: "Smart Drone Crop Surveillance", dept: "Agriculture Dept, Nagpur", budget: "₹10L - 15L", deadline: "18 Days left", tags: ["Drones", "AgriTech"], type: "challenge" },
  { id: 4, title: "Automated Water Quality Monitoring", dept: "Water Board, Nashik", budget: "₹8L - 12L", deadline: "22 Days left", tags: ["IoT", "Sensors"], type: "challenge" },
];

export default function MarketplacePage(props?: any) {
  const hideHeader = props?.hideHeader ?? false;
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"challenges" | "solutions">("challenges");

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Header */}
      {!hideHeader && (
        <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="text-slate-500 hover:text-slate-700 transition-colors">
                <ArrowLeft className="h-5 w-5" />
              </Link>
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <span className="text-lg font-bold text-slate-900">
                  startup<span className="text-blue-600">.</span>sarthi Marketplace
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="text-sm font-medium text-slate-600 hover:text-slate-900">Sign In</button>
              <button className="text-sm font-semibold px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
                Post a Challenge
              </button>
            </div>
          </div>
        </header>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Market Statistics Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Activity className="h-6 w-6 text-blue-600" />
                Sector Market Statistics
              </h2>
              <p className="text-sm text-slate-500 mt-1">Current growth, stock trends, and volume across startup sectors</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {marketStats.map((stat) => (
              <div key={stat.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div className={`flex items-center gap-1 text-sm font-bold px-2.5 py-1 rounded-full ${stat.trend === 'up' ? 'text-emerald-700 bg-emerald-100' : 'text-rose-700 bg-rose-100'}`}>
                    {stat.trend === 'up' ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                    {stat.growth}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-lg">{stat.sector}</h3>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-slate-500">Market Volume</span>
                    <span className="font-bold text-slate-700">{stat.volume}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Search & Tabs Section */}
        <section className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm sticky top-20 z-30">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Tabs */}
            <div className="flex bg-slate-100 p-1 rounded-xl w-full md:w-auto">
              <button 
                onClick={() => setActiveTab("challenges")}
                className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'challenges' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Government Challenges
              </button>
              <button 
                onClick={() => setActiveTab("solutions")}
                className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'solutions' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Startup Solutions
              </button>
            </div>

            {/* Search */}
            <div className="flex gap-2 w-full md:w-auto md:flex-1 md:max-w-md">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder={`Search ${activeTab}...`} 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
              <button className="p-2 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors">
                <Filter className="h-5 w-5" />
              </button>
            </div>
          </div>
        </section>

        {/* Listings Grid */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {challenges.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase())).map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between">
                <div>
                  <div className="flex gap-2 mb-4">
                    {item.tags.map((tag) => (
                      <span key={tag} className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-500 mb-6 flex items-center gap-2 font-medium">
                    <Building2 className="h-4 w-4 text-slate-400" /> {item.dept}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-5 border-t border-slate-100">
                  <div>
                    <p className="text-xs text-slate-400 mb-0.5">Budget Allocation</p>
                    <p className="font-semibold text-slate-900">{item.budget}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400 mb-0.5">Deadline</p>
                    <p className="font-semibold text-amber-600">{item.deadline}</p>
                  </div>
                  <button className="h-10 w-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {challenges.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
            <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 border-dashed">
              <Search className="h-10 w-10 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-1">No results found</h3>
              <p className="text-slate-500">Try adjusting your search criteria</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
