# AI Service Configuration
# TODO: Implement settings with pydantic-settings

# from pydantic_settings import BaseSettings
#
# class Settings(BaseSettings):
#     # Service
#     SERVICE_NAME: str = "govprocure-ai"
#     DEBUG: bool = True
#
#     # Database (read-only)
#     DATABASE_URL: str = "postgresql://postgres:password@localhost:5432/govprocure"
#
#     # Backend API
#     BACKEND_API_URL: str = "http://localhost:5000/api"
#
#     # ML Model Config
#     MODEL_NAME: str = "all-MiniLM-L6-v2"  # Sentence transformer model
#     MODEL_CACHE_DIR: str = "./.model_cache"
#     SIMILARITY_THRESHOLD: float = 0.6
#     TOP_K_MATCHES: int = 10
#
#     class Config:
#         env_file = ".env"
#
# settings = Settings()
