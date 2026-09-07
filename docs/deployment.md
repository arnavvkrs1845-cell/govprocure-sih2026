# GovProcure — Deployment Guide

## Development Setup

### Prerequisites
- Node.js >= 20.x
- Python >= 3.11
- PostgreSQL >= 16
- Redis >= 7

### 1. Database Setup
```bash
# Create PostgreSQL database
createdb govprocure

# Run migrations
cd backend
npx prisma migrate dev --name init
npx prisma generate

# Seed sample data
npm run prisma:seed
```

### 2. Start Services
```bash
# Terminal 1: Backend API
cd backend
cp .env.example .env  # Edit with your values
npm install
npm run dev            # http://localhost:5000

# Terminal 2: Frontend
cd frontend
cp .env.local.example .env.local
npm install
npm run dev            # http://localhost:3000

# Terminal 3: AI Service
cd ai-service
python -m venv venv
venv\Scripts\activate  # Linux/Mac: source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000  # http://localhost:8000
```

### 3. Optional Services
```bash
# MeiliSearch (full-text search)
# Download from: https://www.meilisearch.com/docs/learn/getting_started/installation
meilisearch --master-key masterKey  # http://localhost:7700

# Redis
# Download from: https://redis.io/download
redis-server  # redis://localhost:6379
```

## Production Deployment

TODO: Document production deployment steps
