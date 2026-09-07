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

## 🏗️ Architecture (Hackathon Edition)

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router) + TypeScript + Tailwind CSS |
| Backend API | Node.js + Express + TypeScript + Prisma ORM |
| AI Service | Python + FastAPI + NLTK (Lightweight NLP) |
| Database | SQLite (Zero-Setup for fast development) |
| Auth | JWT + bcrypt |

---

## 📁 Project Structure

```
govprocure/
├── frontend/          # Next.js 14 App (TypeScript)
├── backend/           # Node.js + Express API (TypeScript)
├── ai-service/        # Python FastAPI (NLP matching)
├── docs/              # Hackathon Survival Guide & Implementation Plan
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js >= 20.x
- Python >= 3.11
- Git

### Setup & Single-Command Launch

```bash
# 1. Clone the repo
git clone https://github.com/arnavvkrs1845-cell/govprocure-sih2026.git
cd govprocure-sih2026

# 2. One-Time Setup (Installs packages, configures SQLite, and seeds realistic data)
npm run setup

# 3. Launch Entire Platform (Frontend + Backend) in 1 Command!
npm run dev
# OR double-click start.bat on Windows!
```

- **Frontend Portal:** `http://localhost:3000`
- **Backend API:** `http://localhost:5000/api`
- **Interactive Swagger Docs:** `http://localhost:5000/api-docs` (or AI Docs at `http://localhost:8000/docs`)

---

## 👥 Team (The Hackathon Trio)

| Role | Responsibility |
|------|---------------|
| 🎨 Frontend Boss | Next.js app, UI pages, responsive design, components |
| ⚙️ Backend Boss | Core API, Auth, Database, Prisma ORM, Endpoints |
| 🤖 AI/Integration Boss | FastAPI, NLTK matching engine, Python integration |

---

## 📄 License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.

---

## 🏆 SIH 2026

Built with ❤️ for Smart India Hackathon 2026
