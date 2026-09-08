import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "startup.sarthi — Innovation Meets Governance",
    template: "%s | startup.sarthi",
  },
  description:
    "Startup-friendly public procurement platform enabling government departments to identify, pilot, procure, and scale innovative solutions from eligible startups.",
  keywords: [
    "startup.sarthi",
    "public procurement",
    "startups",
    "government",
    "Maharashtra",
    "SIH 2026",
    "innovation",
    "DPIIT",
    "GeM",
  ],
};

import DemoSwitcher from "@/components/layout/DemoSwitcher";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased bg-bright-snow text-french-blue">
        <main className="flex-1">{children}</main>
        <DemoSwitcher />
      </body>
    </html>
  );
}
