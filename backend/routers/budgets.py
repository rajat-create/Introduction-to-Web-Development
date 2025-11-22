from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
import uuid
from datetime import date

from ..database import get_db
from ..models import User, Budget, Category, Transaction
from ..schemas import (
    BudgetCreate,
    BudgetUpdate,
    BudgetResponse
)
from ..auth import get_current_active_user

router = APIRouter()

@router.get("/", response_model=List[BudgetResponse])
async def get_budgets(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get user's budgets."""
    budgets = db.query(Budget).filter(Budget.user_id == current_user.id).all()
    return budgets

@router.post("/", response_model=BudgetResponse, status_code=status.HTTP_201_CREATED)
async def create_budget(
    budget: BudgetCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Create a new budget."""
    # Verify category belongs to user if provided
    if budget.category_id:
        category = db.query(Category).filter(
            Category.id == budget.category_id,
            Category.user_id == current_user.id
        ).first()
        if not category:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid category"
            )
    
    db_budget = Budget(
        user_id=current_user.id,
        category_id=budget.category_id,
        amount=budget.amount,
        period=budget.period,
        start_date=budget.start_date,
        end_date=budget.end_date
    )
    
    db.add(db_budget)
    db.commit()
    db.refresh(db_budget)
    
    return db_budget

@router.get("/status")
async def get_budget_status(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get current budget status with spending."""
    budgets = db.query(Budget).filter(Budget.user_id == current_user.id).all()
    
    budget_status = []
    for budget in budgets:
        # Calculate spent amount for this budget period
        spent_query = db.query(Transaction).filter(
            Transaction.user_id == current_user.id,
            Transaction.type == "expense",
            Transaction.transaction_date >= budget.start_date,
            Transaction.transaction_date <= budget.end_date
        )
        
        if budget.category_id:
            spent_query = spent_query.filter(Transaction.category_id == budget.category_id)
        
        spent_amount = db.query(db.query(Transaction).filter(
            Transaction.user_id == current_user.id,
            Transaction.type == "expense",
            Transaction.transaction_date >= budget.start_date,
            Transaction.transaction_date <= budget.end_date
        ).with_entities(db.func.sum(Transaction.amount)).scalar() or 0)
        
        remaining = budget.amount - spent_amount
        percentage_used = (spent_amount / budget.amount * 100) if budget.amount > 0 else 0
        
        budget_status.append({
            "budget_id": str(budget.id),
            "category_name": budget.category.name if budget.category else "All Categories",
            "budget_amount": float(budget.amount),
            "spent_amount": float(spent_amount),
            "remaining_amount": float(remaining),
            "percentage_used": float(percentage_used),
            "status": "over" if percentage_used > 100 else "warning" if percentage_used > 80 else "good"
        })
    
    return {"budgets": budget_status}