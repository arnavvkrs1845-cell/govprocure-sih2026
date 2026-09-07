// API Client — GovProcure
// Centralized Axios instance with interceptors for auth, error handling, and base URL
// TODO: Implement request/response interceptors, token refresh logic

import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// TODO: Request interceptor — Attach JWT token from store
// apiClient.interceptors.request.use(...)

// TODO: Response interceptor — Handle 401 (token refresh), 403, 500 errors
// apiClient.interceptors.response.use(...)

// TODO: Export typed API functions per module
// export const authApi = { login, register, refreshToken, verifyDPIIT }
// export const startupApi = { getProfile, updateProfile, listSolutions }
// export const departmentApi = { getChallenges, postChallenge }
// export const marketplaceApi = { search, getMatches, getRecommendations }
// export const pilotApi = { create, getById, updateMilestone, evaluate }
// export const procurementApi = { initiate, getById, advanceStage, getAuditTrail }
// export const analyticsApi = { getDashboard, getHeatmap, exportReport }
