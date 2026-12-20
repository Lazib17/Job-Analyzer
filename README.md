# Job Analyzer

Job Analyzer matches a resume to real jobs in Japan, then turns missing skills into a study plan. Listings come from live job boards. Gemini scores, translates, and plans. It does not invent jobs or study links.

## Tech stack

| Layer | Technologies |
|-------|-------------|
| Backend | Python, FastAPI, Playwright, Gemini |
| Frontend | React, Vite, Tailwind CSS |
| Data | Supabase Postgres, with a local SQLite fallback for study plans |
| Hosting | Vercel (site), Render (API) |

## What it does

- Email or Google sign-in, with a JWT kept for later requests
- Resume upload from PDF or Word, with the text extracted for scoring
- Search across Mynavi, CareerCross, Career Forum, and GaijinPot
- Up to four roles, a city, a work style, an experience level, and a Japanese ceiling
- Compatibility scores from Gemini, three jobs at a time
- Saved jobs, a ranked dashboard, and a skills gap
- A short job brief parsed from the listing, plus an English or Japanese translation
- A saved study plan built from YouTube videos and a catalog of readings

## Job sources

| Board | How it is read |
|-------|----------------|
| Mynavi | Playwright, Japanese mid-career and new-graduate pages |
| CareerCross | Playwright. Cloudflare often blocks it |
| GaijinPot Jobs | Playwright |
| Career Forum | Public HTTP API. No browser and no login |

Each board returns at most eight listings. One board can fail without cancelling the others.

## Prerequisites

- Python 3.12
- Node.js 18+
- A [Supabase](https://supabase.com) project
- A [Google AI Studio](https://aistudio.google.com/app/apikey) key for Gemini
- A YouTube Data API key
- A Google Cloud OAuth client ID for Google sign-in

## 1. Database

1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL Editor, run `supabase/schema.sql`.
3. Copy the project URL and API keys from Settings, then API.

Study plans also use `supabase/migration_learning_plans.sql` and `supabase/migration_learning_video_cache.sql`. If those tables are missing, plans are saved in a local SQLite file instead.

## 2. Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
playwright install chromium
copy .env.example .env
```

On macOS or Linux, activate the virtual environment with `source venv/bin/activate` and copy the example env file with `cp .env.example .env`.

Fill in `backend/.env`. Do not commit that file.

```env
SECRET_KEY=your-random-secret-key
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_KEY=your-anon-key
SUPABASE_SERVICE_KEY=your-service-role-key
GOOGLE_API_KEY=your-gemini-key
GOOGLE_MODEL=gemini-3.5-flash
YOUTUBE_API_KEY=your-youtube-key
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
CORS_ORIGINS=http://localhost:5173
```

Start the API:

```bash
uvicorn main:app --reload --port 8000
```

Docs are at http://localhost:8000/docs. Health is at http://localhost:8000/health.

## 3. Frontend

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

The site is at http://localhost:5173. The Vite dev server proxies `/api` to the backend.

## Hosted app

- Site: https://job-analyzer-eight.vercel.app
- API: https://job-analyzer-api-j5pw.onrender.com
- The API service is defined in `render.yaml`. The free Render instance sleeps when idle.

## Main API routes

| Method | Path | Purpose |
|--------|------|---------|
| POST | `/auth/register` | Create an account |
| POST | `/auth/login` | Sign in with email and password |
| POST | `/auth/google` | Sign in with Google |
| POST | `/upload-resume` | Upload a PDF or Word resume |
| POST | `/search-jobs` | Search the four boards and save matches |
| GET | `/jobs/{id}` | Open one saved job |
| POST | `/jobs/{id}/translate` | Translate the page without changing the saved job |
| POST | `/jobs/{id}/favorite` | Save or unsave a job |
| POST | `/analyze-all` | Score the next three unscored jobs |
| POST | `/analyze-job/{id}` | Score one job |
| GET | `/ranked-jobs` | Ranked matches |
| GET | `/skills-gap` | Missing skills across scored jobs |
| POST | `/learning/plans` | Build and save a study plan |

Routes are also mounted under `/api` for the hosted site.

## Project layout

```
backend/
  main.py                 FastAPI app
  routes/                 Auth, jobs, scoring, learning
  services/               Boards, Gemini, YouTube, plans
  data/skill_resources.json
frontend/src/
  pages/                  Landing, search, dashboard, job page
  api/axios.js
supabase/                 Schema and plan migrations
render.yaml               Render API service
```

## Notes

- Gemini is called through `google-generativeai`. The model in use is `gemini-3.5-flash`, with `gemini-3.8-flash` and `gemini-3.5-flash-lite` as fallbacks.
- A score is requested in JSON: a number from 0 to 100, matching skills, missing skills, a suggestion, and an explanation.
- The job brief is parsed in the browser. Gemini is used only when the user asks for a translation.
- Study plans may cite only retrieved YouTube videos and catalog readings. The model is told not to write URLs.
- Never commit `.env` or `backend/local_data.db`.
