"use client";

import {
  ShieldCheck,
  GithubLogo,
  LinkedinLogo,
  TwitterLogo,
} from "@phosphor-icons/react";

const footerColumns = [
  {
    title: "Platform",
    links: [
      { label: "Marketplace", href: "#marketplace" },
      { label: "Challenges", href: "#marketplace" },
      { label: "Startups", href: "/register/startup" },
    ],
  },
  {
    title: "Government",
    links: [
      { label: "Departments", href: "#" },
      { label: "Dashboard", href: "#" },
      { label: "Compliance", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "API Docs", href: "#" },
      { label: "Support", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
] as const;

const socialLinks = [
  { label: "GitHub", href: "#github", icon: GithubLogo },
  { label: "LinkedIn", href: "#linkedin", icon: LinkedinLogo },
  { label: "Twitter", href: "#twitter", icon: TwitterLogo },
] as const;

export default function Footer() {
  return (
    <footer className="bg-french-blue-900">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <a href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                <ShieldCheck weight="fill" className="h-4 w-4 text-white" />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                startup.sarthi
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-glaucous-300/70">
              Public procurement infrastructure for India&apos;s digital future.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-glaucous-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <social.icon weight="bold" className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-glaucous-400">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-glaucous-300/60 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 sm:flex-row">
          <p className="text-xs text-glaucous-400/50">
            &copy; {new Date().getFullYear()} GovProcure
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#privacy"
              className="text-xs text-glaucous-400/50 transition-colors hover:text-glaucous-300"
            >
              Privacy
            </a>
            <a
              href="#terms"
              className="text-xs text-glaucous-400/50 transition-colors hover:text-glaucous-300"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
