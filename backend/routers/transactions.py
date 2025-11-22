from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import func, desc
from typing import List, Optional
import uuid
from datetime import date, datetime, timedelta

from ..database import get_db
from ..models import User, Transaction, Category
from ..schemas import (
    TransactionCreate,
    TransactionUpdate,
    TransactionResponse,
    SpendingAnalytics,
    TransactionType
)
from ..auth import get_current_active_user

router = APIRouter()

@router.get("/", response_model=List[TransactionResponse])
async def get_transactions(
    category_id: Optional[uuid.UUID] = None,
    transaction_type: Optional[TransactionType] = None,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    limit: int = Query(50, le=100),
    offset: int = Query(0, ge=0),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get user's transactions with filters."""
    query = db.query(Transaction).filter(Transaction.user_id == current_user.id)
    
    if category_id:
        query = query.filter(Transaction.category_id == category_id)
    
    if transaction_type:
        query = query.filter(Transaction.type == transaction_type)
    
    if start_date:
        query = query.filter(Transaction.transaction_date >= start_date)
    
    if end_date:
        query = query.filter(Transaction.transaction_date <= end_date)
    
    transactions = query.order_by(desc(Transaction.transaction_date)).offset(offset).limit(limit).all()
    return transactions

@router.post("/", response_model=TransactionResponse, status_code=status.HTTP_201_CREATED)
async def create_transaction(
    transaction: TransactionCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Create a new transaction."""
    # Verify category belongs to user if provided
    if transaction.category_id:
        category = db.query(Category).filter(
            Category.id == transaction.category_id,
            Category.user_id == current_user.id
        ).first()
        if not category:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid category"
            )
    
    db_transaction = Transaction(
        user_id=current_user.id,
        amount=transaction.amount,
        type=transaction.type,
        category_id=transaction.category_id,
        description=transaction.description,
        merchant=transaction.merchant,
        transaction_date=transaction.transaction_date,
        is_recurring=transaction.is_recurring
    )
    
    db.add(db_transaction)
    db.commit()
    db.refresh(db_transaction)
    
    return db_transaction

@router.get("/{transaction_id}", response_model=TransactionResponse)
async def get_transaction(
    transaction_id: uuid.UUID,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get a specific transaction."""
    transaction = db.query(Transaction).filter(
        Transaction.id == transaction_id,
        Transaction.user_id == current_user.id
    ).first()
    
    if not transaction:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Transaction not found"
        )
    
    return transaction

@router.put("/{transaction_id}", response_model=TransactionResponse)
async def update_transaction(
    transaction_id: uuid.UUID,
    transaction_update: TransactionUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Update a transaction."""
    transaction = db.query(Transaction).filter(
        Transaction.id == transaction_id,
        Transaction.user_id == current_user.id
    ).first()
    
    if not transaction:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Transaction not found"
        )
    
    # Verify category belongs to user if provided
    if transaction_update.category_id:
        category = db.query(Category).filter(
            Category.id == transaction_update.category_id,
            Category.user_id == current_user.id
        ).first()
        if not category:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid category"
            )
    
    update_data = transaction_update.dict(exclude_unset=True)
    
    for field, value in update_data.items():
        setattr(transaction, field, value)
    
    db.commit()
    db.refresh(transaction)
    
    return transaction

@router.delete("/{transaction_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_transaction(
    transaction_id: uuid.UUID,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Delete a transaction."""
    transaction = db.query(Transaction).filter(
        Transaction.id == transaction_id,
        Transaction.user_id == current_user.id
    ).first()
    
    if not transaction:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Transaction not found"
        )
    
    db.delete(transaction)
    db.commit()
    
    return None

@router.get("/analytics/summary", response_model=SpendingAnalytics)
async def get_spending_analytics(
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get spending analytics for the user."""
    # Default to last 30 days if no dates provided
    if not start_date:
        start_date = date.today() - timedelta(days=30)
    if not end_date:
        end_date = date.today()
    
    # Total income and expenses
    income_query = db.query(func.sum(Transaction.amount)).filter(
        Transaction.user_id == current_user.id,
        Transaction.type == TransactionType.INCOME,
        Transaction.transaction_date >= start_date,
        Transaction.transaction_date <= end_date
    )
    
    expense_query = db.query(func.sum(Transaction.amount)).filter(
        Transaction.user_id == current_user.id,
        Transaction.type == TransactionType.EXPENSE,
        Transaction.transaction_date >= start_date,
        Transaction.transaction_date <= end_date
    )
    
    total_income = income_query.scalar() or 0
    total_expenses = expense_query.scalar() or 0
    net_income = total_income - total_expenses
    
    # Category breakdown
    category_breakdown = db.query(
        Category.name,
        func.sum(Transaction.amount).label('total'),
        func.count(Transaction.id).label('count')
    ).join(Transaction).filter(
        Transaction.user_id == current_user.id,
        Transaction.type == TransactionType.EXPENSE,
        Transaction.transaction_date >= start_date,
        Transaction.transaction_date <= end_date
    ).group_by(Category.id, Category.name).all()
    
    category_data = [
        {"category": name, "amount": float(total), "count": count}
        for name, total, count in category_breakdown
    ]
    
    # Monthly trend (last 6 months)
    monthly_trend = []
    for i in range(6):
        month_start = (date.today().replace(day=1) - timedelta(days=i*30)).replace(day=1)
        month_end = (month_start + timedelta(days=32)).replace(day=1) - timedelta(days=1)
        
        month_income = db.query(func.sum(Transaction.amount)).filter(
            Transaction.user_id == current_user.id,
            Transaction.type == TransactionType.INCOME,
            Transaction.transaction_date >= month_start,
            Transaction.transaction_date <= month_end
        ).scalar() or 0
        
        month_expenses = db.query(func.sum(Transaction.amount)).filter(
            Transaction.user_id == current_user.id,
            Transaction.type == TransactionType.EXPENSE,
            Transaction.transaction_date >= month_start,
            Transaction.transaction_date <= month_end
        ).scalar() or 0
        
        monthly_trend.append({
            "month": month_start.strftime("%Y-%m"),
            "income": float(month_income),
            "expenses": float(month_expenses),
            "net": float(month_income - month_expenses)
        })
    
    monthly_trend.reverse()  # Show oldest to newest
    
    return SpendingAnalytics(
        total_income=total_income,
        total_expenses=total_expenses,
        net_income=net_income,
        category_breakdown=category_data,
        monthly_trend=monthly_trend
    )

@router.post("/import")
async def import_transactions(
    file_path: str,
    file_type: str,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Import transactions from CSV/PDF file (placeholder)."""
    # This would implement file parsing and transaction creation
    # For now, return a placeholder response
    return {
        "message": "Transaction import started",
        "file_path": file_path,
        "file_type": file_type,
        "status": "processing"
    }