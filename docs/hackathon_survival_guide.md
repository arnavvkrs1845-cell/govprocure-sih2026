# 🚨 GovProcure: The 17-Hour Hackathon Survival Guide

**Current Time:** ~8:00 PM
**Deadline:** Tomorrow 1:00 PM (17 Hours left)
**Team:** 3 Members (Beginners)

> [!CAUTION]
> **HACKATHON GOLDEN RULE: "Fake it till you make it."** 
> You do NOT need a production-ready, fully secure, 100% complete app to win. You need a **beautiful UI** and a **working happy-path demo**. If a feature is too hard to code, hardcode the data in the UI and talk about it in the pitch. Judges buy the *vision*, not just the code.

---

## 👥 The 3-Member Division

You have exactly 3 people. Do not overlap on the same files or you will get Git merge conflicts and waste time. Divide and conquer:

### 🎨 Member 1: The Frontend & UI Boss
**Goal:** Make the app look incredibly beautiful. (Next.js, Tailwind CSS)
**Your Focus:**
1. **The Landing Page (`src/app/page.tsx`)**: Needs a hero section, problem statement, and "Get Started" buttons.
2. **Dashboard (`src/app/dashboard/startup/page.tsx`)**: Where startups see challenges and pilot status.
3. **Marketplace (`src/app/marketplace/page.tsx`)**: A clean grid of govt challenges and startup solutions.
*Don't wait for the backend to be ready! Use fake, hardcoded JSON data for now so it looks fully populated.*

### ⚙️ Member 2: The Backend & Data Boss
**Goal:** Build the engine that saves and fetches data. (Express, Prisma, PostgreSQL)
**Your Focus:**
1. **Database Schema**: We already built `schema.prisma`. Run `npx prisma db push` to sync it to the database.
2. **Auth API**: Make a simple Login/Register route (`modules/auth/auth.controller.ts`). (Tip: If JWTs are too hard right now, just return a success message and fake the auth on the frontend).
3. **Challenges API**: Make routes to Create a Challenge (POST) and Get all Challenges (GET).
4. **Applications API**: Make a route for a Startup to apply to a Pilot (POST).

### 🤖 Member 3: The AI & Integration Boss
**Goal:** Make the "AI" work and connect the front to the back. (Python, FastAPI, API Integration)
**Your Focus:**
1. **AI Matching (`ai-service/app/services/matching_service.py`)**: Write a simple Python script using `nltk` that takes a Government Challenge (e.g., "Need drone for agriculture") and matches it with a Startup Solution ("Agri-Drone X") by simply checking if words match. (Keep it super simple!).
2. **Connecting Frontend to Backend**: Go into the Next.js frontend (`src/lib/api/client.ts`) and use `fetch` or `axios` to connect Member 1's UI buttons to Member 2's Backend APIs.
3. **Pitch Deck**: Start making the PPT now. Do not wait until 12 PM tomorrow.

---

## 🕒 The 17-Hour Timeline (Follow Strictly)

### Phase 1: The Setup (8:00 PM - 10:00 PM)
- **Goal:** Everyone gets the code running locally on their laptops.
- **Member 1:** Run `npm run dev` in `/frontend`. Change some text on the homepage to prove it works.
- **Member 2:** Install PostgreSQL. Run `npx prisma migrate dev --name init` in `/backend`. Start the server.
- **Member 3:** Install Python. Run `pip install -r requirements.txt` and start FastAPI in `/ai-service`.

### Phase 2: The Build (10:00 PM - 3:00 AM)
- **Member 1:** Build the 3 core pages using Tailwind. Put fake text in them.
- **Member 2:** Build the 3 core API routes (Login, Get Challenges, Apply to Pilot). Test them using Postman.
- **Member 3:** Build the Python matching endpoint. Write the first 5 slides of the Pitch Deck.

> [!NOTE] 
> **3:00 AM - 7:00 AM:** SLEEP. Do not skip this. A 4-hour nap prevents your brains from crashing during the presentation tomorrow.

### Phase 3: The Integration (7:00 AM - 10:00 AM)
- **Goal:** Connect the UI to the API.
- **Member 3:** Sit with Member 1. Take the fake data out of the UI and replace it with `fetch('http://localhost:5000/api/challenges')`.
- **Member 2:** Help fix any bugs when the frontend tries to call the backend (watch out for CORS errors!).

### Phase 4: The Pitch Polish (10:00 AM - 1:00 PM)
- **Goal:** Code freeze. Stop writing new features.
- **Everyone:** Test the "Happy Path" (Register -> View Challenge -> Apply -> Get Matched).
- Practice the pitch. Decide exactly who speaks when. Record a 2-minute screen recording of the app working just in case the live demo fails (this is a lifesaver!).

---

## 🛠️ Cheat Sheet for Absolute Beginners

### Git Commands (To share code)
Always communicate before pushing to avoid overwriting each other!
```bash
git pull origin main       # 1. ALWAYS do this before you start working
git add .                  # 2. Stage your changes
git commit -m "my update"  # 3. Save your changes locally
git push origin main       # 4. Push to GitHub
```

### If you get stuck on a coding error:
1. Copy the **exact error message**.
2. Paste it directly to me (your AI assistant). 
3. Tell me which file you are in. I will give you the exact code to fix it.

### If a feature is too hard:
Drop it. If the AI matching is failing, write a Python endpoint that just returns a random number for the "match score". The judges won't read your source code line-by-line during a 5-minute pitch. Focus on a great story and a working UI!
