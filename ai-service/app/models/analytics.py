# Analytics Model Schemas — GovProcure AI
# Schemas for district heatmap, technology trends, and pilot success prediction

from typing import List, Optional, Dict
from pydantic import BaseModel, Field


class DistrictHeatmapItem(BaseModel):
    district: str
    division: str  # e.g. "Pune", "Konkan", "Nagpur", "Amravati", "Nashik", "Chhatrapati Sambhajinagar"
    total_pilots: int
    active_startups: int
    procurement_value_inr: float
    adoption_score: float  # 0 to 100
    top_domains: List[str]


class TrendCategoryItem(BaseModel):
    domain: str
    challenge_count: int
    solution_count: int
    growth_rate_pct: float
    average_budget_inr: float
    top_technologies: List[str]


class PilotPredictionRequest(BaseModel):
    startup_team_size: int = Field(..., ge=1)
    startup_founded_year: int = Field(..., ge=1990)
    startup_is_dpiit_verified: bool = True
    startup_prior_pilots_completed: int = 0
    match_score: float = Field(..., ge=0.0, le=100.0)
    pilot_duration_months: int = Field(..., ge=1, le=24)
    budget_inr: float = Field(..., ge=0.0)
    domain: str


class PilotPredictionResponse(BaseModel):
    success_probability_pct: float  # 0 to 100%
    risk_level: str  # "Low", "Moderate", "Elevated"
    key_success_factors: List[str]
    risk_mitigation_recommendations: List[str]


class HeatmapResponse(BaseModel):
    state: str = "Maharashtra"
    total_districts: int
    top_performing_districts: List[str]
    districts: List[DistrictHeatmapItem]


class TrendsResponse(BaseModel):
    total_challenges_analyzed: int
    total_solutions_analyzed: int
    trending_domains: List[TrendCategoryItem]


