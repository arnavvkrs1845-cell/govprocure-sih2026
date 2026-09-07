# Recommendation Model Schemas — GovProcure AI
# Schemas for department-to-startup & startup-to-challenge recommendations

from typing import List, Optional
from pydantic import BaseModel
from .matching import StartupSolutionInput, ChallengeInput, MatchedSolution


class DepartmentRecommendationRequest(BaseModel):
    department_id: str
    department_name: str
    domain: str
    district: Optional[str] = "Maharashtra"
    solutions: List[StartupSolutionInput]
    top_k: Optional[int] = 5


class StartupRecommendationRequest(BaseModel):
    startup_id: str
    company_name: str
    domain: str
    tech_stack: str
    challenges: List[ChallengeInput]
    top_k: Optional[int] = 5


class RecommendedStartupItem(BaseModel):
    solution: StartupSolutionInput
    relevance_score: float
    reason: str


class RecommendedChallengeItem(BaseModel):
    challenge: ChallengeInput
    relevance_score: float
    reason: str


class DepartmentRecommendationResponse(BaseModel):
    department_id: str
    domain: str
    recommendations: List[RecommendedStartupItem]


class StartupRecommendationResponse(BaseModel):
    startup_id: str
    recommendations: List[RecommendedChallengeItem]


