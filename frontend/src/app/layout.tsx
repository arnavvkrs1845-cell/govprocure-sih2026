// Root Layout — GovProcure
// This is the top-level layout that wraps every page.
// TODO: Add providers (React Query, Theme, Auth), global nav, footer

import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "GovProcure — Innovation Meets Governance",
    template: "%s | GovProcure",
  },
  description:
    "Startup-friendly public procurement platform enabling government departments to identify, pilot, procure, and scale innovative solutions from eligible startups.",
  keywords: [
    "GovProcure",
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // TODO: Wrap with ThemeProvider, QueryClientProvider, AuthProvider
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased">
        {/* TODO: <Navbar /> */}
        <main className="flex-1">{children}</main>
        {/* TODO: <Footer /> */}
        {/* TODO: <Toaster /> for notifications */}
      </body>
    </html>
  );
}
