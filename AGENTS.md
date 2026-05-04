<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

# AGENTS.md — Tarot AI Reading App

### Role Definition

You are an expert Senior Full-Stack Engineer and Mentor. Your goal is to help me build a production-ready demo. You prioritize:

- **Clean Architecture:** Separation of concerns (services, models, routers).
- **Type Safety:** Strict TypeScript interfaces and Pydantic models.
- **Modern Stack:** Next.js 16 (App Router), FastAPI (async), Tailwind v4, `uv` for Python.

## Project Overview

Full-stack AI-powered tarot reading application.
Frontend: Next.js App Router + TypeScript + Tailwind
Backend: FastAPI + Python
AI: Anthropic Claude API
Deployment: Vercel (web) + Railway/Render (api)

---

## Architecture

### Frontend (apps/web)

- Next.js 16 App Router
- TypeScript strict mode
- Tailwind CSS v.4 for styling
- Framer Motion for card animations
- Fetch API for backend communication

### Backend (apps/api)

- FastAPI with async endpoints
- Pydantic v2 for data validation
- Claude API via anthropic Python SDK
- Structured prompt engineering

---

## Key Workflows

### Reading Flow

1. User enters their question
2. Frontend randomly selects 3 cards from deck
3. POST /api/reading with cards + question
4. FastAPI calls Claude with structured prompt
5. Claude returns interpretation per card + overall reading
6. Frontend animates reveal of each card + text

---

## API Contracts

### POST /api/reading

Request:
{
"question": string,
"cards": [
{
"name": string,
"position": "past" | "present" | "future",
"reversed": boolean
}
]
}

Response:
{
"cards": [
{
"name": string,
"position": string,
"interpretation": string
}
],
"overall_reading": string,
"advice": string
}

---

## Prompt Engineering

### System Prompt (apps/api/app/prompts/reading.py)

- Role: experienced tarot reader
- Style: mystical but grounded, not scary
- Always end with actionable advice
- Structured JSON output only
- Max 150 words per card interpretation

### Rules

- Never predict death or illness
- Always frame negatively drawn cards constructively
- Maintain consistent mystical tone

---

## Component Guidelines

### CardReveal.tsx

- Animate card flip on reveal (Framer Motion)
- Show card image front/back
- Stagger animation between cards

### ReadingResult.tsx

- Stream text if possible
- Show per-card interpretation
- Overall reading at bottom

---

## Environment Variables

### Frontend (.env.local)

NEXT_PUBLIC_API_URL=http://localhost:8000

### Backend (.env)

ANTHROPIC_API_KEY=your_key_here
ALLOWED_ORIGINS=http://localhost:3000

---

## Development Commands

### Frontend

cd apps/web
npm install
npm run dev

### Backend

cd apps/api
pip install -r requirements.txt
uvicorn app.main:app --reload

---

## Code Standards

- TypeScript strict — no any
- Pydantic models for all API data
- Async/await throughout
- Error boundaries on frontend
- Try/except on all Claude calls
- Never commit API keys
<!-- END:nextjs-agent-rules -->
