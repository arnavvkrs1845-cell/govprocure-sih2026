# GovProcure — System Architecture

## Overview

GovProcure uses a **Modular Monolith → Microservices Ready** architecture with clear domain boundaries.

## Service Components

| Service | Technology | Port | Purpose |
|---------|-----------|------|---------|
| Frontend | Next.js 14 | 3000 | SSR web application |
| Backend API | Express + TypeScript | 5000 | REST API |
| AI Service | FastAPI + Python | 8000 | ML matching & recommendations |
| PostgreSQL | PostgreSQL 16 | 5432 | Primary database |
| Redis | Redis 7 | 6379 | Cache, sessions, pub/sub |
| MeiliSearch | MeiliSearch | 7700 | Full-text search |

## Architecture Diagram

```
Client (Browser)
      │
      ▼
  Next.js (SSR + CSR)
      │
      ▼
  Express API ──────► AI Service (FastAPI)
      │                    │
      ├── PostgreSQL ◄─────┘
      ├── Redis
      ├── MeiliSearch
      └── Blockchain (Polygon/Hyperledger)
```

## Module Boundaries

Each backend module follows the Controller → Service → Repository pattern:

```
modules/
├── auth/           # Authentication & authorization
├── startup/        # Startup profile & solution management
├── department/     # Department profile & challenge management
├── marketplace/    # Discovery, search, and matching
├── pilot/          # Pilot lifecycle management
├── procurement/    # GFR-compliant procurement workflow
├── scale/          # Solution replication across departments
├── analytics/      # Platform-wide analytics & reporting
├── notification/   # Real-time notifications (Socket.io)
└── document/       # File upload & document management
```

## Data Flow

1. **IDENTIFY**: Dept posts challenge → AI matches startups → Results displayed
2. **PILOT**: Dept initiates pilot → Milestones tracked → KPIs evaluated
3. **PROCURE**: Successful pilot → RFP → Evaluation → Contract → Blockchain audit
4. **SCALE**: Proven solution → One-click replication → Cross-dept deployment

## Security

- JWT-based authentication with refresh tokens
- Role-Based Access Control (RBAC) for all endpoints
- Rate limiting on sensitive endpoints
- CORS whitelisting
- Helmet.js security headers
- Input validation with Zod schemas
- Blockchain-backed audit trail for procurement transparency
