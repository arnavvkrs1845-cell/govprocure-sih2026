// Constants — GovProcure
// Application-wide constants and configuration values

export const APP_NAME = "GovProcure";
export const APP_TAGLINE = "Innovation Meets Governance";

// User Roles
export const USER_ROLES = {
  STARTUP: "startup",
  DEPARTMENT: "department",
  ADMIN: "admin",
  EVALUATOR: "evaluator",
  FINANCE: "finance",
  AUDITOR: "auditor",
} as const;

// Procurement Stages
export const PROCUREMENT_STAGES = {
  RFP: "rfp",
  EVALUATION: "evaluation",
  NEGOTIATION: "negotiation",
  AWARD: "award",
  CONTRACT: "contract",
  COMPLETED: "completed",
} as const;

// Pilot Statuses
export const PILOT_STATUSES = {
  PROPOSED: "proposed",
  ACTIVE: "active",
  EVALUATION: "evaluation",
  COMPLETED: "completed",
  FAILED: "failed",
} as const;

// Solution Domains (Maharashtra-focused)
export const SOLUTION_DOMAINS = [
  "Healthcare",
  "Education",
  "Agriculture",
  "Transport",
  "Smart Cities",
  "Water & Sanitation",
  "Energy & Environment",
  "Public Safety",
  "Financial Inclusion",
  "Digital Governance",
  "Skill Development",
  "Tourism & Culture",
  "Rural Development",
  "Urban Planning",
  "Disaster Management",
] as const;

// Maharashtra Districts
export const MAHARASHTRA_DISTRICTS = [
  "Mumbai City", "Mumbai Suburban", "Thane", "Palghar", "Raigad", "Ratnagiri", "Sindhudurg",
  "Pune", "Satara", "Sangli", "Solapur", "Kolhapur",
  "Nashik", "Dhule", "Nandurbar", "Jalgaon", "Ahmednagar",
  "Aurangabad", "Jalna", "Beed", "Latur", "Osmanabad", "Nanded", "Parbhani", "Hingoli",
  "Nagpur", "Wardha", "Bhandara", "Gondia", "Chandrapur", "Gadchiroli",
  "Amravati", "Akola", "Washim", "Buldhana", "Yavatmal",
] as const;

// API endpoints
export const API_ROUTES = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    REFRESH: "/auth/refresh",
    VERIFY_DPIIT: "/auth/verify-dpiit",
  },
  STARTUPS: "/startups",
  DEPARTMENTS: "/departments",
  CHALLENGES: "/challenges",
  MARKETPLACE: "/marketplace",
  PILOTS: "/pilots",
  PROCUREMENT: "/procurement",
  ANALYTICS: "/analytics",
} as const;
