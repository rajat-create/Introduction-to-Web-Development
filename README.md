# AI Financial Advisor - Full Stack Application

A comprehensive AI-powered financial advisor application that helps users manage their personal finances through intelligent spending analysis, investment recommendations, and automated bill tracking.

## 🚀 Features

### Core Functionality
- **User Authentication**: Secure JWT-based authentication with email verification
- **Transaction Management**: Manual entry and CSV/PDF import with AI categorization
- **Budget Tracking**: Create and monitor budgets with real-time alerts
- **Investment Portfolio**: Track investments with real-time price updates and AI recommendations
- **Bill Management**: Automated bill tracking with payment reminders
- **AI Financial Advisor**: Natural language interface for personalized financial advice

### Technical Features
- **RESTful API**: FastAPI backend with automatic OpenAPI documentation
- **Modern Frontend**: React with TypeScript, Tailwind CSS, and responsive design
- **Database**: PostgreSQL with SQLAlchemy ORM
- **Caching**: Redis for performance optimization
- **Background Tasks**: Celery for bill reminders and data processing
- **Security**: JWT authentication, rate limiting, and input validation

## 🛠 Tech Stack

### Backend
- **Framework**: FastAPI
- **Database**: PostgreSQL with SQLAlchemy
- **Authentication**: JWT tokens with bcrypt
- **Task Queue**: Celery with Redis
- **AI Integration**: OpenAI API
- **Financial APIs**: Alpha Vantage, Finnhub

### Frontend
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Charts**: Recharts
- **HTTP Client**: Axios
- **UI Components**: Headless UI + Lucide Icons

### Infrastructure
- **Containerization**: Docker with Docker Compose
- **Database Migrations**: Alembic
- **Development Tools**: Hot reload, ESLint, Prettier

## 📋 Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)
- Python 3.11+ (for local development)
- PostgreSQL 15+ (for local development)
- Redis 7+ (for local development)

## 🚀 Quick Start

### Using Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-financial-advisor
   ```

2. **Set up environment variables**
   ```bash
   cp backend/.env.example backend/.env
   # Edit backend/.env with your configuration
   ```

3. **Start the application**
   ```bash
   docker-compose up --build
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/api/docs

### Local Development Setup

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. **Run database migrations**
   ```bash
   alembic upgrade head
   ```

6. **Start the backend server**
   ```bash
   uvicorn main:app --reload
   ```

#### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the frontend server**
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```
ai-financial-advisor/
├── backend/
│   ├── routers/          # API route handlers
│   ├── models/           # SQLAlchemy models
│   ├── schemas/          # Pydantic schemas
│   ├── auth.py           # Authentication logic
│   ├── config.py         # Configuration settings
│   ├── database.py       # Database connection
│   ├── main.py           # FastAPI application entry
│   └── migrations/       # Database migrations
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable React components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API service layer
│   │   ├── store/        # State management
│   │   ├── types/        # TypeScript type definitions
│   │   ├── hooks/        # Custom React hooks
│   │   └── utils/        # Utility functions
│   ├── public/           # Static assets
│   └── package.json
├── docs/                 # Documentation
├── docker-compose.yml    # Docker configuration
└── README.md
```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```bash
# Database
DATABASE_URL=postgresql://username:password@localhost:5432/financial_advisor

# Redis
REDIS_URL=redis://localhost:6379/0

# JWT
SECRET_KEY=your-super-secret-key
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7

# OpenAI
OPENAI_API_KEY=sk-your-openai-api-key

# Financial APIs
ALPHA_VANTAGE_API_KEY=your-alpha-vantage-key
FINNHUB_API_KEY=your-finnhub-key
```

#### Frontend
The frontend automatically reads configuration from the backend through the API.

## 📊 Database Schema

The application uses the following main tables:

- **users**: User accounts and profiles
- **categories**: Custom transaction categories
- **transactions**: Financial transactions (income/expenses)
- **investments**: Investment holdings and portfolio data
- **bills**: Recurring bills and subscriptions
- **budgets**: Budget plans and limits

See `backend/models.py` for detailed schema definitions.

## 🔐 Authentication

The application uses JWT-based authentication:

1. **Registration**: Users create accounts with email verification
2. **Login**: Returns access and refresh tokens
3. **Token Refresh**: Automatic token refresh for seamless experience
4. **Protected Routes**: All financial data requires authentication

## 🤖 AI Integration

### OpenAI Integration
- Transaction categorization
- Financial insights generation
- Investment recommendations
- Conversational advisor responses

### System Prompts
The AI advisor uses specialized prompts for different financial scenarios:
- Risk assessment based on user profile
- Personalized saving strategies
- Investment recommendations
- Debt payoff planning

## 📈 API Documentation

Once the backend is running, you can access:
- **Swagger UI**: http://localhost:8000/api/docs
- **ReDoc**: http://localhost:8000/api/redoc
- **OpenAPI Schema**: http://localhost:8000/api/openapi.json

## 🧪 Testing

### Backend Tests
```bash
cd backend
pytest tests/
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 🚀 Deployment

### Production Deployment

1. **Build Docker images**
   ```bash
   docker-compose -f docker-compose.prod.yml build
   ```

2. **Set production environment variables**
   ```bash
   cp .env.example .env.production
   # Edit with production values
   ```

3. **Deploy with SSL**
   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

### Environment-Specific Configurations
- **Development**: Hot reload, debug mode, local database
- **Staging**: Production-like environment for testing
- **Production**: Optimized for performance and security

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the API documentation at `/api/docs`
- Review the troubleshooting section in the docs

## 🗺 Roadmap

### Phase 2: Enhanced Features
- [ ] Real-time transaction categorization
- [ ] Advanced investment analytics
- [ ] Mobile app development
- [ ] Multi-currency support

### Phase 3: Advanced AI
- [ ] Predictive spending analysis
- [ ] Advanced risk modeling
- [ ] Custom financial goal planning
- [ ] Integration with banking APIs

### Phase 4: Enterprise Features
- [ ] Multi-user family accounts
- [ ] Financial advisor collaboration tools
- [ ] Advanced reporting and analytics
- [ ] API for third-party integrations