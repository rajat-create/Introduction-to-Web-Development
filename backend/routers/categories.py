from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
import uuid

from ..database import get_db
from ..models import User, Category
from ..schemas import (
    CategoryCreate, 
    CategoryUpdate, 
    CategoryResponse,
    TransactionType
)
from ..auth import get_current_active_user

router = APIRouter()

@router.get("/", response_model=List[CategoryResponse])
async def get_categories(
    transaction_type: TransactionType = None,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get user's categories."""
    query = db.query(Category).filter(Category.user_id == current_user.id)
    
    if transaction_type:
        query = query.filter(Category.type == transaction_type)
    
    categories = query.all()
    return categories

@router.post("/", response_model=CategoryResponse, status_code=status.HTTP_201_CREATED)
async def create_category(
    category: CategoryCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Create a new category."""
    db_category = Category(
        user_id=current_user.id,
        name=category.name,
        type=category.type,
        budget_limit=category.budget_limit,
        color=category.color,
        icon=category.icon
    )
    
    db.add(db_category)
    db.commit()
    db.refresh(db_category)
    
    return db_category

@router.get("/{category_id}", response_model=CategoryResponse)
async def get_category(
    category_id: uuid.UUID,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get a specific category."""
    category = db.query(Category).filter(
        Category.id == category_id,
        Category.user_id == current_user.id
    ).first()
    
    if not category:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )
    
    return category

@router.put("/{category_id}", response_model=CategoryResponse)
async def update_category(
    category_id: uuid.UUID,
    category_update: CategoryUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Update a category."""
    category = db.query(Category).filter(
        Category.id == category_id,
        Category.user_id == current_user.id
    ).first()
    
    if not category:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )
    
    update_data = category_update.dict(exclude_unset=True)
    
    for field, value in update_data.items():
        setattr(category, field, value)
    
    db.commit()
    db.refresh(category)
    
    return category

@router.delete("/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_category(
    category_id: uuid.UUID,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Delete a category."""
    category = db.query(Category).filter(
        Category.id == category_id,
        Category.user_id == current_user.id
    ).first()
    
    if not category:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )
    
    # Check if category has transactions
    from ..models import Transaction
    transaction_count = db.query(Transaction).filter(
        Transaction.category_id == category_id
    ).count()
    
    if transaction_count > 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot delete category with existing transactions"
        )
    
    db.delete(category)
    db.commit()
    
    return None

@router.get("/default/expense", response_model=List[CategoryResponse])
async def get_default_expense_categories():
    """Get default expense categories for new users."""
    default_categories = [
        {"name": "Housing", "color": "#FF6B6B", "icon": "home"},
        {"name": "Food & Dining", "color": "#4ECDC4", "icon": "utensils"},
        {"name": "Transportation", "color": "#45B7D1", "icon": "car"},
        {"name": "Shopping", "color": "#96CEB4", "icon": "shopping-bag"},
        {"name": "Entertainment", "color": "#FFEAA7", "icon": "film"},
        {"name": "Healthcare", "color": "#DDA0DD", "icon": "heart"},
        {"name": "Education", "color": "#98D8C8", "icon": "book"},
        {"name": "Personal Care", "color": "#FFB6C1", "icon": "user"},
        {"name": "Travel", "color": "#87CEEB", "icon": "plane"},
        {"name": "Savings & Investment", "color": "#90EE90", "icon": "piggy-bank"},
        {"name": "Debt Payments", "color": "#FFA07A", "icon": "credit-card"},
        {"name": "Gifts & Donations", "color": "#E6E6FA", "icon": "gift"},
    ]
    
    return [
        CategoryResponse(
            id=uuid.uuid4(),
            user_id=uuid.uuid4(),  # Placeholder
            name=cat["name"],
            type=TransactionType.EXPENSE,
            color=cat["color"],
            icon=cat["icon"],
            created_at=None,
            updated_at=None
        )
        for cat in default_categories
    ]

@router.get("/default/income", response_model=List[CategoryResponse])
async def get_default_income_categories():
    """Get default income categories for new users."""
    default_categories = [
        {"name": "Salary", "color": "#2ECC71", "icon": "briefcase"},
        {"name": "Freelance", "color": "#3498DB", "icon": "laptop"},
        {"name": "Investment Returns", "color": "#9B59B6", "icon": "chart-line"},
        {"name": "Business Income", "color": "#E67E22", "icon": "store"},
        {"name": "Rental Income", "color": "#1ABC9C", "icon": "building"},
        {"name": "Side Hustle", "color": "#F39C12", "icon": "clock"},
        {"name": "Gifts", "color": "#E74C3C", "icon": "gift"},
        {"name": "Other Income", "color": "#95A5A6", "icon": "plus"},
    ]
    
    return [
        CategoryResponse(
            id=uuid.uuid4(),
            user_id=uuid.uuid4(),  # Placeholder
            name=cat["name"],
            type=TransactionType.INCOME,
            color=cat["color"],
            icon=cat["icon"],
            created_at=None,
            updated_at=None
        )
        for cat in default_categories
    ]