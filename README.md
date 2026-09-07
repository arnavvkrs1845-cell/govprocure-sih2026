# 🚀 GovProcure — SIH 2026 (PS #136 / SIH26136)

> **Startup-Friendly Public Procurement Platform for Government of Maharashtra**

[![CI](https://github.com/arnavvkrs1845-cell/govprocure-sih2026/actions/workflows/ci.yml/badge.svg)](https://github.com/arnavvkrs1845-cell/govprocure-sih2026/actions)

---

## 🏛️ Problem Statement

*"Startup friendly public procurement mechanism that enables government departments to identify, pilot, procure, and scale innovative solutions from eligible startups"*

**Organization:** Government of Maharashtra | **Category:** Software | **ID:** SIH26136

---

## ✨ What is GovProcure?

GovProcure is a unified digital platform that bridges the gap between government departments and DPIIT-recognized startups, enabling end-to-end **discovery**, **piloting**, **procurement**, and **scaling** of innovative solutions — with full GFR 2017 compliance and AI-powered matching.

---

## 🏗️ Architecture

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router) + TypeScript + Tailwind CSS + shadcn/ui |
| Backend API | Node.js + Express + TypeScript + Prisma ORM |
| AI/ML Service | Python + FastAPI + NLTK |
| Database | PostgreSQL 16 + Redis |
| Search | MeiliSearch |
| Auth | JWT + Passport.js + bcrypt |
| CI/CD | GitHub Actions |

---

## 📁 Project Structure

```
govprocure/
├── frontend/          # Next.js 14 App (TypeScript)
├── backend/           # Node.js + Express API (TypeScript)
├── ai-service/        # Python FastAPI (NLP matching)
├── docs/              # Documentation
└── infra/             # Infrastructure configs
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js >= 20.x
- Python >= 3.11
- PostgreSQL >= 16
- Redis >= 7
- Git

### Setup

```bash
# Clone the repo
git clone https://github.com/arnavvkrs1845-cell/govprocure-sih2026.git
cd govprocure-sih2026

# Frontend
cd frontend && npm install && npm run dev

# Backend (new terminal)
cd backend && npm install && npm run dev

# AI Service (new terminal)
cd ai-service && pip install -r requirements.txt && uvicorn main:app --reload
```

---

## 👥 Team

| Role | Responsibility |
|------|---------------|
| 🎨 Frontend Lead | Next.js app, UI pages, responsive design |
| 🎨 Frontend + UI/UX | Design system, components, animations |
| ⚙️ Backend Lead | Core API, auth, procurement workflow, DB |
| ⚙️ Backend + DevOps | Modules, CI/CD, deployment |
| 🤖 AI/ML Engineer | Matching engine, NLP, recommendations |
| 📋 Full-Stack + PM | Integration, testing, docs, presentation |

---

## 📄 License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.

---

## 🏆 SIH 2026

Built with ❤️ for Smart India Hackathon 2026
