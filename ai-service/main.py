# GovProcure AI Service — Entry Point
# FastAPI microservice for smart matching, recommendations, and analytics
# Run: uvicorn main:app --reload --port 8000

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routes.matching import router as matching_router
from app.routes.recommendation import router as recommendation_router
from app.routes.analytics import router as analytics_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initializes NLP resources on service startup."""
    try:
        import nltk
        nltk.download("punkt", quiet=True)
        nltk.download("stopwords", quiet=True)
        nltk.download("wordnet", quiet=True)
    except Exception:
        pass
    yield


app = FastAPI(
    title="GovProcure AI Service",
    description="AI/ML microservice for smart matching, recommendations, and predictive analytics (SIH 2026 PS #136)",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    """Root endpoint with service metadata."""
    return {
        "service": settings.SERVICE_NAME,
        "version": "1.0.0",
        "description": "GovProcure AI Matching & Intelligence Layer",
        "endpoints": {
            "docs": "/docs",
            "health": "/health",
            "matching": "/api/match",
            "ai": "/api/ai",
            "recommendation": "/api/recommend",
            "analytics": "/api/analytics",
        },
    }


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "service": settings.SERVICE_NAME,
        "version": "1.0.0",
    }


# Include Routers
app.include_router(matching_router, prefix="/api/match", tags=["Matching"])
app.include_router(matching_router, prefix="/api/ai", tags=["AI Matching & Copilot"])
app.include_router(recommendation_router, prefix="/api/recommend", tags=["Recommendations"])
app.include_router(analytics_router, prefix="/api/analytics", tags=["Analytics"])


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host=settings.HOST, port=settings.PORT, reload=settings.DEBUG)
