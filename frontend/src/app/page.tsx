import Link from 'next/link';
import { ArrowRight, ShieldCheck, Zap, Rocket, Search, Globe, ChevronRight } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-700">GovProcure</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
            <Link href="#features" className="hover:text-blue-600 transition-colors">Features</Link>
            <Link href="#process" className="hover:text-blue-600 transition-colors">How it Works</Link>
            <Link href="/marketplace" className="hover:text-blue-600 transition-colors">Marketplace</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-blue-600">Log in</Link>
            <Link href="/register" className="text-sm font-medium px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all shadow-sm">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
          <div className="absolute top-0 -translate-y-12 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-400/20 blur-[120px] rounded-full pointer-events-none"></div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-medium mb-4 animate-fade-in">
                <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
                Official SIH 2026 Solution for PS-136
              </div>
              
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                Innovation Meets <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Governance.</span>
              </h1>
              
              <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                A unified digital platform bridging the gap between Government Departments and DPIIT-recognized startups. Discover, pilot, and scale innovative solutions with full GFR compliance.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link href="/marketplace" className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-900/20">
                  Explore Challenges <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/register/startup" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-full font-medium hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                  Register as Startup
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* The 4-Step Process Section */}
        <section id="process" className="py-24 bg-white border-y border-slate-100">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">The Complete Procurement Cycle</h2>
              <p className="text-slate-500 max-w-2xl mx-auto">End-to-end management from discovery to statewide scaling.</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { title: "Identify", desc: "AI-powered semantic matching connects govt challenges with startup solutions.", icon: Search, color: "text-blue-500", bg: "bg-blue-50" },
                { title: "Pilot", desc: "Run controlled sandboxed evaluations with KPI tracking and auto-generated reports.", icon: Zap, color: "text-amber-500", bg: "bg-amber-50" },
                { title: "Procure", desc: "GFR compliant workflow engine with built-in DPIIT exemptions (EMD waiver).", icon: ShieldCheck, color: "text-green-500", bg: "bg-green-50" },
                { title: "Scale", desc: "One-click replication allows successful pilots to be adopted by other districts.", icon: Globe, color: "text-purple-500", bg: "bg-purple-50" }
              ].map((step, i) => (
                <div key={i} className="relative p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-md transition-all group">
                  <div className={`w-12 h-12 rounded-2xl ${step.bg} ${step.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <step.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{i+1}. {step.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live Challenges Preview (Fake Data) */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Live Government Challenges</h2>
                <p className="text-slate-500">Apply to solve high-impact problems across Maharashtra.</p>
              </div>
              <Link href="/marketplace" className="hidden sm:flex items-center gap-1 text-blue-600 font-medium hover:text-blue-700">
                View all <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "AI-Powered Traffic Optimization", dept: "Transport Dept, Pune", budget: "₹15L - 25L", deadline: "12 Days left", tags: ["AI/ML", "IoT"] },
                { title: "Blockchain Land Registry", dept: "Revenue Dept, Mumbai", budget: "₹30L - 50L", deadline: "5 Days left", tags: ["Web3", "Security"] },
                { title: "Drone-based Crop Surveillance", dept: "Agriculture Dept, Nagpur", budget: "₹10L - 15L", deadline: "18 Days left", tags: ["Drones", "AgriTech"] },
              ].map((challenge, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all cursor-pointer group">
                  <div className="flex gap-2 mb-4">
                    {challenge.tags.map(tag => (
                      <span key={tag} className="text-xs font-semibold px-2 py-1 bg-slate-100 text-slate-600 rounded-md">{tag}</span>
                    ))}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{challenge.title}</h3>
                  <p className="text-sm text-slate-500 mb-6 flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4" /> {challenge.dept}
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
               <Link href="/marketplace" className="inline-flex items-center gap-1 text-blue-600 font-medium hover:text-blue-700">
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
            <ShieldCheck className="h-6 w-6 text-blue-500" />
            <span className="text-lg font-bold text-white">GovProcure</span>
          </div>
          <p className="text-sm">Built for SIH 2026. Made with ❤️ by your team.</p>
        </div>
      </footer>
    </div>
  );
}
