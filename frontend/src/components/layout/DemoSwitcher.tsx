"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Landmark, Rocket, Lock, Layers, UserPlus } from "lucide-react";

export default function DemoSwitcher() {
  const pathname = usePathname();

  const links = [
    { label: "Home", href: "/", icon: Home },
    { label: "Register Startup", href: "/register/startup", icon: UserPlus },
    { label: "Govt Portal", href: "/dashboard/department", icon: Landmark },
    { label: "Startup Portal", href: "/dashboard/startup", icon: Rocket },
    { label: "Sign In", href: "/login", icon: Lock },
  ];

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1.5 p-1.5 bg-slate-900/95 text-white rounded-full border border-slate-700/80 backdrop-blur-xl shadow-2xl shadow-black/60">
        <div className="hidden sm:flex items-center gap-1.5 pl-3 pr-2.5 py-1 text-xs font-semibold text-slate-400 border-r border-slate-700">
          <Layers className="w-3.5 h-3.5 text-blue-400" />
          <span>Quick Switch:</span>
        </div>

        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                isActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                  : "text-slate-300 hover:text-white hover:bg-slate-800"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
