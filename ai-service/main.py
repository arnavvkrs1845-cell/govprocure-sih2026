# GovProcure AI Service — Entry Point
# FastAPI application for AI/ML matching, recommendations, and analytics
# Run: uvicorn main:app --reload --port 8000
# TODO: Implement all route handlers and ML pipelines

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# TODO: Import routers
# from app.routes.matching import router as matching_router
# from app.routes.recommendation import router as recommendation_router
# from app.routes.analytics import router as analytics_router

app = FastAPI(
    title="GovProcure AI Service",
    description="AI/ML microservice for smart matching, recommendations, and analytics",
    version="0.1.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "govprocure-ai",
        "version": "0.1.0",
    }


# TODO: Include routers
# app.include_router(matching_router, prefix="/api/match", tags=["Matching"])
# app.include_router(recommendation_router, prefix="/api/recommend", tags=["Recommendations"])
# app.include_router(analytics_router, prefix="/api/analytics", tags=["Analytics"])


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
