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
3. POST `{NEXT_PUBLIC_API_URL}/api/reading` with cards + question (FastAPI, not a Next.js route unless added explicitly)
4. FastAPI calls Claude with structured prompt
5. FastAPI responds with one JSON body (cards + overall_reading + advice)
6. Frontend animates reveal of each card + text (optional progressive text reveal is client-side only, after JSON is received)

---

## API Contracts

### POST /api/reading

MVP: single JSON request and JSON response (`Content-Type: application/json`). No SSE or chunked streaming.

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

- `fetch` the endpoint; parse JSON once the response completes
- Show per-card interpretation (match `name` / `position` from response)
- Show `overall_reading` and `advice` after the card sections
- Optional UX only: stagger layout, typewriter-style reveal, or fade-in — all driven by the fully received JSON, not by server-sent events

---

## Environment Variables

### Frontend (.env.local)

NEXT_PUBLIC_API_URL=http://localhost:8000

### Backend (.env)

ANTHROPIC_API_KEY=your_key_here
ALLOWED_ORIGINS=http://localhost:3000

---

## Code Standards

- TypeScript strict — no any
- Pydantic models for all API data
- Async/await throughout
- Error boundaries on frontend
- Try/except on all Claude calls
- Never commit API keys
<!-- END:nextjs-agent-rules -->
