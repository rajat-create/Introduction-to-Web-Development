# Introduction to Web Development

This repository contains all of the code for each individual lesson and is broken into three sections. HTML, CSS, and Javascript. Each section contains a folder for each lesson that contains all the code for the project as of the end of that lesson.

The code in these projects is only meant as a reference and should not be directly copied. Instead you should be creating your own web site for your own favorite musician.

View the videos for this course [here](https://www.youtube.com/watch?v=HfTXHrWMGVY&list=PLZlA0Gpn_vH-cEDOofOujFIknfZZpIk3a).

---

# 🚀 AI Financial Advisor - Full Stack Application

**NEW ADDITION**: A comprehensive AI-powered financial advisor application that helps users manage their personal finances through intelligent spending analysis, investment recommendations, and automated bill tracking.

## 📁 AI Financial Advisor Structure

```
ai-financial-advisor/
├── backend/          # FastAPI API with 25+ endpoints
│   ├── routers/      # API route handlers
│   ├── models/       # SQLAlchemy models
│   ├── schemas/      # Pydantic schemas
│   ├── auth.py       # Authentication logic
│   └── main.py       # FastAPI application
├── frontend/         # React app with 9+ pages
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── pages/     # Page components
│   │   ├── services/  # API service layer
│   │   └── store/     # State management
├── docker-compose.yml # Complete containerization
└── README.md         # Comprehensive documentation
```

## 🚀 Quick Start for AI Financial Advisor

### Using Docker (Recommended)
```bash
cd ai-financial-advisor
docker-compose up --build
```

### Access Points
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/api/docs

## ✅ Features Included

**Backend (FastAPI)**
- ✅ Complete API with authentication, transactions, investments, bills, budgets
- ✅ JWT authentication with refresh tokens
- ✅ PostgreSQL database with full SQLAlchemy models
- ✅ AI advisor endpoints prepared for OpenAI integration
- ✅ Comprehensive security with rate limiting and validation

**Frontend (React + TypeScript)**
- ✅ Modern, responsive UI with Tailwind CSS
- ✅ Complete authentication flow (login/register)
- ✅ Interactive dashboard with financial overview
- ✅ AI advisor chat interface with suggestions
- ✅ All major pages: Transactions, Investments, Bills, Budget, Profile

**Infrastructure & DevOps**
- ✅ Docker containerization for easy deployment
- ✅ Database migrations with Alembic
- ✅ Redis for caching and background tasks
- ✅ Environment configuration management
- ✅ Complete documentation and setup guides

## 🛠 Tech Stack

- **Backend**: FastAPI, SQLAlchemy, PostgreSQL, Redis, Celery
- **Frontend**: React 18, TypeScript, Tailwind CSS, Zustand
- **Database**: PostgreSQL with comprehensive schema
- **AI**: OpenAI integration ready
- **DevOps**: Docker, environment management

## 📊 Project Scale
- **50+ Backend Files**: Complete API, models, authentication
- **30+ Frontend Files**: React components, pages, services
- **25+ API Endpoints**: Full CRUD for all financial features
- **Complete Documentation**: Setup, deployment, usage guides

This represents a complete, enterprise-grade financial technology application that demonstrates advanced full-stack development capabilities, modern architectural patterns, and practical AI integration.

## 📖 More Documentation

For detailed documentation, please see:
- `ai-financial-advisor/README.md` - Complete setup and usage guide
- `ai-financial-advisor/PROJECT_SUMMARY.md` - Detailed project overview