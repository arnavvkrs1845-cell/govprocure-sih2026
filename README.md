# startup.sarthi (GovProcure) — SIH 2026 (PS #136 / SIH26136)

> **Innovation Meets Governance** — Startup-friendly public procurement platform enabling Government of Maharashtra departments to discover, pilot, procure, and scale innovative solutions from DPIIT-recognized startups under **GFR 2017 Rule 170**.

[![CI](https://github.com/arnavvkrs1845-cell/govprocure-sih2026/actions/workflows/ci.yml/badge.svg)](https://github.com/arnavvkrs1845-cell/govprocure-sih2026/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

*Note: Built for Smart India Hackathon 2026 as **GovProcure** and branded in the portal UI as **startup.sarthi**.*

---

## Problem Statement

*"Startup friendly public procurement mechanism that enables government departments to identify, pilot, procure, and scale innovative solutions from eligible startups."*

- **Organization:** Government of Maharashtra
- **Category:** Software
- **Problem Statement ID:** SIH26136 (PS #136)

Traditional government tenders often require 3-year prior turnover, heavy EMD deposits, and 9–12 month procurement cycles. **startup.sarthi** digitizes the **GFR 2017 Rule 170** exemption pathway — enabling DPIIT-recognized startups to enter structured 60-day sandbox pilots and convert validated outcomes into purchase contracts.

---

## Key Features

### 1. Government Department Portal (`/dashboard/department`)
- **Active Tenders & AI Screening:** Manage problem statements, overview KPIs, custom evaluation criteria, and AI-screened DPIIT startups.
- **Custom Tender Studio:** Draft tender specifications with custom delivery windows, budget ceilings, and weighted criteria; newly published tenders sync directly into the database and AI advisor.
- **GFR 170 Governance View:** Breakdown of EMD waivers, prior-turnover exemptions, and pilot-to-contract conversion rules.

### 2. Startup Portal & Growth Lab (`/dashboard/startup`)
- **Conversational AI Advisor:** Interactive two-phase advisor that gathers concrete unit economics before generating multi-metric Recharts comparisons, LTV:CAC / retention models, cost-structure breakdowns, and procurement-readiness audits.
- **Customer Review & Moat Auditor:** Analyzes customer feedback for recurring churn drivers, sentiment split, organic strengths, and sector SLA benchmarks.
- **Consortium & Joint Bidding Engine:** Identifies peer DPIIT startups with complementary capabilities using 5-metric similarity scoring for joint tender bidding.

### 3. Unified Marketplace & Auth (`/marketplace`, `/login`, `/register/*`)
- Browse public procurement challenges and startup solutions.
- Role-based authentication (`bcryptjs` + JWT) for Government Departments and DPIIT Startups, plus fast-track demo login presets.

---

## Architecture & Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Recharts, Zustand, React Query |
| **Backend API** | Node.js, Express, TypeScript, Prisma ORM, Zod, Socket.IO, Helmet, Express Rate Limit |
| **Database** | SQLite (`dev.db`, zero-setup local development via Prisma) |
| **AI Microservice** | Python 3.11+, FastAPI, Uvicorn, NLTK, Pydantic |
| **Auth & Security** | JWT (`jsonwebtoken`), `bcryptjs`, CORS, request validation |
| **CI** | GitHub Actions (`verify-changelog`, ESLint + TypeScript checks, Python syntax check) |

---

## Project Structure

```text
govprocure-sih2026/
├── frontend/          # Next.js 14 App Router UI (TypeScript, Tailwind, Recharts)
├── backend/           # Express REST API, Prisma schema & seed, domain modules
├── ai-service/        # Python FastAPI + NLTK matching & recommendation service
├── docs/              # Architecture, API reference, DB schema & deployment docs
├── infra/             # Nginx reverse-proxy configuration
├── start-all.js       # Unified dev launcher
└── start.bat          # One-click Windows launcher
```

---

## Getting Started

### Prerequisites
- Node.js >= 20.x
- Python >= 3.11 *(optional, for the FastAPI AI microservice)*
- Git

### One-Time Setup & Launch

```bash
# 1. Clone the repository
git clone https://github.com/arnavvkrs1845-cell/govprocure-sih2026.git
cd govprocure-sih2026

# 2. Configure local environment files from examples
# (Windows PowerShell)
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.local.example frontend/.env.local

# 3. Install dependencies, generate Prisma client, push SQLite schema & seed data
npm run setup

# 4. Launch Frontend + Backend together
npm run dev
# Or double-click start.bat on Windows
```

To run the Python AI microservice separately:
```bash
cd ai-service
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Local Endpoints
- **Frontend Portal:** `http://localhost:3000`
- **Backend API:** `http://localhost:5000/api` *(proxied from `/api/*` on port 3000)*
- **AI Service Docs:** `http://localhost:8000/docs`

### Useful Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Frontend (3000) and Backend (5000) |
| `npm run dev:ai` | Start FastAPI AI microservice (8000) |
| `npm run build` | TypeScript build for Backend and Next.js production build for Frontend |
| `npm run type-check` | Run `tsc --noEmit` on both Backend and Frontend |
| `npm run lint --prefix frontend` | Run ESLint on Frontend |
| `npm run lint --prefix backend` | Run ESLint on Backend |

---

## License

Licensed under the [MIT License](LICENSE).
