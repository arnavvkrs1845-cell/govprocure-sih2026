# Recommendation Routes — FastAPI router for recommendations
# GovProcure AI Service

from typing import List, Dict
from fastapi import APIRouter, HTTPException, status
from ..models.recommendation import (
    DepartmentRecommendationRequest,
    DepartmentRecommendationResponse,
    StartupRecommendationRequest,
    StartupRecommendationResponse,
)
from ..services.recommendation_service import recommendation_service
from ..utils.preprocessor import DOMAIN_TAXONOMY

router = APIRouter()


@router.post("/startups", response_model=DepartmentRecommendationResponse, summary="Recommend startups for a department")
async def recommend_startups_for_dept(request: DepartmentRecommendationRequest):
    """
    Finds top startup innovators matching a government department's domain,
    boosting DPIIT-verified startups and proven high-rated vendors.
    """
    try:
        return recommendation_service.recommend_for_department(request)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Recommendation failed: {str(e)}",
        )


@router.post("/challenges", response_model=StartupRecommendationResponse, summary="Recommend challenges for a startup")
async def recommend_challenges_for_startup(request: StartupRecommendationRequest):
    """
    Identifies high-affinity government tenders and challenges for a registered startup.
    """
    try:
        return recommendation_service.recommend_for_startup(request)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Recommendation failed: {str(e)}",
        )


@router.get("/domains", response_model=Dict[str, List[str]], summary="List supported procurement domains")
async def list_domains():
    """
    Returns the supported taxonomy of procurement domains and associated keywords.
    """
    return DOMAIN_TAXONOMY


