// Pilots List Page — GovProcure (PILOT module)
// List of all pilots (filtered by role: startup sees theirs, dept sees theirs)
// TODO: Implement pilot listing with status filters and kanban view option

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pilots",
  description: "Track and manage pilot programs on GovProcure",
};

export default function PilotsPage() {
  return (
    <div>
      {/* TODO: Pilot status filter tabs (All, Active, Completed, Pending Evaluation) */}
      {/* TODO: View toggle (List / Kanban board) */}
      {/* TODO: Pilot cards with progress bar, KPI summary, timeline */}
      {/* TODO: "Initiate New Pilot" button (dept only) */}
      {/* TODO: Sort by (Start Date, End Date, Status) */}
    </div>
  );
}
