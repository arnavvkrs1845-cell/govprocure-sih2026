// Marketplace Store — GovProcure
// Zustand store for marketplace search, filters, and AI matching state

import { create } from "zustand";

export interface SearchFilters {
  query: string;
  domain: string;
  district: string;
  budgetMax: number;
  minMatchScore: number;
  view: "challenges" | "solutions";
  sortBy: "relevance" | "date" | "budget";
}

export interface AiMatchScore {
  score: number;
  matchTier: string;
  explanation: string;
  semanticSimilarity: number;
  domainAlignment: number;
  budgetCompatibility: number;
  techAlignment: number;
}

export interface MarketplaceState {
  filters: SearchFilters;
  aiMatches: Record<string, AiMatchScore>;
  isLoading: boolean;
  selectedChallengeId: string | null;

  setFilters: (filters: Partial<SearchFilters>) => void;
  setAiMatch: (solutionId: string, match: AiMatchScore) => void;
  setSelectedChallenge: (challengeId: string | null) => void;
  resetFilters: () => void;
}

const defaultFilters: SearchFilters = {
  query: "",
  domain: "",
  district: "",
  budgetMax: 5000000,
  minMatchScore: 40,
  view: "challenges",
  sortBy: "relevance",
};

export const useMarketplaceStore = create<MarketplaceState>((set) => ({
  filters: defaultFilters,
  aiMatches: {},
  isLoading: false,
  selectedChallengeId: null,

  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),

  setAiMatch: (solutionId, match) =>
    set((state) => ({
      aiMatches: { ...state.aiMatches, [solutionId]: match },
    })),

  setSelectedChallenge: (challengeId) =>
    set({ selectedChallengeId: challengeId }),

  resetFilters: () =>
    set({ filters: defaultFilters, aiMatches: {}, selectedChallengeId: null }),
}));

