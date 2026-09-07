# 🚀 SIH 2026 — PS #136 (SIH26136) — GovProcure

## Startup-Friendly Public Procurement Platform for Government of Maharashtra

> **Note:** Docker has been removed from this plan. All services run natively during development.

---

## 1. Problem Statement Breakdown

**Raw PS:** *"Startup friendly public procurement mechanism that enables government departments to identify, pilot, procure, and scale innovative solutions from eligible startups"*

**Organization:** Government of Maharashtra | **Category:** Software | **Theme:** Miscellaneous

### 1.1 What the Judges Actually Want

This PS has **4 clear action verbs** — each one is a module:

| Verb | What It Means | Platform Module |
|------|--------------|-----------------|
| **Identify** | Govt depts discover relevant startups & their solutions | Smart Marketplace + AI Matching |
| **Pilot** | Run controlled POCs/trials before full commitment | Pilot Management System |
| **Procure** | Formal procurement (GFR/GeM compliant, transparent) | Procurement Workflow Engine |
| **Scale** | Replicate successful pilots across departments | Scaling & Replication Module |

### 1.2 The Real Pain Points We're Solving

1. **Startups can't find govt opportunities** — tenders are scattered, jargon-heavy, eligibility criteria exclude innovators
2. **Govt depts can't find startups** — no curated innovation catalog, no way to search by problem domain
3. **No structured pilot mechanism** — no sandbox for testing startup solutions before large-scale commitment
4. **Procurement is painful** — complex docs, EMD confusion, L1 (lowest bidder) kills innovation
5. **No replication mechanism** — if a solution works in Pune, there's no system to deploy it in Nagpur
6. **Zero transparency** — no audit trail, no real-time status tracking

---

## 2. Product Vision

> **GovProcure** — A unified digital platform that bridges the gap between government departments and DPIIT-recognized startups, enabling end-to-end discovery, piloting, procurement, and scaling of innovative solutions with full GFR compliance, and AI-powered matching.

### 2.1 Platform Name
**GovProcure** (Gov + Procure) — Clean, professional, memorable.

### 2.2 Tagline
*"Innovation Meets Governance"*

---

## 3. User Personas & Roles

### 3.1 Primary Users

| Role | Who | Key Actions |
|------|-----|-------------|
| **Startup** | DPIIT-recognized startups in Maharashtra | Register, list solutions, apply to challenges, manage pilots, track procurement |
| **Dept. Official** | Government department procurement officers | Post requirements, discover startups, initiate pilots, manage procurement |
| **Admin** | Platform administrators (IT dept) | Manage users, verify startups, oversee platform, generate reports |

### 3.2 Secondary Users

| Role | Who | Key Actions |
|------|-----|-------------|
| **Evaluator** | Domain experts appointed by departments | Score pilot outcomes, review proposals |
| **Finance Officer** | Dept finance wing | Approve budgets, process payments, audit trail |
| **Auditor** | CAG/State Audit | View immutable procurement records, generate compliance reports |

---

## 4. Core Features (Module-Wise)

### 4.1 Module 1: Smart Marketplace (IDENTIFY)

- **Innovation Catalog**: Startups list solutions with problem domain tags, tech stack, pricing tiers
- **Challenge Board**: Govt depts post specific problems/requirements as "Challenges"
- **AI-Powered Matching**: NLP-based engine that matches startup solutions to dept requirements
- **Advanced Search & Filters**: By domain (health, transport, agriculture), technology, budget, city
- **Startup Profiles**: Verified profiles with DPIIT cert, team info, past work, ratings
- **Recommendation Engine**: "Startups like you also explored…" for departments

### 4.2 Module 2: Pilot Management System (PILOT)

- **Pilot Request**: Dept initiates a structured pilot with scope, duration, KPIs, budget
- **Sandbox Environment**: Controlled evaluation with defined milestones
- **Milestone Tracking**: Kanban-style progress tracking with evidence uploads
- **Evaluation Framework**: Weighted scoring matrix (Innovation, Feasibility, Impact, Cost)
- **Feedback Loop**: Structured feedback from dept users to startup
- **Pilot Report Generation**: Auto-generated reports with KPI outcomes

