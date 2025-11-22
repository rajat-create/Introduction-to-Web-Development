from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
import uuid
from datetime import date, datetime, timedelta

from ..database import get_db
from ..models import User, Bill
from ..schemas import (
    BillCreate,
    BillUpdate,
    BillResponse
)
from ..auth import get_current_active_user

router = APIRouter()

@router.get("/", response_model=List[BillResponse])
async def get_bills(
    is_active: Optional[bool] = None,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get user's bills."""
    query = db.query(Bill).filter(Bill.user_id == current_user.id)
    
    if is_active is not None:
        query = query.filter(Bill.is_active == is_active)
    
    bills = query.all()
    return bills

@router.post("/", response_model=BillResponse, status_code=status.HTTP_201_CREATED)
async def create_bill(
    bill: BillCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Create a new bill."""
    db_bill = Bill(
        user_id=current_user.id,
        name=bill.name,
        amount=bill.amount,
        due_day=bill.due_day,
        frequency=bill.frequency,
        category_id=bill.category_id,
        auto_pay=bill.auto_pay,
        reminder_days=bill.reminder_days,
        is_active=bill.is_active
    )
    
    db.add(db_bill)
    db.commit()
    db.refresh(db_bill)
    
    return db_bill

@router.get("/upcoming", response_model=List[BillResponse])
async def get_upcoming_bills(
    days_ahead: int = 30,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get upcoming bills within specified days."""
    today = date.today()
    end_date = today + timedelta(days=days_ahead)
    
    upcoming_bills = []
    bills = db.query(Bill).filter(
        Bill.user_id == current_user.id,
        Bill.is_active == True
    ).all()
    
    for bill in bills:
        # Calculate next due date based on frequency
        next_due = calculate_next_due_date(bill, today)
        if next_due and today <= next_due <= end_date:
            upcoming_bills.append(bill)
    
    return upcoming_bills

def calculate_next_due_date(bill: Bill, reference_date: date) -> Optional[date]:
    """Calculate the next due date for a bill."""
    if not bill.is_active:
        return None
    
    # Simple implementation for monthly bills
    if bill.frequency == "monthly":
        current_month = reference_date.replace(day=bill.due_day)
        if current_month < reference_date:
            # Next month
            next_month = reference_date.month + 1 if reference_date.month < 12 else 1
            next_year = reference_date.year if reference_date.month < 12 else reference_date.year + 1
            return date(next_year, next_month, bill.due_day)
        return current_month
    
    # Add logic for other frequencies
    return None

@router.post("/{bill_id}/mark-paid")
async def mark_bill_paid(
    bill_id: uuid.UUID,
    payment_date: date,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Mark a bill as paid."""
    bill = db.query(Bill).filter(
        Bill.id == bill_id,
        Bill.user_id == current_user.id
    ).first()
    
    if not bill:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Bill not found"
        )
    
    bill.last_paid_date = payment_date
    db.commit()
    
    return {"message": "Bill marked as paid"}