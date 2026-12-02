# EduMind AI 🧠 — "Learning that adapts to you."

EduMind AI is an AI-powered personalized learning platform that understands **why** a student is struggling, detects exact misconceptions, and dynamically adapts the learning experience in real time.

---

## 🎯 Problem & Solution

### The Problem
Traditional e-learning platforms treat every student the same. When a student makes a mistake, they receive the same generic feedback and the same fixed curriculum, regardless of whether their mistake was a quick syntax typo or a deep conceptual misunderstanding.

### The Solution: EduMind AI
EduMind AI maintains a persistent knowledge profile for every student. When a student answers a question incorrectly, the AI analyzes their historical performance, current mastery, and error pattern to deliver:
1. **Targeted Misconception Diagnosis** (e.g., Conceptual Gap vs. Syntax Confusion)
2. **Adaptive Explanation Styles** (Step-by-Step, Example-based, Visual Analogy, Simple)
3. **Branching Learning Paths & Next Question Selection** (Reteach vs. Reinforce)

---

## 🏗️ Architecture & Tech Stack

```
[ React + Vite Frontend ] <---------------------> [ FastAPI Backend ]
        |                                                 |
  Tailwind CSS                                  +---------+---------+
  Recharts Data Viz                             |                   |
  Direct Role Switcher                  [ MongoDB Atlas ]   [ Gemini 2.5 Flash ]
```

- **Frontend**: React 19, Vite, Tailwind CSS, Recharts, Lucide Icons
- **Backend**: FastAPI, Pydantic v2, Motor (Async MongoDB Driver)
- **Database**: MongoDB Atlas Cloud Persistence
- **AI Engine**: Google Gemini API (`gemini-2.5-flash`) + Deterministic Pedagogical Rule Engine
- **Auth Status**: Frictionless local preview (Firebase auth decoupled to allow immediate exploration; full login will be re-added upon final completion)

---

## 🚀 Quick Start Guide

### 1. Backend Setup
```bash
cd backend
# Install dependencies
pip install -r requirements.txt

# Start backend server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```
- Backend runs at: `http://localhost:8000`
- Interactive Swagger Docs: `http://localhost:8000/docs`

### 2. Frontend Setup
```bash
# Install dependencies
npm install

# Start frontend dev server
npm run dev
```
- Frontend runs at: `http://localhost:5173`

---

## 🎪 Quick Walkthrough & Demo Guide

1. **Landing Page** (`/`):
   - Click **"Start Learning"** to jump straight into the Student Dashboard.
   - Or click **"See How It Works"** for the side-by-side adaptive demo.

2. **Student Dashboard** (`/dashboard`):
   - Shows real-time mastery scores, streak counter, topics mastered, and personalized AI recommendations.

3. **Learning Path & Modules** (`/learning-path`):
   - Complete structured curriculum with Units, Modules, and Lessons (`/lessons/:lessonId`).
   - Includes real-time AI remediation popups on tricky concept checks.

4. **Exam Portal & Academic Records** (`/exams` & `/academic-record`):
   - Take structured diagnostic or final course assessments.
   - View transcripts and persistent performance histories.

5. **AI Tutor Chat** (`/ai-tutor`):
   - Ask questions with adaptive styles (*Explain simply*, *Give me an example*, *Visual analogy*).

6. **1-Click Role Switcher** (Navbar & Sidebar):
   - Click **"Switch to Teacher View"** in the top navigation bar to instantly inspect educator analytics (`/teacher`) with zero login friction.

---

## 📜 Key API Endpoints

- `GET /health`: Server & MongoDB connection status
- `GET /api/users/me`: Current user profile (Student / Teacher)
- `GET /api/learning-path/me`: Academic curriculum tree and progress
- `GET /api/exams/definitions`: Available structured exams
- `POST /api/ai/personalized-analysis`: Context-aware Gemini analysis
- `POST /api/ai/compare-students`: Side-by-side misconception comparison
- `GET /api/teacher/overview`: Class-wide metrics for educators
