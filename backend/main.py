"""
Sentiment Analysis Backend - FastAPI Application
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from ml.model import sentiment_model
from routes.analysis import router as analysis_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize ML model on startup."""
    print("🚀 Starting Sentiment Analysis API...")
    sentiment_model.initialize()
    print("✅ Model ready! Server is running.")
    yield
    print("👋 Shutting down...")


app = FastAPI(
    title="Sentiment Analysis API",
    description="Analyze sentiment in social media text using ML",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(analysis_router)


@app.get("/")
async def root():
    return {
        "message": "Sentiment Analysis API is running!",
        "docs": "/docs",
        "endpoints": [
            "POST /api/analyze",
            "POST /api/analyze/batch",
            "GET /api/history",
            "GET /api/stats",
            "GET /api/wordcloud",
            "POST /api/chatbot",
            "GET /api/model-info",
        ],
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