### 4.3 Module 3: Procurement Workflow Engine (PROCURE)

- **GFR 2017 Compliance**: Built-in rules for Rule 173(i) exemptions, EMD waivers
- **GeM Integration Ready**: API hooks for Government e-Marketplace
- **Multi-Stage Workflow**: RFP → Evaluation → Negotiation → Award → Contract
- **Document Management**: Contract templates, compliance docs, digital signatures
- **Transparent Scoring**: Technical + Financial scoring with audit trail
- **Payment Tracking**: Milestone-based payments with auto-reminders for delays

### 4.4 Module 4: Scaling & Replication Engine (SCALE)

- **Success Registry**: Database of proven, pilot-tested solutions
- **One-Click Replication**: Dept A's successful solution can be deployed by Dept B
- **Impact Dashboard**: Before/after metrics of scaled solutions
- **Cross-Department Discovery**: "This solution worked in Health → Try in Education"
- **Scaling Playbooks**: Auto-generated deployment guides for replication

### 4.5 Module 5: Analytics & Reporting

- **Admin Dashboard**: Platform-wide KPIs (# startups, # pilots, procurement value)
- **Department Analytics**: Spend analysis, innovation adoption rate, time-to-procure
- **Startup Analytics**: Application success rate, pilot conversion, revenue from govt
- **Compliance Reports**: Audit-ready reports for CAG
- **Heatmaps**: Geographic distribution of startup adoption across Maharashtra districts

### 4.6 Module 6: Communication & Notifications

- **In-App Messaging**: Secure chat between startup and dept official
- **Smart Notifications**: Email + SMS + Push for stage transitions
- **Announcement Board**: Policy updates, new challenges, deadlines
- **Helpdesk / Chatbot**: AI-powered FAQ bot for procurement process queries

### 4.7 Module 7: Authentication & Authorization

- **Multi-Role RBAC**: Role-based access (Startup, Dept Official, Evaluator, Admin, Auditor)
- **DPIIT Verification**: Auto-verify via Startup India API / manual upload
- **Department Verification**: NIC email-based or manual approval
- **2FA/MFA**: For all sensitive operations (contract signing, payment approval)
- **SSO Ready**: Integration with govt SSO (DigiLocker, eSign)

---

## 5. Architecture

### 5.1 Architecture Style: **Modular Monolith → Microservices Ready**

> For a hackathon, we use a **well-structured modular monolith** with clear domain boundaries. Each module is designed as an independent "vertical slice" that can be extracted into a microservice later. This gives us the speed of a monolith with the architecture of microservices.

### 5.2 System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (Next.js 14)                     │
│   ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐          │
│   │  Auth    │ │Marketplace│ │  Pilot   │ │Dashboard │          │
│   │  Pages   │ │  Pages   │ │  Pages   │ │  Pages   │          │
│   └──────────┘ └──────────┘ └──────────┘ └──────────┘          │
│          ↕ REST/GraphQL API Calls (Axios/React Query)           │
└─────────────────────────────────────────────────────────────────┘
                              │
                    ┌─────────┴──────────┐
                    │   NGINX / API GW   │
                    │   (Rate Limiting,  │
                    │    SSL, Routing)   │
                    └─────────┬──────────┘
                              │
┌─────────────────────────────┴───────────────────────────────────┐
│                    BACKEND (Node.js + Express)                   │
│                                                                  │
│  ┌────────┐ ┌──────────┐ ┌─────────┐ ┌──────────┐ ┌─────────┐ │
│  │  Auth  │ │ Startup  │ │  Dept   │ │Procure-  │ │  Pilot  │ │
│  │ Module │ │  Module  │ │ Module  │ │ment Mod  │ │ Module  │ │
│  └────────┘ └──────────┘ └─────────┘ └──────────┘ └─────────┘ │
│  ┌─────────┐ ┌──────────┐ ┌──────────┐ ┌─────────────────┐    │
│  │Analytics│ │ Notific- │ │ Document │ │  Scale Module   │    │
│  │ Module  │ │  ation   │ │ Module   │ │                 │    │
│  └─────────┘ └──────────┘ └──────────┘ └─────────────────┘    │
│                                                                  │
│              Shared: Middleware, Utils, Types, Config             │
└──────────────────────────┬───────────────────────────────────────┘
                           │
            ┌──────────────┼──────────────┐
            ↓              ↓              ↓
    ┌──────────────┐ ┌──────────┐ ┌──────────────┐
    │  PostgreSQL  │ │  Redis   │ │  AI Service  │
    │  (Primary    │ │ (Cache,  │ │  (FastAPI +  │
    │   Database)  │ │ Sessions)│ │  NLP)        │
    └──────────────┘ └──────────┘ └──────────────┘
```

### 5.3 Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Frontend** | Next.js 14 (App Router) + TypeScript | SSR for SEO, App Router for layouts, TypeScript for safety |
| **UI Library** | shadcn/ui + Tailwind CSS | Beautiful, accessible components; rapid development |
| **State Management** | Zustand + React Query | Lightweight store + server state caching |
| **Backend API** | Node.js + Express + TypeScript | Fast, huge ecosystem, TypeScript shared types with frontend |
| **ORM** | Prisma | Type-safe DB access, auto-migrations, great DX |
| **Database** | PostgreSQL 16 | ACID compliance for procurement data, JSONB for flexible fields |
| **Cache** | Redis | Session store, caching, rate limiting, pub/sub for notifications |
| **AI/ML Service** | Python + FastAPI | NLP matching engine, recommendation system, analytics |
| **AI Models** | NLTK | Semantic matching, classification, ranking |
| **File Storage** | AWS S3 / MinIO | Documents, contracts, certificates |
| **Search** | Elasticsearch / MeiliSearch | Full-text search across startups, solutions, tenders |
| **Notifications** | Socket.io + Nodemailer + Twilio | Real-time + Email + SMS |
| **Auth** | JWT + Passport.js + bcrypt | Secure, stateless auth with refresh tokens |

| **CI/CD** | GitHub Actions | Automated testing, linting, deployment |

---

## 6. Database Schema (Key Entities)

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│    Users     │     │   Startups   │     │ Departments  │
├──────────────┤     ├──────────────┤     ├──────────────┤
│ id           │────→│ user_id (FK) │     │ user_id (FK) │
│ email        │     │ company_name │     │ dept_name    │
│ password     │     │ dpiit_number │     │ ministry     │
│ role         │     │ domain       │     │ district     │
│ verified     │     │ description  │     │ budget_code  │
│ created_at   │     │ team_size    │     │ contact_info │
└──────────────┘     │ verified     │     └──────────────┘
                     └──────────────┘
                           │
                    ┌──────┴──────┐
                    ↓             ↓
            ┌──────────────┐ ┌──────────────┐
            │  Solutions   │ │  Challenges  │
            ├──────────────┤ ├──────────────┤
            │ startup_id   │ │ dept_id      │
            │ title        │ │ title        │
            │ description  │ │ description  │
            │ domain_tags  │ │ domain       │
            │ tech_stack   │ │ budget_range │
            │ pricing      │ │ deadline     │
            │ demo_url     │ │ status       │
            └──────────────┘ └──────────────┘
                    │              │
                    └──────┬───────┘
                           ↓
                    ┌──────────────┐     ┌──────────────┐
                    │Applications │     │    Pilots     │
                    ├──────────────┤     ├──────────────┤
                    │ startup_id   │────→│ application  │
                    │ challenge_id │     │ start_date   │
                    │ proposal     │     │ end_date     │
                    │ status       │     │ kpis         │
                    │ score        │     │ milestones   │
                    └──────────────┘     │ status       │
                                        │ eval_score   │
                                        └──────┬───────┘
                                               ↓
                                        ┌──────────────┐
                                        │Procurements  │
                                        ├──────────────┤
                                        │ pilot_id     │
                                        │ contract_val │
                                        │ stage        │
                                        │ documents    │
                                        │ payment_     │
                                        │   status     │
                                        └──────────────┘
```

---

## 7. Team Division (3-Member SIH Team)

> [!IMPORTANT]
> Since you have 3 members and limited time, we have highly optimized the division.

| Role | Members | Responsibilities |
|------|---------|-----------------|
| **🎨 Frontend & UI Boss** | 1 | Next.js app, all UI pages, responsive design, state management, faking UI data |
| **⚙️ Backend & Data Boss** | 1 | Core API, auth, database schema, Prisma, simple API endpoints |
| **🤖 AI & Integration Boss** | 1 | Matching script (NLTK), connecting frontend to backend, Pitch deck |

### 7.1 Sprint Plan (Assuming 36-hour Grand Finale)

| Phase | Hours | Focus |
|-------|-------|-------|
| **Phase 1** | 0-6h | Auth, Database, Basic UI shell, AI model training |
| **Phase 2** | 6-16h | Marketplace, Pilot module, Matching engine, Dashboard |
| **Phase 3** | 16-26h | Procurement workflow, Scaling, Analytics |
| **Phase 4** | 26-32h | Integration, Testing, Polish, Edge cases |
| **Phase 5** | 32-36h | Presentation prep, Demo video, Documentation |

---

## 8. API Endpoints (Key Routes)

### Auth
```
POST   /api/auth/register          # Register startup/dept
POST   /api/auth/login             # Login
POST   /api/auth/refresh           # Refresh token
POST   /api/auth/verify-dpiit      # Verify DPIIT number
```

### Startups
```
GET    /api/startups               # List all verified startups
GET    /api/startups/:id           # Get startup profile
PUT    /api/startups/:id           # Update profile
POST   /api/startups/solutions     # List a new solution
```

### Departments
```
GET    /api/departments            # List departments
POST   /api/challenges             # Post a new challenge
GET    /api/challenges             # List all challenges
GET    /api/challenges/:id         # Get challenge details
```

### Marketplace
```
GET    /api/marketplace/search     # Search solutions/startups
GET    /api/marketplace/match      # AI-powered matching
GET    /api/marketplace/recommend  # Recommendations
```

### Pilots
```
POST   /api/pilots                 # Initiate a pilot
GET    /api/pilots/:id             # Get pilot details
PUT    /api/pilots/:id/milestone   # Update milestone
POST   /api/pilots/:id/evaluate    # Submit evaluation
GET    /api/pilots/:id/report      # Generate pilot report
```

### Procurement
```
POST   /api/procurement            # Initiate procurement
GET    /api/procurement/:id        # Get procurement status
PUT    /api/procurement/:id/stage  # Advance stage
POST   /api/procurement/:id/sign   # Digital signature
```

### Analytics
```
GET    /api/analytics/dashboard    # Admin dashboard data
GET    /api/analytics/dept/:id     # Department analytics
GET    /api/analytics/startup/:id  # Startup analytics
GET    /api/analytics/heatmap      # Geographic heatmap data
```

---

## 9. Innovation / USP (What Makes Us Win)

> [!TIP]
> These are the **differentiators** that will impress SIH judges:

1. **AI-Powered Smart Matching** — NLP-based semantic matching between govt challenges and startup solutions (not just keyword search)
2. **One-Click Replication** — If a solution works in one district, any other district can adopt it with pre-filled configs
4. **GFR Compliance Engine** — Built-in rules engine that auto-applies DPIIT exemptions (EMD waiver, turnover relaxation)
5. **Pilot Sandbox** — Structured, time-bound evaluation with KPI tracking and auto-generated reports
6. **Real-Time Analytics** — Live dashboards showing Maharashtra's innovation adoption across all 36 districts
7. **Multi-Lingual Support** — English + Marathi (Maharashtra's official language)
8. **DigiLocker Integration Ready** — Verify startup docs via India Stack APIs
9. **GeM API Integration Ready** — Seamless bridge to Government e-Marketplace

---

## 10. Project Structure (Scaffolding)

```
govprocure/
├── README.md
├── .gitignore
├── .env.example
├── LICENSE
│
├── frontend/                      # Next.js 14 App (TypeScript)
│   ├── package.json
│   ├── next.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── postcss.config.mjs
│   ├── .env.local.example
│   ├── public/
│   │   └── assets/
│   └── src/
│       ├── app/                   # App Router (pages)
│       ├── components/            # Reusable components
│       ├── lib/                   # Utilities, API client, hooks
│       ├── store/                 # Zustand stores
│       ├── types/                 # Shared TypeScript types
│       └── styles/                # Global CSS
│
├── backend/                       # Node.js + Express API (TypeScript)
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   └── src/
│       ├── server.ts
│       ├── app.ts
│       ├── config/                # DB, Redis, env configs
│       ├── modules/               # Domain modules (auth, startup, etc.)
│       ├── middleware/            # Auth, error handling, validation
│       ├── database/              # Prisma schema, migrations, seeds
│       ├── utils/                 # Shared utilities
│       └── types/                 # TypeScript types
│
├── ai-service/                    # Python FastAPI (NLP matching)
│   ├── requirements.txt
│   ├── main.py
│   └── app/
│       ├── config.py
│       ├── models/                # ML models
│       ├── routes/                # API routes
│       ├── services/              # Business logic
│       └── utils/                 # Helpers
│
├── docs/                          # Documentation
│   ├── architecture.md
│   ├── api-reference.md
│   ├── database-schema.md
│   └── deployment.md
│
└── infra/                         # Infrastructure
    ├── nginx/
    └── scripts/
```

---

## 11. Proposed Changes — Scaffolding Files to Create

### Frontend (Next.js 14)

#### [NEW] `frontend/package.json` — Dependencies and scripts
#### [NEW] `frontend/next.config.ts` — Next.js configuration
#### [NEW] `frontend/tsconfig.json` — TypeScript config
#### [NEW] `frontend/tailwind.config.ts` — Tailwind CSS config
#### [NEW] `frontend/postcss.config.mjs` — PostCSS config
#### [NEW] `frontend/.env.local.example` — Environment variables template
#### [NEW] `frontend/src/app/layout.tsx` — Root layout
#### [NEW] `frontend/src/app/page.tsx` — Landing page
#### [NEW] All route directories with `page.tsx` placeholders

---

### Backend (Node.js + Express)

#### [NEW] `backend/package.json` — Dependencies and scripts
#### [NEW] `backend/tsconfig.json` — TypeScript config
#### [NEW] `backend/.env.example` — Environment variables template
#### [NEW] `backend/src/server.ts` — Entry point
#### [NEW] `backend/src/app.ts` — Express app setup
#### [NEW] All module directories with controller/service/routes stubs
#### [NEW] `backend/src/database/schema.prisma` — Prisma schema

---

### AI Service (Python + FastAPI)

#### [NEW] `ai-service/requirements.txt` — Python dependencies
#### [NEW] `ai-service/main.py` — FastAPI entry point
#### [NEW] All model/route/service stubs

---

### Infrastructure & Docs

#### [NEW] `docs/` — Architecture and API documentation
#### [NEW] `.github/workflows/ci.yml` — CI pipeline

---

## 12. Verification Plan

### Automated
- `npm run lint` in both frontend and backend
- `npm run type-check` (TypeScript compilation)
- CI pipeline runs on push

### Manual
- Verify all directories and files are created
- Verify GitHub repo is created and all files are pushed
- Verify `.gitignore` properly excludes node_modules, .env, etc.

---

## 13. Open Questions

> [!IMPORTANT]
> Please confirm before I proceed:

1. **GitHub repo name preference?** I'll default to `govprocure-sih2026` under the `arnavvkrs1845-cell` account.
2. **Any specific tech preferences?** (e.g., prefer Django over FastAPI for AI service, or React over Next.js?)
3. **Team size confirmation** — Is your team 6 members as per standard SIH rules?
