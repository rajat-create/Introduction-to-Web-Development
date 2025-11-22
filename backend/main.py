from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer
from sqlalchemy.orm import Session
import uvicorn

from .config import settings
from .database import engine, get_db
from .models import Base
from .auth import get_current_active_user, rate_limiter

# Create database tables
Base.metadata.create_all(bind=engine)

# FastAPI app instance
app = FastAPI(
    title="AI Financial Advisor API",
    description="A comprehensive AI-powered financial advisor application",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Import routers
from .routers import auth, users, transactions, categories, investments, bills, budgets, advisor

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["authentication"])
app.include_router(users.router, prefix="/api/users", tags=["users"])
app.include_router(transactions.router, prefix="/api/transactions", tags=["transactions"])
app.include_router(categories.router, prefix="/api/categories", tags=["categories"])
app.include_router(investments.router, prefix="/api/investments", tags=["investments"])
app.include_router(bills.router, prefix="/api/bills", tags=["bills"])
app.include_router(budgets.router, prefix="/api/budgets", tags=["budgets"])
app.include_router(advisor.router, prefix="/api/advisor", tags=["ai-advisor"])

@app.get("/")
async def root():
    """Root endpoint."""
    return {"message": "AI Financial Advisor API", "version": "1.0.0"}

@app.get("/api/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "timestamp": "2024-01-01T00:00:00Z"}

@app.middleware("http")
async def rate_limit_middleware(request, call_next):
    """Apply rate limiting to API endpoints."""
    # Get client IP for rate limiting
    client_ip = request.client.host
    
    # Apply rate limiting (100 requests per minute per IP)
    if not rate_limiter.is_allowed(client_ip, 100, 60):
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Rate limit exceeded"
        )
    
    response = await call_next(request)
    return response

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.debug
    )