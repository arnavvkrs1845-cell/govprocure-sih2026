// Pilot Detail Page — GovProcure
// Detailed view of a single pilot with milestones, KPIs, evaluation
// TODO: Implement pilot detail with timeline, milestone tracker, evaluation form

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pilot Details",
  description: "View pilot progress, milestones, and evaluation on GovProcure",
};

export default function PilotDetailPage({ params }: { params: { id: string } }) {
  return (
    <div>
      {/* TODO: Pilot header (title, startup name, dept name, status badge) */}
      {/* TODO: Timeline visualization (start → milestones → end) */}
      {/* TODO: KPI tracking cards with progress indicators */}
      {/* TODO: Milestone checklist with evidence uploads */}
      {/* TODO: Communication thread between startup and dept */}
      {/* TODO: Evaluation form (for evaluators — weighted scoring matrix) */}
      {/* TODO: Pilot report download button */}
      {/* TODO: "Convert to Procurement" button (on successful completion) */}
    </div>
  );
}
