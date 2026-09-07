# Test Suite — GovProcure AI Service
# Tests NLP preprocessing, matching engine, recommendation, and analytics endpoints

import pytest
from fastapi.testclient import TestClient

from main import app
from app.utils.preprocessor import preprocessor, tfidf_engine
from app.services.nlp_service import nlp_service
from app.services.matching_service import matching_service
from app.models.matching import ChallengeInput, StartupSolutionInput, MatchRequest
from app.models.recommendation import DepartmentRecommendationRequest, StartupRecommendationRequest
from app.models.analytics import PilotPredictionRequest

client = TestClient(app)


# Sample Test Data
SAMPLE_CHALLENGE = ChallengeInput(
    id="ch-agri-001",
    department_id="dept-agri",
    dept_name="Department of Agriculture, Pune",
    title="Drone-based Crop Surveillance & Pest Detection",
    description="Autonomous drone system to monitor cotton and soybean crops for early pest detection and soil moisture across Marathwada and Vidarbha.",
    domain="Agriculture",
    budget_min=1000000.0,
    budget_max=2500000.0,
    requirements="Computer Vision, Drone / UAV flight capability, GIS mapping, Real-time alerting",
)

SAMPLE_SOLUTION_MATCH = StartupSolutionInput(
    id="sol-drone-001",
    startup_id="start-001",
    company_name="AgriDrone Innovations",
    title="KisanDrishti — AI Drone Crop Surveillance",
    description="Autonomous UAV drones equipped with multispectral cameras for real-time crop disease detection, soil moisture analysis, and yield forecasting.",
    domain_tags="Agriculture, AgriTech, Drones",
    tech_stack="Python, PyTorch, Computer Vision, Drone SDK, GIS",
    pricing_model="one-time",
    min_price=1200000.0,
    max_price=2000000.0,
    verified=True,
    rating=4.8,
)

SAMPLE_SOLUTION_MISMATCH = StartupSolutionInput(
    id="sol-fin-002",
    startup_id="start-002",
    company_name="PayQuick Solutions",
    title="Micro-Lending Platform for Small Retailers",
    description="Credit scoring engine and digital onboarding for Kirana store lending.",
    domain_tags="FinTech, Banking",
    tech_stack="Node.js, React, PostgreSQL",
    pricing_model="subscription",
    min_price=500000.0,
    max_price=800000.0,
    verified=False,
    rating=3.5,
)


def test_root_and_health():
    """Verify service root and health check endpoints."""
    res_root = client.get("/")
    assert res_root.status_code == 200
    assert res_root.json()["service"] == "govprocure-ai"

    res_health = client.get("/health")
    assert res_health.status_code == 200
    assert res_health.json()["status"] == "healthy"


def test_nlp_preprocessor():
    """Verify text cleaning and domain taxonomy detection."""
    text = "We provide drone-based aerial surveillance for agricultural farmers in Pune."
    cleaned = preprocessor.clean_text(text)
    assert "drone" in cleaned
    assert "farmers" in cleaned

    tokens = preprocessor.tokenize(text)
    assert len(tokens) > 0

    domains = preprocessor.detect_domains(text)
    assert len(domains) > 0
    top_domain = domains[0][0]
    assert top_domain in ["Agriculture", "Emerging Tech"]


def test_matching_algorithm_ranking():
    """Verify matching engine gives high score to relevant solution and low to irrelevant."""
    res = matching_service.match_challenge(
        challenge=SAMPLE_CHALLENGE,
        solutions=[SAMPLE_SOLUTION_MATCH, SAMPLE_SOLUTION_MISMATCH],
        min_score=10.0,
    )

    assert res.total_evaluated == 2
    assert res.matches_found >= 1
    top_match = res.matches[0]
    assert top_match.solution.id == "sol-drone-001"
    assert top_match.score >= 70.0  # High score for matching domain, tech, budget
    assert "AgriDrone Innovations" in top_match.solution.company_name
    assert top_match.breakdown.match_tier in ["High Match", "Moderate Match"]


def test_api_match_endpoint():
    """Test POST /api/match endpoint."""
    payload = {
        "challenge": SAMPLE_CHALLENGE.model_dump(),
        "solutions": [SAMPLE_SOLUTION_MATCH.model_dump(), SAMPLE_SOLUTION_MISMATCH.model_dump()],
        "min_score": 25.0,
        "top_k": 5,
    }
    response = client.post("/api/match", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["challenge_id"] == "ch-agri-001"
    assert len(data["matches"]) >= 1
    assert data["matches"][0]["score"] > 60.0


def test_api_evaluate_pair_endpoint():
    """Test POST /api/match/evaluate-pair endpoint."""
    response = client.post(
        "/api/match/evaluate-pair",
        json={
            "challenge": SAMPLE_CHALLENGE.model_dump(),
            "solution": SAMPLE_SOLUTION_MATCH.model_dump(),
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert "breakdown" in data
    assert "overall_score" in data["breakdown"]
    assert "explanation" in data["breakdown"]


def test_recommend_startups_for_department():
    """Test POST /api/recommend/startups endpoint."""
    payload = {
        "department_id": "dept-agri",
        "department_name": "Agriculture Dept",
        "domain": "Agriculture",
        "district": "Pune",
        "solutions": [SAMPLE_SOLUTION_MATCH.model_dump(), SAMPLE_SOLUTION_MISMATCH.model_dump()],
        "top_k": 3,
    }
    response = client.post("/api/recommend/startups", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert len(data["recommendations"]) >= 1
    assert data["recommendations"][0]["solution"]["id"] == "sol-drone-001"


def test_recommend_challenges_for_startup():
    """Test POST /api/recommend/challenges endpoint."""
    payload = {
        "startup_id": "start-001",
        "company_name": "AgriDrone Innovations",
        "domain": "Agriculture",
        "tech_stack": "Python, Drones, Computer Vision",
        "challenges": [SAMPLE_CHALLENGE.model_dump()],
        "top_k": 3,
    }
    response = client.post("/api/recommend/challenges", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert len(data["recommendations"]) == 1
    assert data["recommendations"][0]["challenge"]["id"] == "ch-agri-001"


def test_analytics_heatmap():
    """Test GET /api/analytics/heatmap endpoint."""
    response = client.get("/api/analytics/heatmap")
    assert response.status_code == 200
    data = response.json()
    assert data["state"] == "Maharashtra"
    assert data["total_districts"] >= 5
    pune = next((d for d in data["districts"] if d["district"] == "Pune"), None)
    assert pune is not None
    assert pune["adoption_score"] > 90.0


def test_analytics_predict_pilot():
    """Test POST /api/analytics/predict-pilot endpoint."""
    payload = {
        "startup_team_size": 12,
        "startup_founded_year": 2021,
        "startup_is_dpiit_verified": True,
        "startup_prior_pilots_completed": 2,
        "match_score": 88.0,
        "pilot_duration_months": 6,
        "budget_inr": 1800000.0,
        "domain": "Agriculture",
    }
    response = client.post("/api/analytics/predict-pilot", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success_probability_pct"] >= 70.0
    assert data["risk_level"] in ["Low", "Moderate"]
    assert len(data["key_success_factors"]) > 0
