# Matching Model Schemas — GovProcure AI
# Defines input/output payloads for semantic & multi-factor matching

from typing import List, Optional
from pydantic import BaseModel, Field


class StartupSolutionInput(BaseModel):
    id: str
    startup_id: Optional[str] = None
    company_name: Optional[str] = "Startup"
    title: str
    description: str
    domain_tags: str = ""  # Comma-separated or free text (e.g. "AgriTech, AI/ML, Drones")
    tech_stack: str = ""   # Comma-separated (e.g. "Python, PyTorch, React")
    pricing_model: Optional[str] = "custom"
    price_range: Optional[str] = None  # e.g. "1000000-2000000" or "₹15L"
    min_price: Optional[float] = None
    max_price: Optional[float] = None
    verified: bool = False
    rating: float = 0.0


class ChallengeInput(BaseModel):
    id: str
    department_id: Optional[str] = None
    dept_name: Optional[str] = "Government Department"
    title: str
    description: str
    domain: str = ""       # e.g. "Agriculture", "Transport", "Health"
    budget_min: float = 0.0
    budget_max: float = 0.0
    requirements: Optional[str] = None
    evaluation_criteria: Optional[str] = None


class ScoreBreakdown(BaseModel):
    overall_score: float = Field(..., ge=0.0, le=100.0, description="Overall match percentage (0-100)")
    semantic_similarity: float = Field(..., ge=0.0, le=100.0, description="NLP cosine similarity score (0-100)")
    domain_alignment: float = Field(..., ge=0.0, le=100.0, description="Domain tag overlap score (0-100)")
    budget_compatibility: float = Field(..., ge=0.0, le=100.0, description="Budget feasibility score (0-100)")
    tech_alignment: float = Field(..., ge=0.0, le=100.0, description="Tech stack and innovation score (0-100)")
    match_tier: str = Field(..., description="'High Match' | 'Moderate Match' | 'Potential Match'")
    explanation: str = Field(..., description="Explainable rationale for government evaluators")


class MatchedSolution(BaseModel):
    solution: StartupSolutionInput
    score: float
    breakdown: ScoreBreakdown


class MatchRequest(BaseModel):
    challenge: ChallengeInput
    solutions: List[StartupSolutionInput]
    min_score: Optional[float] = 30.0  # Minimum overall score to include (0-100)
    top_k: Optional[int] = 10


class MatchResponse(BaseModel):
    challenge_id: str
    challenge_title: str
    total_evaluated: int
    matches_found: int
    matches: List[MatchedSolution]


class FreeTextMatchRequest(BaseModel):
    problem_statement: str
    domain: Optional[str] = None
    budget_max: Optional[float] = None
    solutions: List[StartupSolutionInput]
    top_k: Optional[int] = 10


