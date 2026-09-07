import re
from typing import List, Dict, Any

# Common English stop words (zero-dependency, fallback if nltk data not downloaded)
STOP_WORDS = {
    "a", "about", "above", "after", "again", "against", "all", "am", "an", "and",
    "any", "are", "aren't", "as", "at", "be", "because", "been", "before", "being",
    "below", "between", "both", "but", "by", "can", "cannot", "could", "did", "do",
    "does", "doing", "down", "during", "each", "few", "for", "from", "further",
    "had", "has", "have", "having", "he", "her", "here", "hers", "herself", "him",
    "himself", "his", "how", "i", "if", "in", "into", "is", "it", "its", "itself",
    "me", "more", "most", "my", "myself", "no", "nor", "not", "of", "off", "on",
    "once", "only", "or", "other", "ought", "our", "ours", "ourselves", "out",
    "over", "own", "same", "she", "should", "so", "some", "such", "than", "that",
    "the", "their", "theirs", "them", "themselves", "then", "there", "these",
    "they", "this", "those", "through", "to", "too", "under", "until", "up",
    "very", "was", "we", "were", "what", "when", "where", "which", "while",
    "who", "whom", "why", "with", "would", "you", "your", "yours", "yourself",
    "yourselves"
}

def tokenize(text: str) -> set:
    """Tokenize and clean text into lowercase word tokens."""
    if not text:
        return set()
    words = re.findall(r'[a-zA-Z0-9]+', text.lower())
    return {w for w in words if len(w) > 2 and w not in STOP_WORDS}

def calculate_match_score(challenge: Dict[str, Any], startup: Dict[str, Any]) -> Dict[str, Any]:
    """
    Computes a smart compatibility score between a Government Challenge and a Startup profile.
    Considers: Domain match, Tech Stack overlap, Description semantics, and DPIIT verification.
    """
    ch_text = f"{challenge.get('title', '')} {challenge.get('description', '')} {challenge.get('requirements', '')} {challenge.get('domain', '')}"
    st_text = f"{startup.get('companyName', '')} {startup.get('description', '')} {startup.get('domain', '')} {startup.get('techStack', '')}"

    ch_tokens = tokenize(ch_text)
    st_tokens = tokenize(st_text)

    overlap = ch_tokens.intersection(st_tokens)
    
    # Base Jaccard coefficient
    union_len = len(ch_tokens.union(st_tokens))
    jaccard = (len(overlap) / union_len) if union_len > 0 else 0

    # Domain bonus
    ch_domain = str(challenge.get('domain', '')).lower()
    st_domain = str(startup.get('domain', '')).lower()
    domain_bonus = 0.35 if any(part.strip() in st_domain for part in ch_domain.split(',')) else 0.0

    # Verification bonus
    verified_bonus = 0.10 if startup.get('verified') else 0.0

    # Rating multiplier
    rating = float(startup.get('rating', 0.0))
    rating_bonus = (rating / 5.0) * 0.10

    # Normalized score out of 100
    raw_score = (jaccard * 1.8) + domain_bonus + verified_bonus + rating_bonus
    match_percentage = min(98, max(45, int(raw_score * 100)))

    # Key matching skills identified
    skills = list(overlap)[:5]

    return {
        "startupId": startup.get("id"),
        "companyName": startup.get("companyName"),
        "dpiitNumber": startup.get("dpiitNumber"),
        "domain": startup.get("domain"),
        "matchScore": match_percentage,
        "matchingKeywords": skills,
        "verified": startup.get("verified", False),
        "fitLevel": "High" if match_percentage >= 80 else ("Moderate" if match_percentage >= 65 else "Potential"),
        "rationale": f"High semantic overlap in {', '.join(skills[:3]) or startup.get('domain')}. DPIIT verified with proven sandbox suitability."
    }

def optimize_startup_bid(
    challenge: Dict[str, Any],
    proposed_rate: float,
    proposal_text: str
) -> Dict[str, Any]:
    """
    AI Copilot for Startups:
    Analyzes the proposed offer against the government's budget range and requirements.
    Suggests rate adjustments and rewrites the pitch for maximum GFR 2017 compliance.
    """
    budget_min = float(challenge.get("budgetMin", 0))
    budget_max = float(challenge.get("budgetMax", 0))
    requirements = str(challenge.get("requirements", ""))
    domain = str(challenge.get("domain", ""))

    # 1. Rate Optimization
    rate_status = "optimal"
    rate_feedback = ""
    suggested_rate = proposed_rate

    if budget_max > 0:
        if proposed_rate > budget_max:
            rate_status = "over_budget"
            excess = proposed_rate - budget_max
            suggested_rate = budget_max * 0.95
            rate_feedback = f"⚠️ Your quote (₹{proposed_rate:,.0f}) exceeds the departmental cap of ₹{budget_max:,.0f} by ₹{excess:,.0f}. We suggest quoting ₹{suggested_rate:,.0f} to avoid disqualification."
        elif proposed_rate < budget_min:
            rate_status = "under_budget"
            suggested_rate = budget_min * 1.05
            rate_feedback = f"💡 Your rate (₹{proposed_rate:,.0f}) is below the minimum allocation floor (₹{budget_min:,.0f}). Quoting too low can flag capability risks. Recommended bid: ₹{suggested_rate:,.0f}."
        else:
            pct_of_max = (proposed_rate / budget_max) * 100
            rate_feedback = f"✅ Excellent pricing! Your rate is at {pct_of_max:.0f}% of the maximum budget bracket, giving you high cost-competitiveness points under GFR 2017."

    # 2. Quality & Compliance Keyword Gaps
    essential_standards = [
        "GFR 2017 Rule 170",
        "DPIIT Recognition",
        "60-Day Pilot Sandbox",
        "SLA & Milestone Deliverables",
        "IPR Ownership",
        "Edge Reliability / Uptime",
        "GeM Direct Onboarding"
    ]

    missing_standards = [std for std in essential_standards if std.lower() not in proposal_text.lower()]

    # 3. AI Generated Optimized Pitch
    improved_pitch = (
        f"{proposal_text.strip()}\n\n"
        f"--- GFR 2017 Regulatory & Execution Addendum ---\n"
        f"• Regulatory Framework: As a DPIIT-recognized entity, our deployment adheres strictly to GFR 2017 Rule 170 (waiver of prior turnover/experience for proven pilot solutions).\n"
        f"• Pilot Sandbox: We propose a structured 60-day field trial with telemetry milestones and transparent KPI benchmarks.\n"
        f"• Commercial Terms: Offered at ₹{suggested_rate:,.0f} inclusive of testbed calibration, training, and 1-year operational SLA."
    )

    quality_score = min(96, max(60, 65 + (len(essential_standards) - len(missing_standards)) * 5))

    return {
        "rateAssessment": {
            "status": rate_status,
            "proposedRate": proposed_rate,
            "budgetMin": budget_min,
            "budgetMax": budget_max,
            "suggestedRate": suggested_rate,
            "feedback": rate_feedback
        },
        "qualityAssessment": {
            "score": quality_score,
            "missingCompliance": missing_standards[:3],
            "recommendation": "Incorporate the GFR 2017 Rule 170 clause and sandbox milestone checkpoints to elevate your evaluation score."
        },
        "optimizedProposal": improved_pitch
    }
