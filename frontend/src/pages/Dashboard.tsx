import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  CreditCard,
  AlertTriangle,
  Target,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';

interface DashboardStats {
  totalIncome: number;
  totalExpenses: number;
  netIncome: number;
  savingsRate: number;
}

interface RecentTransaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  date: string;
  category: string;
}

interface UpcomingBill {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  daysUntilDue: number;
}

const Dashboard: React.FC = () => {
  const { user } = useAuthStore();
  const [stats, setStats] = useState<DashboardStats>({
    totalIncome: 5000,
    totalExpenses: 3200,
    netIncome: 1800,
    savingsRate: 36,
  });
  const [recentTransactions, setRecentTransactions] = useState<RecentTransaction[]>([
    {
      id: '1',
      description: 'Grocery Store',
      amount: 125.50,
      type: 'expense',
      date: '2024-01-15',
      category: 'Food & Dining',
    },
    {
      id: '2',
      description: 'Monthly Salary',
      amount: 3000.00,
      type: 'income',
      date: '2024-01-14',
      category: 'Salary',
    },
    {
      id: '3',
      description: 'Electric Bill',
      amount: 85.00,
      type: 'expense',
      date: '2024-01-13',
      category: 'Utilities',
    },
  ]);
  const [upcomingBills, setUpcomingBills] = useState<UpcomingBill[]>([
    {
      id: '1',
      name: 'Rent Payment',
      amount: 1200.00,
      dueDate: '2024-02-01',
      daysUntilDue: 15,
    },
    {
      id: '2',
      name: 'Internet Bill',
      amount: 60.00,
      dueDate: '2024-01-25',
      daysUntilDue: 10,
    },
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const StatCard: React.FC<{
    title: string;
    value: string;
    change?: number;
    icon: React.ReactNode;
    trend?: 'up' | 'down';
  }> = ({ title, value, change, icon, trend }) => (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          {change !== undefined && (
            <div className={`flex items-center mt-2 text-sm ${
              trend === 'up' ? 'text-green-600' : 'text-red-600'
            }`}>
              {trend === 'up' ? <ArrowUpRight className="h-4 w-4 mr-1" /> : <ArrowDownRight className="h-4 w-4 mr-1" />}
              {Math.abs(change)}% from last month
            </div>
          )}
        </div>
        <div className="flex-shrink-0">
          <div className="h-12 w-12 flex items-center justify-center rounded-full bg-gray-100">
            {icon}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.full_name || 'User'}! 👋
        </h1>
        <p className="text-gray-600 mt-1">
          Here's your financial overview for this month.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Income"
          value={formatCurrency(stats.totalIncome)}
          change={12}
          trend="up"
          icon={<DollarSign className="h-6 w-6 text-green-600" />}
        />
        <StatCard
          title="Total Expenses"
          value={formatCurrency(stats.totalExpenses)}
          change={8}
          trend="up"
          icon={<CreditCard className="h-6 w-6 text-red-600" />}
        />
        <StatCard
          title="Net Income"
          value={formatCurrency(stats.netIncome)}
          change={5}
          trend="up"
          icon={<TrendingUp className="h-6 w-6 text-blue-600" />}
        />
        <StatCard
          title="Savings Rate"
          value={`${stats.savingsRate}%`}
          change={3}
          trend="up"
          icon={<Target className="h-6 w-6 text-purple-600" />}
        />
      </div>

      {/* Charts and Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spending Chart */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Spending Overview
          </h2>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center">
              <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500">Spending chart will be displayed here</p>
              <p className="text-sm text-gray-400 mt-1">Integration with chart library needed</p>
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            AI Insights 💡
          </h2>
          <div className="space-y-3">
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-start">
                <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 mr-2 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-yellow-800">
                    High Spending Alert
                  </p>
                  <p className="text-xs text-yellow-700 mt-1">
                    Your entertainment spending is 25% higher this month
                  </p>
                </div>
              </div>
            </div>
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start">
                <TrendingUp className="h-5 w-5 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-green-800">
                    Great Savings!
                  </p>
                  <p className="text-xs text-green-700 mt-1">
                    You saved 36% of your income this month
                  </p>
                </div>
              </div>
            </div>
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start">
                <Target className="h-5 w-5 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-blue-800">
                    Investment Opportunity
                  </p>
                  <p className="text-xs text-blue-700 mt-1">
                    Consider investing extra $500 in index funds
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Recent Transactions
            </h2>
            <a href="/app/transactions" className="text-sm text-blue-600 hover:text-blue-800">
              View all
            </a>
          </div>
          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div className="flex items-center">
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center mr-3 ${
                    transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {transaction.type === 'income' ? (
                      <TrendingUp className="h-5 w-5 text-green-600" />
                    ) : (
                      <TrendingDown className="h-5 w-5 text-red-600" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {transaction.description}
                    </p>
                    <p className="text-xs text-gray-500">
                      {transaction.category} • {formatDate(transaction.date)}
                    </p>
                  </div>
                </div>
                <div className={`text-sm font-semibold ${
                  transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Bills */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Upcoming Bills
            </h2>
            <a href="/app/bills" className="text-sm text-blue-600 hover:text-blue-800">
              View all
            </a>
          </div>
          <div className="space-y-3">
            {upcomingBills.map((bill) => (
              <div key={bill.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div className="flex items-center">
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center mr-3 ${
                    bill.daysUntilDue <= 3 ? 'bg-red-100' : bill.daysUntilDue <= 7 ? 'bg-yellow-100' : 'bg-blue-100'
                  }`}>
                    <AlertTriangle className={`h-5 w-5 ${
                      bill.daysUntilDue <= 3 ? 'text-red-600' : bill.daysUntilDue <= 7 ? 'text-yellow-600' : 'text-blue-600'
                    }`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {bill.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      Due {formatDate(bill.dueDate)} • {bill.daysUntilDue} days
                    </p>
                  </div>
                </div>
                <div className="text-sm font-semibold text-gray-900">
                  {formatCurrency(bill.amount)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;