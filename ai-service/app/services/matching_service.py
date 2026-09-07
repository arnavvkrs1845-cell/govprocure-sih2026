# Matching Service — Business logic for AI matching in GovProcure
# Multi-factor explainable recommendation and ranking engine

from typing import List, Tuple
from ..models.matching import (
    ChallengeInput,
    StartupSolutionInput,
    MatchedSolution,
    ScoreBreakdown,
    MatchResponse,
)
from ..utils.preprocessor import preprocessor, tfidf_engine
from .nlp_service import nlp_service


class MatchingService:
    """Core ranking engine for GovProcure."""

    def calculate_score(
        self,
        challenge: ChallengeInput,
        solution: StartupSolutionInput,
        corpus_tokens: List[List[str]] = None,
    ) -> ScoreBreakdown:
        """
        Calculates multi-factor score and generates an explainable evaluation rationale.
        Formula: 50% Semantic + 25% Domain + 15% Budget + 10% Tech Stack
        """
        # 1. Text representations
        challenge_full_text = f"{challenge.title} {challenge.description} {challenge.domain} {challenge.requirements or ''}"
        solution_full_text = f"{solution.title} {solution.description} {solution.domain_tags} {solution.tech_stack}"

        # 2. Factor: Semantic Similarity (0 - 100)
        sem_sim = nlp_service.compute_semantic_similarity(
            challenge_full_text, solution_full_text, corpus_tokens
        )
        semantic_score = round(sem_sim * 100.0, 1)

        # 3. Factor: Domain Alignment (0 - 100)
        dom_align = nlp_service.compute_domain_alignment(
            challenge.domain, solution.domain_tags, solution_full_text
        )
        domain_score = round(dom_align * 100.0, 1)

        # 4. Factor: Budget Compatibility (0 - 100)
        bud_compat = nlp_service.compute_budget_compatibility(
            challenge.budget_min,
            challenge.budget_max,
            solution.pricing_model,
            solution.min_price,
            solution.max_price,
        )
        budget_score = round(bud_compat * 100.0, 1)

        # 5. Factor: Tech Stack Alignment (0 - 100)
        tech_align = nlp_service.compute_tech_alignment(
            challenge.requirements, solution.tech_stack, solution.description
        )
        tech_score = round(tech_align * 100.0, 1)

        # 6. Overall Weighted Score
        overall = (
            0.50 * semantic_score
            + 0.25 * domain_score
            + 0.15 * budget_score
            + 0.10 * tech_score
        )
        overall = round(max(0.0, min(100.0, overall)), 1)

        # 7. Match Tier
        if overall >= 80.0:
            match_tier = "High Match"
        elif overall >= 55.0:
            match_tier = "Moderate Match"
        else:
            match_tier = "Potential Match"

        # 8. Explainable Rationale
        reasons = []
        if domain_score >= 75.0:
            reasons.append(f"strong alignment in {challenge.domain or 'target'} domain")
        if budget_score >= 80.0 and challenge.budget_max > 0:
            reasons.append("pricing fits department budget ceiling")
        if tech_score >= 70.0:
            reasons.append("tech stack demonstrates required capability")
        if semantic_score >= 60.0:
            reasons.append("high textual overlap with challenge scope")

        if not reasons:
            reasons.append("exploratory match based on general innovation profile")

        explanation = f"{match_tier} ({overall}%): Identified {', and '.join(reasons)}."

        return ScoreBreakdown(
            overall_score=overall,
            semantic_similarity=semantic_score,
            domain_alignment=domain_score,
            budget_compatibility=budget_score,
            tech_alignment=tech_score,
            match_tier=match_tier,
            explanation=explanation,
        )

    def match_challenge(
        self,
        challenge: ChallengeInput,
        solutions: List[StartupSolutionInput],
        min_score: float = 30.0,
        top_k: int = 10,
    ) -> MatchResponse:
        """
        Ranks candidate startup solutions against a department challenge.
        """
        if not solutions:
            return MatchResponse(
                challenge_id=challenge.id,
                challenge_title=challenge.title,
                total_evaluated=0,
                matches_found=0,
                matches=[],
            )

        # Build corpus token cache for TF-IDF optimization
        challenge_text = f"{challenge.title} {challenge.description} {challenge.domain}"
        corpus_tokens = [preprocessor.tokenize(challenge_text)]
        for s in solutions:
            corpus_tokens.append(preprocessor.tokenize(f"{s.title} {s.description} {s.domain_tags}"))

        matched_list: List[MatchedSolution] = []
        for sol in solutions:
            breakdown = self.calculate_score(challenge, sol, corpus_tokens)
            if breakdown.overall_score >= min_score:
                matched_list.append(
                    MatchedSolution(
                        solution=sol,
                        score=breakdown.overall_score,
                        breakdown=breakdown,
                    )
                )

        # Sort by overall score descending
        matched_list.sort(key=lambda x: x.score, reverse=True)

        # Limit to top_k
        top_matches = matched_list[:top_k]

        return MatchResponse(
            challenge_id=challenge.id,
            challenge_title=challenge.title,
            total_evaluated=len(solutions),
            matches_found=len(top_matches),
            matches=top_matches,
        )


matching_service = MatchingService()


