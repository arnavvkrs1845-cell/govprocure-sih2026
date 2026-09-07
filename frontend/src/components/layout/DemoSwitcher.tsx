"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";

export default function DemoSwitcher() {
  const pathname = usePathname();

  const links = [
    { label: "Landing", href: "/", icon: "🏠" },
    { label: "Govt Portal", href: "/dashboard/department", icon: "🏛️" },
    { label: "Startup Portal", href: "/dashboard/startup", icon: "🚀" },
    { label: "Dual Login", href: "/login", icon: "🔐" },
  ];

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1.5 p-1.5 bg-slate-900/90 text-white rounded-full border border-slate-700/80 backdrop-blur-xl shadow-2xl shadow-black/50">
        <div className="hidden sm:flex items-center gap-1 pl-3 pr-2 py-1 text-xs font-bold text-amber-400 border-r border-slate-700">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>Quick Switch:</span>
        </div>

        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                isActive
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20 scale-105"
                  : "text-slate-300 hover:text-white hover:bg-slate-800"
              }`}
            >
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
