from pydantic import BaseModel, EmailStr, validator
from typing import Optional, List, Dict, Any
from datetime import date, datetime
from decimal import Decimal
import uuid
from enum import Enum

# Enums
class RiskTolerance(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"

class TransactionType(str, Enum):
    INCOME = "income"
    EXPENSE = "expense"

class AssetType(str, Enum):
    STOCK = "stock"
    CRYPTO = "crypto"
    MUTUAL_FUND = "mutual_fund"
    BOND = "bond"
    REAL_ESTATE = "real_estate"

class BillFrequency(str, Enum):
    WEEKLY = "weekly"
    MONTHLY = "monthly"
    QUARTERLY = "quarterly"
    YEARLY = "yearly"

class BudgetPeriod(str, Enum):
    WEEKLY = "weekly"
    MONTHLY = "monthly"
    YEARLY = "yearly"

# Base schemas
class BaseSchema(BaseModel):
    class Config:
        from_attributes = True

# User schemas
class UserBase(BaseSchema):
    email: EmailStr
    full_name: Optional[str] = None
    monthly_income: Optional[Decimal] = None
    risk_tolerance: Optional[RiskTolerance] = None
    financial_goals: Optional[Dict[str, Any]] = None

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseSchema):
    full_name: Optional[str] = None
    monthly_income: Optional[Decimal] = None
    risk_tolerance: Optional[RiskTolerance] = None
    financial_goals: Optional[Dict[str, Any]] = None

class UserResponse(UserBase):
    id: uuid.UUID
    is_active: bool
    is_verified: bool
    created_at: datetime
    updated_at: Optional[datetime] = None

# Authentication schemas
class Token(BaseSchema):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"

class TokenData(BaseSchema):
    email: Optional[str] = None

# Category schemas
class CategoryBase(BaseSchema):
    name: str
    type: TransactionType
    budget_limit: Optional[Decimal] = None
    color: Optional[str] = None
    icon: Optional[str] = None

class CategoryCreate(CategoryBase):
    pass

class CategoryUpdate(BaseSchema):
    name: Optional[str] = None
    budget_limit: Optional[Decimal] = None
    color: Optional[str] = None
    icon: Optional[str] = None

class CategoryResponse(CategoryBase):
    id: uuid.UUID
    user_id: uuid.UUID
    created_at: datetime
    updated_at: Optional[datetime] = None

# Transaction schemas
class TransactionBase(BaseSchema):
    amount: Decimal
    type: TransactionType
    category_id: Optional[uuid.UUID] = None
    description: Optional[str] = None
    merchant: Optional[str] = None
    transaction_date: date
    is_recurring: bool = False

class TransactionCreate(TransactionBase):
    pass

class TransactionUpdate(BaseSchema):
    amount: Optional[Decimal] = None
    category_id: Optional[uuid.UUID] = None
    description: Optional[str] = None
    merchant: Optional[str] = None
    transaction_date: Optional[date] = None
    is_recurring: Optional[bool] = None

class TransactionResponse(TransactionBase):
    id: uuid.UUID
    user_id: uuid.UUID
    created_at: datetime
    updated_at: Optional[datetime] = None
    category: Optional[CategoryResponse] = None

# Investment schemas
class InvestmentBase(BaseSchema):
    asset_type: AssetType
    symbol: Optional[str] = None
    name: Optional[str] = None
    quantity: Decimal
    purchase_price: Decimal
    purchase_date: date

class InvestmentCreate(InvestmentBase):
    pass

class InvestmentUpdate(BaseSchema):
    asset_type: Optional[AssetType] = None
    symbol: Optional[str] = None
    name: Optional[str] = None
    quantity: Optional[Decimal] = None
    purchase_price: Optional[Decimal] = None
    purchase_date: Optional[date] = None

class InvestmentResponse(InvestmentBase):
    id: uuid.UUID
    user_id: uuid.UUID
    current_price: Optional[Decimal] = None
    last_updated: Optional[datetime] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

# Bill schemas
class BillBase(BaseSchema):
    name: str
    amount: Decimal
    due_day: int
    frequency: BillFrequency
    category_id: Optional[uuid.UUID] = None
    auto_pay: bool = False
    reminder_days: int = 3
    is_active: bool = True

class BillCreate(BillBase):
    pass

class BillUpdate(BaseSchema):
    name: Optional[str] = None
    amount: Optional[Decimal] = None
    due_day: Optional[int] = None
    frequency: Optional[BillFrequency] = None
    category_id: Optional[uuid.UUID] = None
    auto_pay: Optional[bool] = None
    reminder_days: Optional[int] = None
    is_active: Optional[bool] = None

class BillResponse(BillBase):
    id: uuid.UUID
    user_id: uuid.UUID
    last_paid_date: Optional[date] = None
    created_at: datetime
    updated_at: Optional[datetime] = None
    category: Optional[CategoryResponse] = None

# Budget schemas
class BudgetBase(BaseSchema):
    category_id: Optional[uuid.UUID] = None
    amount: Decimal
    period: BudgetPeriod
    start_date: date
    end_date: date

class BudgetCreate(BudgetBase):
    pass

class BudgetUpdate(BaseSchema):
    category_id: Optional[uuid.UUID] = None
    amount: Optional[Decimal] = None
    period: Optional[BudgetPeriod] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None

class BudgetResponse(BudgetBase):
    id: uuid.UUID
    user_id: uuid.UUID
    created_at: datetime
    updated_at: Optional[datetime] = None
    category: Optional[CategoryResponse] = None

# Analytics schemas
class SpendingAnalytics(BaseSchema):
    total_income: Decimal
    total_expenses: Decimal
    net_income: Decimal
    category_breakdown: List[Dict[str, Any]]
    monthly_trend: List[Dict[str, Any]]

class PortfolioSummary(BaseSchema):
    total_value: Decimal
    total_invested: Decimal
    total_gain_loss: Decimal
    gain_loss_percentage: Decimal
    asset_allocation: List[Dict[str, Any]]
    top_performers: List[Dict[str, Any]]
    worst_performers: List[Dict[str, Any]]

# AI Advisor schemas
class ChatMessage(BaseSchema):
    message: str
    timestamp: datetime

class ChatRequest(BaseSchema):
    message: str
    context: Optional[Dict[str, Any]] = None

class ChatResponse(BaseSchema):
    response: str
    suggestions: Optional[List[str]] = None
    follow_up_questions: Optional[List[str]] = None

# Import schemas
class TransactionImport(BaseSchema):
    file_path: str
    file_type: str  # csv, pdf, etc.