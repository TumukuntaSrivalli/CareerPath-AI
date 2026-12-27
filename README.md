# CareerPath AI — Explainable Resume & Career Platform

<p align="center">
  <strong>Transparent 100-Point Resume Intelligence, Fresher Mode, PDF Export &amp; Engineering Career Hub</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.12-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python 3.12" />
  <img src="https://img.shields.io/badge/FastAPI-0.115+-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?style=flat-square" alt="GSAP" />
  <img src="https://img.shields.io/badge/License-MIT-4F46E5?style=flat-square" alt="MIT License" />
</p>

---

## 🎯 Overview

**CareerPath AI** is an open, full-stack career platform built for students, freshers, and software engineers. Instead of opaque "ATS scores," it delivers a transparent **100-point rubric**, **Student / Fresher Mode**, **styled PDF resume export**, **9 career roadmaps**, and **STAR mock interview practice**.

---

## ⚡ Key Highlights

- **🔍 100-Point Explainable Rubric:** Auditable breakdown across Skill Coverage (30%), Experience (20%), Projects (15%), Job Match (15%), Quantified Metrics (10%), and Readability (10%).
- **🎓 Student / Fresher Mode:** Shifts rubric weight to **Projects & Hackathons (25 pts)** and includes 1-click **SDE Intern** and **Data Analyst Intern** sample JDs.
- **📄 Resume Editor & Styled PDF Export:** Rewrite bullets with Voice-to-Resume, manage per-user versions, and export clean **PDF**, **TXT**, or **Markdown** resumes.
- **🗺️ 9 Career Paths & 7-Phase Roadmap:** Step-by-step milestones, skill-gap matrix, and DB-synced **Proof-of-Skills Portfolio**.
- **🧠 STAR Mock Interview & Advisor Chat:** Role-specific technical/behavioral prompts graded on Clarity, Specificity, and Evidence, plus a backend-powered Career Advisor chat.
- **🎨 Electric Indigo & Emerald Mint UI:** High-contrast Light & Dark themes powered by **Framer Motion**, **GSAP + ScrollTrigger**, **Intersection Observer**, and **CSS Transitions**.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 8, React Router v7, Framer Motion, GSAP + ScrollTrigger, Lucide Icons |
| **Backend** | Python 3.12, FastAPI, SQLAlchemy 2.0, Pydantic v2, PyMuPDF, python-docx |
| **Database** | SQLite (`careerpath_ai.db`, auto-created on startup, excluded from Git) |
| **CI / Quality** | GitHub Actions (`pytest`, `tsc --noEmit`, `vite build`) |

---

## 🚀 Quickstart

### 1. Backend (FastAPI)
```bash
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1       # macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
cd ..
set PYTHONPATH=backend
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```
> API: `http://127.0.0.1:8000` • Swagger Docs: `http://127.0.0.1:8000/docs`

### 2. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
> App: `http://localhost:5173`

*(Windows users can also double-click `start_backend.bat` and `start_frontend.bat`.)*
