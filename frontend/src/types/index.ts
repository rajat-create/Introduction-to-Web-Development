export interface User {
  id: string;
  email: string;
  full_name?: string;
  monthly_income?: number;
  risk_tolerance?: 'low' | 'medium' | 'high';
  financial_goals?: Record<string, any>;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  updated_at?: string;
}

export interface Category {
  id: string;
  user_id: string;
  name: string;
  type: 'income' | 'expense';
  budget_limit?: number;
  color?: string;
  icon?: string;
  created_at: string;
  updated_at?: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  amount: number;
  type: 'income' | 'expense';
  category_id?: string;
  description?: string;
  merchant?: string;
  transaction_date: string;
  is_recurring: boolean;
  created_at: string;
  updated_at?: string;
  category?: Category;
}

export interface Investment {
  id: string;
  user_id: string;
  asset_type: 'stock' | 'crypto' | 'mutual_fund' | 'bond' | 'real_estate';
  symbol?: string;
  name?: string;
  quantity: number;
  purchase_price: number;
  purchase_date: string;
  current_price?: number;
  last_updated?: string;
  created_at: string;
  updated_at?: string;
}

export interface Bill {
  id: string;
  user_id: string;
  name: string;
  amount: number;
  due_day: number;
  frequency: 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  category_id?: string;
  auto_pay: boolean;
  reminder_days: number;
  is_active: boolean;
  last_paid_date?: string;
  created_at: string;
  updated_at?: string;
  category?: Category;
}

export interface Budget {
  id: string;
  user_id: string;
  category_id?: string;
  amount: number;
  period: 'weekly' | 'monthly' | 'yearly';
  start_date: string;
  end_date: string;
  created_at: string;
  updated_at?: string;
  category?: Category;
}

export interface SpendingAnalytics {
  total_income: number;
  total_expenses: number;
  net_income: number;
  category_breakdown: Array<{
    category: string;
    amount: number;
    count: number;
  }>;
  monthly_trend: Array<{
    month: string;
    income: number;
    expenses: number;
    net: number;
  }>;
}

export interface PortfolioSummary {
  total_value: number;
  total_invested: number;
  total_gain_loss: number;
  gain_loss_percentage: number;
  asset_allocation: Array<{
    type: string;
    value: number;
    percentage: number;
  }>;
  top_performers: Array<{
    name: string;
    symbol: string;
    gain_loss_percentage: number;
  }>;
  worst_performers: Array<{
    name: string;
    symbol: string;
    gain_loss_percentage: number;
  }>;
}

export interface ChatMessage {
  message: string;
  response: string;
  suggestions?: string[];
  follow_up_questions?: string[];
  timestamp: string;
}

export interface FinancialInsight {
  type: string;
  title: string;
  description: string;
  severity: 'info' | 'warning' | 'error';
  actionable: boolean;
}

export interface Recommendation {
  category: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  potential_savings?: number;
  potential_return?: number;
}