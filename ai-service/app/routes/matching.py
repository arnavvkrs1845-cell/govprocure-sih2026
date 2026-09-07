# Matching Routes — FastAPI router for AI matching endpoints
# GovProcure AI Service

from typing import List, Dict, Any, Optional
from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, Field
from ..models.matching import (
    MatchRequest as CoreMatchRequest,
    MatchResponse,
    ChallengeInput,
    StartupSolutionInput,
    MatchedSolution,
    FreeTextMatchRequest,
)
from ..services.matching_service import matching_service
from app.services.tender_ai import calculate_match_score, optimize_startup_bid

router = APIRouter()


@router.post("", response_model=MatchResponse, summary="Match candidate startups to a government challenge")
async def match_challenge(request: CoreMatchRequest):
    """
    Ranks startup solutions against a specific government challenge using multi-factor NLP scoring:
    - 50% Semantic similarity (TF-IDF Cosine Similarity)
    - 25% Domain alignment & taxonomy fit
    - 15% Budget feasibility
    - 10% Tech stack alignment
    """
    try:
        return matching_service.match_challenge(
            challenge=request.challenge,
            solutions=request.solutions,
            min_score=request.min_score or 30.0,
            top_k=request.top_k or 10,
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Matching calculation failed: {str(e)}",
        )


@router.post("/evaluate-pair", response_model=MatchedSolution, summary="Score a single challenge-solution pair")
async def evaluate_pair(challenge: ChallengeInput, solution: StartupSolutionInput):
    """
    Computes detailed score breakdown and explainable justification for a specific challenge and solution.
    """
    try:
        breakdown = matching_service.calculate_score(challenge, solution)
        return MatchedSolution(
            solution=solution,
            score=breakdown.overall_score,
            breakdown=breakdown,
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Pair evaluation failed: {str(e)}",
        )


@router.post("/text", response_model=MatchResponse, summary="Match free-text problem statement against solutions")
async def match_free_text(request: FreeTextMatchRequest):
    """
    Matches an unformatted problem statement or query against startup solutions.
    """
    synthetic_challenge = ChallengeInput(
        id="synthetic-query",
        title="Procurement Requirement Query",
        description=request.problem_statement,
        domain=request.domain or "",
        budget_max=request.budget_max or 0.0,
    )
    return matching_service.match_challenge(
        challenge=synthetic_challenge,
        solutions=request.solutions,
        min_score=20.0,
        top_k=request.top_k or 10,
    )


# --- Dual Portal & Tender Copilot Endpoints ---

class DirectMatchRequest(BaseModel):
    challenge: Dict[str, Any]
    startups: List[Dict[str, Any]]

class OptimizeBidRequest(BaseModel):
    challenge: Dict[str, Any]
    proposedRate: float = Field(..., gt=0)
    proposalText: str

@router.post("/match", summary="Rank startups against challenge specs")
async def match_startups(request: DirectMatchRequest):
    """
    Ranks startups against a government challenge using semantic matching,
    domain filtering, and DPIIT verification weightings.
    """
    try:
        results = []
        for startup in request.startups:
            score_data = calculate_match_score(request.challenge, startup)
            results.append(score_data)
        
        results.sort(key=lambda x: x["matchScore"], reverse=True)
        return {"success": True, "count": len(results), "matches": results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/optimize-bid", summary="AI Tender Copilot for Startups")
async def optimize_bid(request: OptimizeBidRequest):
    """
    AI Copilot for Startups:
    Analyzes proposed rate and proposal text against government tender specs,
    providing actionable pricing advice and a high-compliance proposal pitch.
    """
    try:
        analysis = optimize_startup_bid(
            challenge=request.challenge,
            proposed_rate=request.proposedRate,
            proposal_text=request.proposalText
        )
        return {"success": True, "data": analysis}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
