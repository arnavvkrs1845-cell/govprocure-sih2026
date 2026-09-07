// Startup Registration Page — GovProcure
// Multi-step registration for DPIIT-recognized startups
// TODO: Implement multi-step form (Company Info → DPIIT Verification → Solution Details → Review)

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register as Startup",
  description: "Register your DPIIT-recognized startup on GovProcure",
};

export default function StartupRegisterPage() {
  return (
    <div>
      {/* TODO: Step 1 — Company Information (name, founded, team size, domain) */}
      {/* TODO: Step 2 — DPIIT Verification (DPIIT number, certificate upload) */}
      {/* TODO: Step 3 — Solution Details (description, tech stack, demo URL) */}
      {/* TODO: Step 4 — Review & Submit */}
      {/* TODO: Progress indicator */}
    </div>
  );
}
