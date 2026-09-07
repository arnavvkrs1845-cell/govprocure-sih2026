// Shared TypeScript Types — GovProcure
// Type definitions shared between frontend components
// TODO: Implement all type definitions as modules are built

// ---- User Types ----
export type UserRole = "startup" | "department" | "admin" | "evaluator" | "finance" | "auditor";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  verified: boolean;
  createdAt: string;
  updatedAt: string;
}

// ---- Startup Types ----
export interface Startup {
  id: string;
  userId: string;
  companyName: string;
  dpiitNumber: string;
  domain: string[];
  description: string;
  teamSize: number;
  foundedYear: number;
  website?: string;
  verified: boolean;
  rating: number;
  solutions: Solution[];
}

export interface Solution {
  id: string;
  startupId: string;
  title: string;
  description: string;
  domainTags: string[];
  techStack: string[];
  pricingModel: "subscription" | "one-time" | "usage-based" | "custom";
  priceRange?: string;
  demoUrl?: string;
  status: "active" | "inactive" | "under-review";
}

// ---- Department Types ----
export interface Department {
  id: string;
  userId: string;
  deptName: string;
  ministry: string;
  district: string;
  budgetCode?: string;
  contactInfo: string;
}

export interface Challenge {
  id: string;
  departmentId: string;
  title: string;
  description: string;
  domain: string;
  budgetRange: { min: number; max: number };
  deadline: string;
  status: "open" | "evaluating" | "pilot-phase" | "closed";
  applicationsCount: number;
}

// ---- Pilot Types ----
export interface Pilot {
  id: string;
  applicationId: string;
  startupId: string;
  departmentId: string;
  startDate: string;
  endDate: string;
  kpis: KPI[];
  milestones: Milestone[];
  status: "proposed" | "active" | "evaluation" | "completed" | "failed";
  evaluationScore?: number;
}

export interface KPI {
  id: string;
  name: string;
  target: number;
  current: number;
  unit: string;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: "pending" | "in-progress" | "completed";
  evidence?: string;
}

// ---- Procurement Types ----
export type ProcurementStage = "rfp" | "evaluation" | "negotiation" | "award" | "contract" | "completed";

export interface Procurement {
  id: string;
  pilotId: string;
  contractValue: number;
  stage: ProcurementStage;
  documents: Document[];
  blockchainHash?: string;
  paymentStatus: "pending" | "partial" | "completed";
  gfrCompliant: boolean;
  createdAt: string;
}

export interface Document {
  id: string;
  name: string;
  type: "rfp" | "proposal" | "contract" | "certificate" | "report";
  url: string;
  uploadedAt: string;
}

// ---- Application Types ----
export interface Application {
  id: string;
  startupId: string;
  challengeId: string;
  proposal: string;
  status: "submitted" | "shortlisted" | "rejected" | "pilot-initiated";
  score?: number;
  submittedAt: string;
}

// ---- Analytics Types ----
export interface DashboardStats {
  totalStartups: number;
  totalDepartments: number;
  activePilots: number;
  totalProcurementValue: number;
  pilotSuccessRate: number;
  avgTimeToProcure: number;
}

// ---- API Response Types ----
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
