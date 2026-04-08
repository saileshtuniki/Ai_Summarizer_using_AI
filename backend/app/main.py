"""
Application entrypoint.

Creates FastAPI app, includes routers, and initializes database.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.core.database import Base, engine
from app.routers import auth, summarize, health

# Create all tables on startup (simple approach, fine for a portfolio project)
Base.metadata.create_all(bind=engine)

settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    description="Backend API that uses Google Gemini to summarize long text and articles.",
)

# CORS (allow all origins for dev; tighten in production)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)

# Include routers
app.include_router(auth.router)
app.include_router(summarize.router)
app.include_router(health.router)
