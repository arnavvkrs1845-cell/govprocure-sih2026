# 🤝 GovProcure — Agent Handoff Document (`HANDOFF.md`)

> **For the incoming AI Agent / Developer on another laptop:**  
> Read this document first. It contains everything you need to know about the architecture, current progress, quickstart commands, credentials, and immediate next steps for the Smart India Hackathon (SIH 2026) project.

---

## 🎯 1. Project Overview & Hackathon Context

- **Event:** Smart India Hackathon (SIH 2026)
- **Problem Statement:** PS #136 — *Startup-Friendly Public Procurement Platform for Government of Maharashtra*
- **Core Value Proposition:** Traditional public procurement takes 280–365 days with rigid requirements (3-year turnover, high EMD). GovProcure digitizes **GFR 2017 Rule 170**, allowing DPIIT-recognized startups to bypass legacy turnover barriers and enter **60-day sandbox pilots** with direct procurement conversion.
- **Remote Git Repository:** [`https://github.com/arnavvkrs1845-cell/govprocure-sih2026.git`](https://github.com/arnavvkrs1845-cell/govprocure-sih2026.git)
- **Branch:** `main`

---

## 🏗️ 2. Architectural Blueprint (Single-Entity Monorepo)

The project is structured as a unified monorepo so that the entire platform (Frontend, Backend, AI Engine, Database) runs concurrently from **one root command** and is browsable at **one single URL**:

```
govprocure-sih2026/
├── frontend/                     # Next.js 14 (App Router) + TailwindCSS + Recharts + Lucide
│   ├── src/app/
│   │   ├── page.tsx              # Public Landing Showcase
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx    # Dual-Portal Login (1-click judge presets)
│   │   │   └── register/startup/ # Fast-Track DPIIT Startup Registration
│   │   ├── dashboard/
│   │   │   ├── department/       # Maharashtra Govt Portal (Tenders + Comparison Chart)
│   │   │   └── startup/          # Startup Portal (Tenders + AI Rate/Quality Copilot)
│   │   └── pilot/[id]/page.tsx   # Active 60-day sandbox pilot milestone tracker
│   ├── src/components/
│   │   ├── analytics/            # GrowthComparisonChart.tsx (Startups vs Enterprise)
│   │   └── layout/               # Navbar.tsx & DemoSwitcher.tsx (persistent bottom dock)
│   └── next.config.mjs           # Reverse proxy rewrites (/api/* -> http://localhost:5000)
│
├── backend/                      # Express.js + TypeScript + Prisma ORM + SQLite
│   ├── prisma/schema.prisma      # SQLite schema (User, Startup, Department, Challenge, Pilot, Procurement)
│   ├── src/
│   │   ├── app.ts                # Express server mounting all 6 modules
│   │   ├── database/seed.ts      # Seeder for Maharashtra Depts, Startups & Pilots
│   │   └── modules/
│   │       ├── auth/             # Login & Startup Registration
│   │       ├── department/       # Challenge/Tender Management
│   │       ├── pilot/            # Sandbox Milestones & Applications
│   │       ├── procurement/      # GFR 2017 Direct Purchase Contracts
│   │       ├── marketplace/      # Off-the-shelf Startup Solutions
│   │       └── analytics/        # Impact Overview & Enterprise Growth Benchmarks
│   └── dev.db                    # Pre-seeded local SQLite database (Zero Postgres/Docker needed)
│
├── ai-service/                   # Python FastAPI semantic matching (NLTK)
│   └── app/services/tender_ai.py # TF-IDF / Token overlap + DPIIT score booster
│                                 # (Note: Express backend has 100% built-in zero-setup fallback)
│
├── docs/                         # Documentation & Session Transcripts
│   ├── FULL_CHAT_HISTORY.md      # Full record of all previous user instructions & responses
│   ├── full_chat_history.html    # Standalone mobile-friendly transcript file
│   └── hackathon_survival_guide.md
│
├── start-all.js                  # Master process orchestrator for concurrent startup
├── start.bat                     # 1-Click Windows bootloader
├── CHANGES.md                    # MANDATORY team change log (Enforced by GitHub Actions CI)
└── package.json                  # Root npm workspace
```

---

## ⚡ 3. Quickstart on a New Laptop (Zero-Setup)

### Prerequisites:
- **Node.js**: v18+ or v20+
- **Git**: Installed and configured

### Step-by-Step Setup:

```bash
# 1. Clone the repository
git clone https://github.com/arnavvkrs1845-cell/govprocure-sih2026.git
cd govprocure-sih2026

# 2. Run automated setup (Installs dependencies, pushes SQLite schema, seeds database)
npm run setup

# 3. Launch the platform (Starts Frontend on :3000 and Backend on :5000 concurrently)
npm run dev
# OR on Windows, simply double-click start.bat
```

### Accessing the Platform:
Open your browser to the single unified URL:
👉 **`http://localhost:3000`**

*(All API calls `/api/*` are reverse-proxied internally to `:5000` via Next.js rewrites—you do NOT need to open port 5000).*

---

## 🔑 4. Pre-Seeded Demo Credentials (Judge Presets)

The database comes pre-populated with realistic Maharashtra public procurement data:

| Portal Role | Organization Name | Email | Password |
| :--- | :--- | :--- | :--- |
| **Government Official** | Pune Smart City Development Corp (PSCDCL) | `pune.smartcity@maharashtra.gov.in` | `password123` |
| **DPIIT Startup** | NeuroTraffic AI Pvt Ltd (DPIIT-MH-2023-8812) | `founder@neurotraffic.ai` | `password123` |

*Tip: On `http://localhost:3000/login`, switching between the tabs automatically autofills these credentials for instant 1-click judging.*

---

## 🌟 5. What is Already Built & Verified

1. **Startup Fast-Track Registration (`/register/startup`):**
   - Form for startup details, DPIIT registration number, tech stack, and Maharashtra district.
   - 1-click **"Autofill Form"** testing button for instant judge demos.
   - Directly calls `POST /api/auth/register`, hashes password with `bcryptjs`, and navigates to the dashboard.
2. **Startups vs. Enterprise Incumbents Comparison Graph:**
   - Located on [`/dashboard/department`](http://localhost:3000/dashboard/department).
   - Interactive Recharts component (`GrowthComparisonChart.tsx`) comparing DPIIT Startups vs Legacy Enterprise Vendors across **Growth Velocity**, **Cost Savings (68% lower)**, and **Procurement Turnaround (28 days vs 320 days)**.
3. **AI Startup Matching Drawer:**
   - Located on [`/dashboard/department`](http://localhost:3000/dashboard/department).
   - Select any tender to trigger AI matching that analyzes semantic compatibility, DPIIT certification, and past sandbox ratings.
4. **AI Rate & Quality Copilot:**
   - Located on [`/dashboard/startup`](http://localhost:3000/dashboard/startup) when clicking "Apply with AI Copilot".
   - Dynamically evaluates startup bids against government budget ceilings/floors.
   - Automatically injects statutory **GFR 2017 Rule 170 Regulatory Addendums**.
5. **Universal Demo Switcher Dock:**
   - Floating persistent dock at the bottom of every page for 1-click navigation (`Home`, `Register Startup`, `Govt Portal`, `Startup Portal`, `Sign In`).
6. **Institutional Design & Zero Emojis:**
   - Completely clean vector Lucide SVG iconography (`Landmark`, `Rocket`, `Cpu`, `Zap`, `ShieldCheck`, etc.). No cartoonish emojis.

---

## ⚠️ 6. Mandatory Rules for the Incoming Agent

1. **Rule 1: Always Update `CHANGES.md` Before Committing:**
   - GitHub Actions CI checks that `CHANGES.md` is modified in every commit/PR.
   - Append your changes under today's date in [`CHANGES.md`](file:///c:/Users/mallika%20khandelwal/Documents/sih2026/CHANGES.md).
2. **Rule 2: Push Every Change to GitHub Remote:**
   - Always verify and push your commits to `origin/main`:
     ```bash
     git add .
     git commit -m "your descriptive message"
     git push origin main
     ```
3. **Rule 3: Keep Single-Entity Cohesion:**
   - Do NOT ask the user to open multiple ports in separate tabs. Keep everything accessible from `http://localhost:3000`. Use relative paths `/api/...` on the frontend.
4. **Rule 4: Maintain Institutional Tone:**
   - Maintain the government-fintech aesthetic (Government of Maharashtra & DPIIT). Do NOT use cartoonish emojis in headers or buttons; use Lucide/Phosphor SVG icons.

---

## 🚀 7. Recommended Next Features to Automate

If the user asks what to build next, here are high-impact SIH additions:

1. **Automated GFR 2017 Purchase Order / Contract PDF Generator:**
   - When a department clicks "Award Direct Contract" on an active pilot, generate a downloadable official PDF work order citing GFR 2017 Rule 170 with digital signature hash.
2. **Milestone Evidence Upload Flow:**
   - On [`frontend/src/app/pilot/[id]/page.tsx`](file:///c:/Users/mallika%20khandelwal/Documents/sih2026/frontend/src/app/pilot/[id]/page.tsx), add a mock file dropzone for startups to upload field telemetry logs, and for government officials to click "Sign Off & Release Tranche".
3. **SMS / Email Notification Simulator:**
   - Mock notification bell in the navbar showing real-time alerts when tenders are matched or milestones are approved.

---

*Handoff document generated on: 2026-09-07 — Ready for instant pick-up on any machine.*
