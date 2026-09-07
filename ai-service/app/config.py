# AI Service Configuration — GovProcure
# Settings management with pydantic-settings

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # Service
    SERVICE_NAME: str = "govprocure-ai"
    DEBUG: bool = True
    PORT: int = 8000
    HOST: str = "0.0.0.0"

    # Backend API (Node.js API)
    BACKEND_API_URL: str = "http://localhost:5000/api"

    # ML & NLP Config
    SIMILARITY_THRESHOLD: float = 0.40  # Minimum 40% match to recommend
    TOP_K_MATCHES: int = 10
    FALLBACK_TO_TFIDF: bool = True

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()

