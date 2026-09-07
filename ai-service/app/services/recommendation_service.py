# Recommendation Service — Business logic for intelligent recommendations
# Powers personalized recommendations for Departments and Startups

from typing import List
from ..models.matching import StartupSolutionInput, ChallengeInput
from ..models.recommendation import (
    DepartmentRecommendationRequest,
    DepartmentRecommendationResponse,
    RecommendedStartupItem,
    StartupRecommendationRequest,
    StartupRecommendationResponse,
    RecommendedChallengeItem,
)
from .nlp_service import nlp_service
from .matching_service import matching_service


class RecommendationService:
    """Provides personalized discovery recommendations."""

    def recommend_for_department(
        self, req: DepartmentRecommendationRequest
    ) -> DepartmentRecommendationResponse:
        """
        Finds top startup solutions tailored to a department's operational mandate.
        """
        recommended_items: List[RecommendedStartupItem] = []

        for sol in req.solutions:
            # Domain alignment
            dom_score = nlp_service.compute_domain_alignment(
                req.domain, sol.domain_tags, f"{sol.title} {sol.description}"
            ) * 100.0

            # Boost for verified DPIIT startups and high rating
            credibility_boost = (10.0 if sol.verified else 0.0) + (min(5.0, sol.rating) * 2.0)
            relevance = min(100.0, dom_score * 0.8 + credibility_boost)

            reasons = []
            if sol.verified:
                reasons.append("DPIIT Verified Innovator")
            if sol.rating >= 4.0:
                reasons.append(f"{sol.rating}★ Rated Performance")
            if dom_score >= 70.0:
                reasons.append(f"Direct domain fit with {req.domain}")

            reason_str = " | ".join(reasons) if reasons else "Suggested based on technology stack capability"

            recommended_items.append(
                RecommendedStartupItem(
                    solution=sol,
                    relevance_score=round(relevance, 1),
                    reason=reason_str,
                )
            )

        # Sort descending
        recommended_items.sort(key=lambda x: x.relevance_score, reverse=True)

        return DepartmentRecommendationResponse(
            department_id=req.department_id,
            domain=req.domain,
            recommendations=recommended_items[: req.top_k or 5],
        )

    def recommend_for_startup(
        self, req: StartupRecommendationRequest
    ) -> StartupRecommendationResponse:
        """
        Finds highest-affinity government challenges for a registered startup.
        """
        recommended_items: List[RecommendedChallengeItem] = []

        dummy_solution = StartupSolutionInput(
            id=f"startup-ref-{req.startup_id}",
            startup_id=req.startup_id,
            company_name=req.company_name,
            title=f"{req.domain} Solution",
            description=f"{req.domain} {req.tech_stack}",
            domain_tags=req.domain,
            tech_stack=req.tech_stack,
        )

        for ch in req.challenges:
            breakdown = matching_service.calculate_score(ch, dummy_solution)
            reasons = []
            if breakdown.domain_alignment >= 70.0:
                reasons.append(f"Matches your domain ({req.domain})")
            if ch.budget_max > 0:
                reasons.append(f"Funded procurement up to ₹{ch.budget_max:,.0f}")

            reason_str = " | ".join(reasons) if reasons else "Active state procurement opportunity"

            recommended_items.append(
                RecommendedChallengeItem(
                    challenge=ch,
                    relevance_score=breakdown.overall_score,
                    reason=reason_str,
                )
            )

        recommended_items.sort(key=lambda x: x.relevance_score, reverse=True)

        return StartupRecommendationResponse(
            startup_id=req.startup_id,
            recommendations=recommended_items[: req.top_k or 5],
        )


recommendation_service = RecommendationService()


