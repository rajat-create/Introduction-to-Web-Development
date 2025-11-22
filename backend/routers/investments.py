from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
import uuid
from datetime import date

from ..database import get_db
from ..models import User, Investment
from ..schemas import (
    InvestmentCreate,
    InvestmentUpdate,
    InvestmentResponse,
    PortfolioSummary
)
from ..auth import get_current_active_user

router = APIRouter()

@router.get("/", response_model=List[InvestmentResponse])
async def get_investments(
    asset_type: Optional[str] = None,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get user's investments."""
    query = db.query(Investment).filter(Investment.user_id == current_user.id)
    
    if asset_type:
        query = query.filter(Investment.asset_type == asset_type)
    
    investments = query.all()
    return investments

@router.post("/", response_model=InvestmentResponse, status_code=status.HTTP_201_CREATED)
async def create_investment(
    investment: InvestmentCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Create a new investment."""
    db_investment = Investment(
        user_id=current_user.id,
        asset_type=investment.asset_type,
        symbol=investment.symbol,
        name=investment.name,
        quantity=investment.quantity,
        purchase_price=investment.purchase_price,
        purchase_date=investment.purchase_date
    )
    
    db.add(db_investment)
    db.commit()
    db.refresh(db_investment)
    
    return db_investment

@router.get("/portfolio-summary", response_model=PortfolioSummary)
async def get_portfolio_summary(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get portfolio summary with current values."""
    # Placeholder implementation
    return PortfolioSummary(
        total_value=10000.00,
        total_invested=8000.00,
        total_gain_loss=2000.00,
        gain_loss_percentage=25.0,
        asset_allocation=[],
        top_performers=[],
        worst_performers=[]
    )

@router.get("/recommendations")
async def get_investment_recommendations(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get AI-powered investment recommendations."""
    # Placeholder for AI recommendations
    return {
        "recommendations": [
            {
                "type": "diversification",
                "suggestion": "Consider adding bonds to reduce portfolio risk",
                "confidence": 0.85
            }
        ]
    }