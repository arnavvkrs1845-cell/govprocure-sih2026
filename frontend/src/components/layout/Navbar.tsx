"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, List, X } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Features", href: "#how-it-works" },
  { label: "Marketplace", href: "#marketplace" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white border-b border-slate-100"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-french-blue">
              <ShieldCheck weight="fill" className="h-4 w-4 text-white" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-french-blue">
              startup.sarthi
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 md:flex">
            <a
              href="/"
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-french-blue hover:bg-slate-50 transition"
            >
              Home
            </a>
            <a
              href="/dashboard/department"
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-french-blue hover:bg-slate-50 transition"
            >
              Government Portal
            </a>
            <a
              href="/dashboard/startup"
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-french-blue hover:bg-slate-50 transition"
            >
              Startup Portal
            </a>
          </div>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href="/login"
              className="text-sm font-medium text-slate-700 hover:text-french-blue transition px-3 py-1.5"
            >
              Sign In
            </a>
            <a
              href="/register/startup"
              className="rounded-full bg-french-blue px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-french-blue-600 transition"
            >
              Register Startup
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <X weight="bold" className="h-5 w-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <List weight="bold" className="h-5 w-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 z-40 bg-black/20 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-0 top-16 z-50 border-b border-slate-100 bg-white md:hidden"
            >
              <div className="flex flex-col px-6 py-4">
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="rounded-lg px-4 py-3 text-left text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-french-blue"
                  >
                    {link.label}
                  </button>
                ))}
                <a
                  href="/dashboard/startup"
                  className="rounded-lg px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-french-blue"
                >
                  Startup Portal & AI
                </a>
                <a
                  href="/dashboard/department"
                  className="rounded-lg px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-french-blue"
                >
                  Government Portal
                </a>
                <div className="my-2 h-px bg-slate-100" />
                <a
                  href="/login"
                  className="rounded-lg px-4 py-3 text-left text-sm font-medium text-slate-600"
                >
                  Sign in
                </a>
                <a
                  href="/register/startup"
                  className="mt-1 rounded-full bg-french-blue px-5 py-3 text-center text-sm font-semibold text-white"
                >
                  Get started
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
