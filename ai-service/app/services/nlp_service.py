# NLP Service — Business logic for text analysis and scoring
# Computes semantic similarity, domain classification, and keyword matching

from typing import List, Dict, Set, Tuple
from ..utils.preprocessor import preprocessor, tfidf_engine, DOMAIN_TAXONOMY


class NLPService:
    """Provides high-level NLP operations for GovProcure matching engine."""

    def build_vector(self, text: str, idf: Dict[str, float]) -> Dict[str, float]:
        """Converts text into an IDF-weighted term frequency vector."""
        tokens = preprocessor.tokenize(text)
        tf = tfidf_engine.compute_tf(tokens)
        return {term: freq * idf.get(term, 1.0) for term, freq in tf.items()}

    def compute_semantic_similarity(
        self, text_a: str, text_b: str, corpus_tokens: List[List[str]] = None
    ) -> float:
        """Computes cosine similarity between two text snippets."""
        tokens_a = preprocessor.tokenize(text_a)
        tokens_b = preprocessor.tokenize(text_b)

        if not tokens_a or not tokens_b:
            return 0.0

        if corpus_tokens is None:
            corpus_tokens = [tokens_a, tokens_b]

        idf = tfidf_engine.compute_idf(corpus_tokens)
        vec_a = self.build_vector(text_a, idf)
        vec_b = self.build_vector(text_b, idf)

        return tfidf_engine.cosine_similarity(vec_a, vec_b)

    def compute_domain_alignment(self, challenge_domain: str, solution_domain_tags: str, full_text_solution: str) -> float:
        """
        Calculates domain compatibility between government requirement and startup solution.
        Returns a score from 0.0 to 1.0 (0% - 100%).
        """
        if not challenge_domain:
            return 0.7  # Neutral default if no explicit domain specified

        c_domain = challenge_domain.lower()
        s_tags = solution_domain_tags.lower()
        s_text = full_text_solution.lower()

        # Direct string match in tags
        if c_domain in s_tags:
            return 1.0

        # Check taxonomy keywords
        matched_domain_key = None
        for tax_key in DOMAIN_TAXONOMY:
            if tax_key.lower() in c_domain or any(kw in c_domain for kw in DOMAIN_TAXONOMY[tax_key]):
                matched_domain_key = tax_key
                break

        if matched_domain_key:
            tax_keywords = DOMAIN_TAXONOMY[matched_domain_key]
            tag_matches = sum(1 for kw in tax_keywords if kw in s_tags)
            text_matches = sum(1 for kw in tax_keywords if kw in s_text)
            if tag_matches > 0:
                return min(1.0, 0.75 + (0.05 * tag_matches))
            if text_matches > 0:
                return min(0.85, 0.50 + (0.05 * text_matches))

        # Check token intersection
        c_tokens = set(preprocessor.tokenize(challenge_domain))
        s_tokens = set(preprocessor.tokenize(solution_domain_tags))
        overlap = len(c_tokens.intersection(s_tokens))
        if overlap > 0:
            return 0.70

        return 0.25

    def compute_tech_alignment(self, requirements: str, tech_stack: str, description: str) -> float:
        """
        Assesses modern tech stack fit against project requirements.
        """
        if not requirements and not tech_stack:
            return 0.70  # Default baseline

        req_tokens = set(preprocessor.tokenize(requirements or ""))
        tech_tokens = set(preprocessor.tokenize(tech_stack or ""))
        desc_tokens = set(preprocessor.tokenize(description or ""))

        all_solution_tech = tech_tokens.union(desc_tokens)
        if not req_tokens:
            # If no strict tech requirements specified, having modern tech keywords awards high readiness
            modern_keywords = {"ai", "ml", "iot", "cloud", "api", "mobile", "web", "automation", "python", "gis"}
            found = len(modern_keywords.intersection(all_solution_tech))
            return min(1.0, 0.60 + (0.08 * found))

        overlap = len(req_tokens.intersection(all_solution_tech))
        if overlap > 0:
            return min(1.0, 0.60 + (0.15 * overlap))

        return 0.40

    def compute_budget_compatibility(
        self, budget_min: float, budget_max: float, pricing_model: str, min_price: float = None, max_price: float = None
    ) -> float:
        """
        Calculates financial feasibility score (0.0 - 1.0).
        Full score if within department budget allocation.
        """
        if budget_max <= 0:
            return 0.80  # Department hasn't locked budget, flexible

        # If startup pricing is custom or subscription with unspecified ceiling
        if max_price is None or max_price <= 0:
            if pricing_model and pricing_model.lower() in ["custom", "subscription", "usage-based"]:
                return 0.85
            return 0.75

        # If startup max price fits within department budget
        if max_price <= budget_max:
            return 1.0
        # If slightly higher (within 25% overrun margin)
        elif max_price <= budget_max * 1.25:
            return 0.75
        # If 25-50% overrun
        elif max_price <= budget_max * 1.50:
            return 0.50
        else:
            return 0.20


nlp_service = NLPService()


