# 📜 Team Change Log (CHANGES.md)

> **Mandatory Rule for All Team Members:** Every time you push code or open a PR, you **must** append your updates to this file under your section. The CI/CD pipeline will verify that this file has been updated with every commit/PR!

---

## 📅 Log Entries

### [2026-09-07] — Sprint Day 1: Project Scaffolding, Core Auth & Applications

#### ⚙️ Backend Boss
- **Database Setup:** Migrated Prisma schema from PostgreSQL to **SQLite** (`dev.db`) for zero-setup local development without Docker.
- **Database Sync:** Ran `npx prisma db push` to generate SQLite tables and Prisma Client.
- **Database Seeder (`src/database/seed.ts`):** Created and executed realistic Maharashtra Government seed data:
  - 3 Departments (Pune Smart City, Jal Jeevan Mission, Agriculture Directorate).
  - 3 DPIIT Startups (NeuroTraffic AI, AquaPure Telemetry, KisanDrishti AgroTech).
  - 4 Real-world Challenges (AI Traffic Congestion, Rural Water Contamination, Drone Crop Pest Detection, Pothole Detection).
  - 2 Marketplace Solutions with pricing models and tech stacks.
  - 1 Active 60-day sandbox pilot with 3 milestones and live KPIs.
- **Authentication API:**
  - Implemented `POST /api/auth/register` with password hashing (`bcryptjs`), JWT token generation, and automated startup profile generation (including dummy DPIIT number).
  - Implemented `POST /api/auth/login` with credential validation and JWT issuance.
- **Challenges API (`modules/department`):**
  - Implemented `GET /api/challenges` with domain/search filters and application counts.
  - Implemented `GET /api/challenges/:id` with full department and applicant details.
  - Implemented `POST /api/challenges` for departments to publish problem statements.
  - Implemented `GET /api/departments/:id` for departmental profile and pilot portfolio.
- **Applications API:**
  - Implemented `POST /api/pilots/apply` for startups applying to government challenges with duplicate prevention.
  - Implemented `GET /api/pilots/applications/startup/:startupId` to fetch all applications with associated challenge and department details.
  - Implemented `GET /api/pilots/applications/challenge/:challengeId` for departments to view incoming applications.
  - Implemented `PUT /api/pilots/applications/:id/status` to allow status updates (`shortlisted`, `rejected`, `in-pilot`).
- **Pilot Execution & Milestones API (`modules/pilot`):**
  - Implemented `POST /api/pilots/initiate` to launch 60-day sandbox pilots with customized or default 3-stage milestones.
  - Implemented `GET /api/pilots` and `GET /api/pilots/:id` with milestones, KPIs, evaluations, and GFR procurement status.
  - Implemented `PUT /api/pilots/milestones/:id` for evidence submission and completion signoff.
  - Implemented `POST /api/pilots/:id/evaluate` for scoring innovation, feasibility, impact, and cost.
- **Procurement Order API (`modules/procurement`):**
  - Implemented `POST /api/procurement/award` for GFR 2017 Rule 170 direct purchase contracts with EMD waiver and milestone tranches.
  - Implemented `GET /api/procurement` and `GET /api/procurement/:id` with payment schedules and GFR audit logs.
  - Implemented `PUT /api/procurement/:id/stage` to transition contract lifecycle stages.
- **Marketplace Solutions API (`modules/marketplace`):**
  - Implemented `GET /api/marketplace/solutions` with domain search for off-the-shelf startup products.
  - Implemented `GET /api/marketplace/solutions/:id` and `POST /api/marketplace/solutions`.
- **Analytics Summary API (`modules/analytics`):**
  - Implemented `GET /api/analytics/overview` returning platform metrics and GFR efficiency stats (time-to-pilot, EMD savings).
- **Server Configuration:** Mounted all 6 API modules in `src/app.ts` with clean TypeScript compilation (`tsc --noEmit` passing 100%).
- **Environment:** Created `.env` with SQLite connection string, JWT secrets, and port configurations.

#### 🎨 Frontend Boss
- **Landing Page:** Built a landing page in `frontend/src/app/page.tsx` featuring:
  - Hero section with badge, typography, and call-to-actions.
  - Government of Maharashtra problem statement banner.
  - 4 Key Feature Cards (Discovery, Pilot Sandbox, Fast-Track Procurement, Scale Analytics).
  - 4-Step Procurement Lifecycle interactive walkthrough.
  - DPIIT Startup & Government Department dual CTAs.
  - Responsive layout, navbar, and footer.
- **Scaffolding:** Configured dashboard route scaffolds for `/dashboard/startup`, `/dashboard/department`, `/dashboard/admin`, and `/pilot/[id]`.
- **Dependencies:** Installed and verified Next.js 14, Lucide React icons, and Tailwind CSS.

#### 🤖 AI / Integration Boss
- **Service Simplification:** Removed heavy ML frameworks (`scikit-learn`, `sentence-transformers`, `pandas`, `numpy`) in favor of a lightweight, fast Python setup.
- **FastAPI Environment:** Configured `requirements.txt` with `fastapi`, `uvicorn`, `nltk`, and `pydantic`.
- **Pipeline Architecture:** Prepared `ai-service/app/services/matching_service.py` scaffolding for keyword and TF-IDF similarity scoring between challenge statements and startup capabilities.

#### 📋 Team & Project Management
- **Repository Setup:** Scaffolded full monorepo with `frontend`, `backend`, `ai-service`, and `docs`.
- **Simplification Strategy:** Completely deleted legacy blockchain dependencies to focus 100% on the core SIH problem statement and GFR 2017 procurement workflow.
- **Hackathon Survival Guide:** Published 17-hour roadmap and role assignments in `docs/hackathon_survival_guide.md`.
- **Implementation Plan:** Published step-by-step technical plan in `docs/implementation_plan.md`.
- **Documentation:** Updated root `README.md` to reflect SQLite, lightweight AI, and 3-member team roles.
- **CI/CD:** Configured GitHub Actions workflow with mandatory `CHANGES.md` verification.
- **Lockfiles:** Committed and pushed `frontend/package-lock.json` and `backend/package-lock.json` to enable deterministic `npm ci` in GitHub Actions.

---

## ✍️ How to Log Your Changes (Template)

Whenever you make a push, add your entry under today's date:

```markdown
### [YYYY-MM-DD] — Feature / Fix Title

#### 🎨 Frontend Boss / ⚙️ Backend Boss / 🤖 AI Boss
- **Feature Name:** Description of what was built or fixed.
- **Files Modified:** List of key files touched.
- **Verification:** How you verified it works (e.g., tested in browser / curl / Postman).
```
