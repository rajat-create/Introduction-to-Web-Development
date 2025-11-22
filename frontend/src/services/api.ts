import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refresh_token: refreshToken,
          });

          const { access_token, refresh_token: new_refresh_token } = response.data;
          localStorage.setItem('access_token', access_token);
          localStorage.setItem('refresh_token', new_refresh_token);

          // Retry the original request with new token
          originalRequest.headers.Authorization = `Bearer ${access_token}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed, redirect to login
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  
  register: (userData: any) =>
    api.post('/auth/register', userData),
  
  refreshToken: (refreshToken: string) =>
    api.post('/auth/refresh', { refresh_token: refreshToken }),
  
  getCurrentUser: () =>
    api.get('/auth/me'),
  
  logout: () =>
    api.post('/auth/logout'),
};

// User APIs
export const userAPI = {
  getProfile: () =>
    api.get('/users/me'),
  
  updateProfile: (userData: any) =>
    api.put('/users/me', userData),
  
  deleteAccount: () =>
    api.delete('/users/me'),
};

// Transaction APIs
export const transactionAPI = {
  getTransactions: (params?: any) =>
    api.get('/transactions', { params }),
  
  createTransaction: (transactionData: any) =>
    api.post('/transactions', transactionData),
  
  getTransaction: (id: string) =>
    api.get(`/transactions/${id}`),
  
  updateTransaction: (id: string, transactionData: any) =>
    api.put(`/transactions/${id}`, transactionData),
  
  deleteTransaction: (id: string) =>
    api.delete(`/transactions/${id}`),
  
  getSpendingAnalytics: (params?: any) =>
    api.get('/transactions/analytics/summary', { params }),
  
  importTransactions: (fileData: any) =>
    api.post('/transactions/import', fileData),
};

// Category APIs
export const categoryAPI = {
  getCategories: (params?: any) =>
    api.get('/categories', { params }),
  
  createCategory: (categoryData: any) =>
    api.post('/categories', categoryData),
  
  getCategory: (id: string) =>
    api.get(`/categories/${id}`),
  
  updateCategory: (id: string, categoryData: any) =>
    api.put(`/categories/${id}`, categoryData),
  
  deleteCategory: (id: string) =>
    api.delete(`/categories/${id}`),
  
  getDefaultExpenseCategories: () =>
    api.get('/categories/default/expense'),
  
  getDefaultIncomeCategories: () =>
    api.get('/categories/default/income'),
};

// Investment APIs
export const investmentAPI = {
  getInvestments: (params?: any) =>
    api.get('/investments', { params }),
  
  createInvestment: (investmentData: any) =>
    api.post('/investments', investmentData),
  
  getPortfolioSummary: () =>
    api.get('/investments/portfolio-summary'),
  
  getRecommendations: () =>
    api.get('/investments/recommendations'),
};

// Bill APIs
export const billAPI = {
  getBills: (params?: any) =>
    api.get('/bills', { params }),
  
  createBill: (billData: any) =>
    api.post('/bills', billData),
  
  getUpcomingBills: (params?: any) =>
    api.get('/bills/upcoming', { params }),
  
  markBillPaid: (id: string, paymentDate: string) =>
    api.post(`/bills/${id}/mark-paid`, { payment_date: paymentDate }),
};

// Budget APIs
export const budgetAPI = {
  getBudgets: () =>
    api.get('/budgets'),
  
  createBudget: (budgetData: any) =>
    api.post('/budgets', budgetData),
  
  getBudgetStatus: () =>
    api.get('/budgets/status'),
};

// AI Advisor APIs
export const advisorAPI = {
  chat: (message: string, context?: any) =>
    api.post('/advisor/chat', { message, context }),
  
  getInsights: () =>
    api.get('/advisor/insights'),
  
  getRecommendations: () =>
    api.get('/advisor/recommendations'),
  
  analyzeScenario: (scenarioData: any) =>
    api.post('/advisor/scenario-analysis', scenarioData),
};

export default api;