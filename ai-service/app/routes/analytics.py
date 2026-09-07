# Analytics Routes — FastAPI router for analytics and intelligence endpoints
# GovProcure AI Service

from typing import List
from fastapi import APIRouter
from ..models.analytics import (
    HeatmapResponse,
    DistrictHeatmapItem,
    TrendsResponse,
    TrendCategoryItem,
    PilotPredictionRequest,
    PilotPredictionResponse,
)

router = APIRouter()

# Maharashtra District Baseline Data
MAHARASHTRA_DISTRICT_DATA = [
    DistrictHeatmapItem(
        district="Pune",
        division="Pune",
        total_pilots=34,
        active_startups=128,
        procurement_value_inr=18500000.0,
        adoption_score=94.5,
        top_domains=["Smart Mobility", "IoT", "CleanTech"],
    ),
    DistrictHeatmapItem(
        district="Mumbai Suburban",
        division="Konkan",
        total_pilots=42,
        active_startups=210,
        procurement_value_inr=32000000.0,
        adoption_score=96.0,
        top_domains=["FinTech", "HealthTech", "GovTech"],
    ),
    DistrictHeatmapItem(
        district="Nagpur",
        division="Nagpur",
        total_pilots=18,
        active_startups=64,
        procurement_value_inr=9200000.0,
        adoption_score=78.2,
        top_domains=["AgriTech", "Drones", "Logistics"],
    ),
    DistrictHeatmapItem(
        district="Nashik",
        division="Nashik",
        total_pilots=14,
        active_startups=45,
        procurement_value_inr=6800000.0,
        adoption_score=72.0,
        top_domains=["AgriTech", "Solar & Energy", "Horticulture"],
    ),
    DistrictHeatmapItem(
        district="Chhatrapati Sambhajinagar",
        division="Chhatrapati Sambhajinagar",
        total_pilots=11,
        active_startups=38,
        procurement_value_inr=5400000.0,
        adoption_score=68.5,
        top_domains=["Water Tech", "Manufacturing", "AgriTech"],
    ),
    DistrictHeatmapItem(
        district="Thane",
        division="Konkan",
        total_pilots=22,
        active_startups=88,
        procurement_value_inr=12500000.0,
        adoption_score=84.0,
        top_domains=["Waste Management", "Healthcare", "IoT"],
    ),
    DistrictHeatmapItem(
        district="Kolhapur",
        division="Pune",
        total_pilots=9,
        active_startups=29,
        procurement_value_inr=4100000.0,
        adoption_score=62.0,
        top_domains=["AgriTech", "Textile Tech", "Dairy Tech"],
    ),
    DistrictHeatmapItem(
        district="Amravati",
        division="Amravati",
        total_pilots=7,
        active_startups=22,
        procurement_value_inr=3100000.0,
        adoption_score=58.0,
        top_domains=["AgriTech", "Rural Healthcare", "EdTech"],
    ),
]


@router.get("/heatmap", response_model=HeatmapResponse, summary="District innovation adoption heatmap")
async def get_district_heatmap():
    """
    Returns Maharashtra state-level innovation metrics and district adoption rankings.
    """
    return HeatmapResponse(
        state="Maharashtra",
        total_districts=len(MAHARASHTRA_DISTRICT_DATA),
        top_performing_districts=["Mumbai Suburban", "Pune", "Thane", "Nagpur"],
        districts=MAHARASHTRA_DISTRICT_DATA,
    )


@router.get("/trends", response_model=TrendsResponse, summary="Trending technology domains in public procurement")
async def get_procurement_trends():
    """
    Analyzes high-demand public sector technology categories and procurement volumes.
    """
    trends = [
        TrendCategoryItem(
            domain="AgriTech & Drone Surveillance",
            challenge_count=24,
            solution_count=65,
            growth_rate_pct=38.5,
            average_budget_inr=1500000.0,
            top_technologies=["Drones", "Computer Vision", "GIS Mapping", "IoT Sensors"],
        ),
        TrendCategoryItem(
            domain="Traffic & Smart Mobility",
            challenge_count=19,
            solution_count=42,
            growth_rate_pct=26.0,
            average_budget_inr=2800000.0,
            top_technologies=["Edge AI", "Number Plate Recognition", "EV Infrastructure"],
        ),
        TrendCategoryItem(
            domain="Healthcare & Telemedicine",
            challenge_count=16,
            solution_count=39,
            growth_rate_pct=31.2,
            average_budget_inr=2200000.0,
            top_technologies=["AI Diagnostics", "Remote Monitoring", "ABDM Integration"],
        ),
        TrendCategoryItem(
            domain="Governance & Transparency",
            challenge_count=12,
            solution_count=28,
            growth_rate_pct=42.0,
            average_budget_inr=3500000.0,
            top_technologies=["Blockchain", "Audit Trails", "Zero-Knowledge Proofs"],
        ),
    ]

    return TrendsResponse(
        total_challenges_analyzed=71,
        total_solutions_analyzed=174,
        trending_domains=trends,
    )


@router.post("/predict-pilot", response_model=PilotPredictionResponse, summary="Predict pilot success probability")
async def predict_pilot_outcome(request: PilotPredictionRequest):
    """
    Predicts probability of successful pilot completion based on startup track record,
    team capacity, DPIIT compliance, match affinity, and pilot scope.
    """
    # Baseline score derived from match quality (40% weight)
    base_score = request.match_score * 0.40

    # Verification & maturity factors
    verification_bonus = 20.0 if request.startup_is_dpiit_verified else 0.0
    prior_experience_bonus = min(20.0, request.startup_prior_pilots_completed * 7.0)
    team_capacity_factor = min(10.0, request.startup_team_size * 1.5)

    # Risk penalty for over-budget or excessive duration
    duration_penalty = 5.0 if request.pilot_duration_months > 12 else 0.0

    raw_probability = base_score + verification_bonus + prior_experience_bonus + team_capacity_factor - duration_penalty
    probability = round(max(15.0, min(97.0, raw_probability)), 1)

    if probability >= 75.0:
        risk_level = "Low"
    elif probability >= 50.0:
        risk_level = "Moderate"
    else:
        risk_level = "Elevated"

    factors = []
    if request.startup_is_dpiit_verified:
        factors.append("DPIIT verification provides regulatory reliability under GFR Rule 173(i)")
    if request.match_score >= 70.0:
        factors.append("Strong technical problem alignment minimizes scope drift")
    if request.startup_prior_pilots_completed > 0:
        factors.append("Demonstrated track record of delivering government sandbox pilots")

    mitigations = []
    if request.startup_prior_pilots_completed == 0:
        mitigations.append("Structure pilot with fortnightly milestone reviews and clear stage-gate deliverables")
    if request.pilot_duration_months > 6:
        mitigations.append("Shorten Phase 1 POC to 90 days before releasing Phase 2 budget tranches")
    if not mitigations:
        mitigations.append("Proceed with standard GFR pilot sandbox agreement and KPI tracking")

    return PilotPredictionResponse(
        success_probability_pct=probability,
        risk_level=risk_level,
        key_success_factors=factors,
        risk_mitigation_recommendations=mitigations,
    )


