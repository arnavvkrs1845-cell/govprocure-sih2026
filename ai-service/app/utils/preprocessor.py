# Text Preprocessor — Data cleaning & NLP pipeline for GovProcure AI
# Implements robust text normalization, tokenization, lemmatization, and TF-IDF cosine similarity

import re
import math
from typing import List, Set, Dict, Tuple
from collections import Counter

# Standard English stopwords fallback
DEFAULT_STOPWORDS: Set[str] = {
    "a", "about", "above", "after", "again", "against", "all", "am", "an", "and",
    "any", "are", "aren't", "as", "at", "be", "because", "been", "before", "being",
    "below", "between", "both", "but", "by", "can't", "cannot", "could", "couldn't",
    "did", "didn't", "do", "does", "doesn't", "doing", "don't", "down", "during",
    "each", "few", "for", "from", "further", "had", "hadn't", "has", "hasn't",
    "have", "haven't", "having", "he", "he'd", "he'll", "he's", "her", "here",
    "here's", "hers", "herself", "him", "himself", "his", "how", "how's", "i",
    "i'd", "i'll", "i'm", "i've", "if", "in", "into", "is", "isn't", "it", "it's",
    "its", "itself", "let's", "me", "more", "most", "mustn't", "my", "myself",
    "no", "nor", "not", "of", "off", "on", "once", "only", "or", "other", "ought",
    "our", "ours", "ourselves", "out", "over", "own", "same", "shan't", "she",
    "she'd", "she'll", "she's", "should", "shouldn't", "so", "some", "such",
    "than", "that", "that's", "the", "their", "theirs", "them", "themselves",
    "then", "there", "there's", "these", "they", "they'd", "they'll", "they're",
    "they've", "this", "those", "through", "to", "too", "under", "until", "up",
    "very", "was", "wasn't", "we", "we'd", "we'll", "we're", "we've", "were",
    "weren't", "what", "what's", "when", "when's", "where", "where's", "which",
    "while", "who", "who's", "whom", "why", "why's", "with", "won't", "would",
    "wouldn't", "you", "you'd", "you'll", "you're", "you've", "your", "yours",
    "yourself", "yourselves", "system", "solution", "provide", "platform", "using",
    "based", "aims", "across", "department", "government", "maharashtra", "project"
}

# Domain keyword mappings for semantic enrichment
DOMAIN_TAXONOMY: Dict[str, List[str]] = {
    "Agriculture": [
        "agri", "agritech", "crop", "farmer", "farm", "soil", "harvest", "irrigation",
        "pesticide", "fertilizer", "yield", "horticulture", "drought", "kisan"
    ],
    "Transport & Mobility": [
        "traffic", "transport", "transit", "mobility", "vehicle", "ev", "electric",
        "congestion", "parking", "bus", "metro", "road", "signal", "pothole", "fleet"
    ],
    "Healthcare": [
        "health", "healthcare", "hospital", "patient", "medical", "doctor", "telemedicine",
        "clinic", "diagnostic", "disease", "drug", "medicine", "ayushman", "phc"
    ],
    "Environment & CleanTech": [
        "environment", "water", "waste", "pollution", "solar", "renewable", "clean",
        "energy", "air quality", "recycling", "sewage", "green", "carbon", "sustainable"
    ],
    "Governance & Security": [
        "governance", "govtech", "blockchain", "land", "registry", "revenue", "identity",
        "cybersecurity", "surveillance", "police", "citizen", "grievance", "transparency", "audit"
    ],
    "Education & Skilling": [
        "education", "school", "student", "teacher", "learning", "skill", "vocational",
        "edtech", "classroom", "training", "curriculum", "literacy"
    ],
    "Emerging Tech": [
        "ai", "ml", "artificial intelligence", "machine learning", "drone", "drones",
        "uav", "iot", "sensor", "computer vision", "nlp", "robotics", "analytics"
    ]
}


class TextPreprocessor:
    """Preprocesses text for NLP search and matching."""

    def __init__(self):
        self.stopwords = DEFAULT_STOPWORDS
        self._init_nltk()

    def _init_nltk(self):
        """Attempts to load NLTK resources gracefully with fallback."""
        try:
            import nltk
            try:
                from nltk.corpus import stopwords
                nltk_stops = set(stopwords.words("english"))
                self.stopwords = self.stopwords.union(nltk_stops)
            except Exception:
                pass
        except Exception:
            pass

    def clean_text(self, text: str) -> str:
        """Removes special characters, extra whitespace, and lowercases text."""
        if not text:
            return ""
        # Lowercase
        text = text.lower()
        # Remove URLs
        text = re.sub(r"https?://\S+|www\.\S+", " ", text)
        # Remove special characters but preserve alphanumeric and hyphens
        text = re.sub(r"[^a-z0-9\s\-]", " ", text)
        # Normalize whitespace
        text = re.sub(r"\s+", " ", text).strip()
        return text

    def tokenize(self, text: str) -> List[str]:
        """Tokenizes cleaned text into meaningful word tokens."""
        cleaned = self.clean_text(text)
        tokens = cleaned.split()
        # Filter out stopwords and short tokens
        return [t for t in tokens if t not in self.stopwords and len(t) > 2]

    def extract_keywords(self, text: str, top_n: int = 10) -> List[str]:
        """Extracts most frequent keywords from text."""
        tokens = self.tokenize(text)
        counts = Counter(tokens)
        return [word for word, _ in counts.most_common(top_n)]

    def detect_domains(self, text: str) -> List[Tuple[str, float]]:
        """Detects relevant government domains based on vocabulary overlap."""
        cleaned = self.clean_text(text)
        scores: Dict[str, float] = {}

        for domain, keywords in DOMAIN_TAXONOMY.items():
            matches = sum(1 for kw in keywords if kw in cleaned)
            if matches > 0:
                scores[domain] = matches / len(keywords)

        sorted_domains = sorted(scores.items(), key=lambda x: x[1], reverse=True)
        return sorted_domains


class TFIDFEngine:
    """Lightweight pure-Python TF-IDF and Cosine Similarity engine."""

    @staticmethod
    def compute_tf(tokens: List[str]) -> Dict[str, float]:
        """Computes Term Frequency for a list of tokens."""
        if not tokens:
            return {}
        counts = Counter(tokens)
        total = len(tokens)
        return {term: count / total for term, count in counts.items()}

    @staticmethod
    def compute_idf(corpus: List[List[str]]) -> Dict[str, float]:
        """Computes Inverse Document Frequency across a corpus."""
        n_docs = len(corpus)
        if n_docs == 0:
            return {}
        doc_freq: Dict[str, int] = Counter()
        for doc in corpus:
            unique_terms = set(doc)
            for term in unique_terms:
                doc_freq[term] += 1

        return {
            term: math.log((1.0 + n_docs) / (1.0 + count)) + 1.0
            for term, count in doc_freq.items()
        }

    @staticmethod
    def cosine_similarity(vec_a: Dict[str, float], vec_b: Dict[str, float]) -> float:
        """Computes cosine similarity between two sparse term vectors."""
        if not vec_a or not vec_b:
            return 0.0

        dot_product = sum(vec_a[k] * vec_b[k] for k in vec_a if k in vec_b)
        norm_a = math.sqrt(sum(v * v for v in vec_a.values()))
        norm_b = math.sqrt(sum(v * v for v in vec_b.values()))

        if norm_a == 0.0 or norm_b == 0.0:
            return 0.0
        return dot_product / (norm_a * norm_b)


preprocessor = TextPreprocessor()
tfidf_engine = TFIDFEngine()


