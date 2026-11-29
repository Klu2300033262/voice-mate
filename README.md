# VoiceMate 🎙️💪

**Your Voice-First AI Fitness and Everyday Life Assistant**

VoiceMate is a mobile-responsive, voice-first fitness assistant designed for Indian users. Control workouts, track fitness, and manage your routine using your voice — hands-free, in the language you think in.

Built for the **Wispr Flow – Build for Bharat** hackathon (Round 2).

> **Current stage: 2 of 10 — Interactive Fitness Dashboard.**
> Stage 2 adds a fully functional frontend: navigation, a workout library, interactive workout sessions with set/rep tracking, a working rest timer, progress statistics from real session data, and settings — all persisted locally in the browser (Stage 5 moves persistence to FastAPI + SQLite). Voice commands, multilingual voice, posture detection, and nutrition arrive in later stages; nothing pretends to be functional before its stage ships.

---

## Technology Stack

| Layer            | Technology                                    |
| ---------------- | --------------------------------------------- |
| Frontend         | React 19, Vite, JavaScript, Tailwind CSS v4   |
| Backend          | Python 3.11+, FastAPI, Uvicorn                |
| Database         | SQLite (persistent Docker volume)             |
| Web server/proxy | nginx (serves the React build, proxies `/api`)|
| Containerization | Docker & Docker Compose                       |

## Architecture

```
Browser ──► http://localhost:3000
              │
              ▼
   ┌─────────────────────┐   /api/* proxied    ┌──────────────────────┐
   │  frontend container │ ──────────────────► │  backend container   │
   │  nginx + React build│   (Docker network)  │  FastAPI + Uvicorn   │
   └─────────────────────┘                     │  port 8000           │
                                               └──────────┬───────────┘
                                                          │
                                                          ▼
                                               ┌──────────────────────┐
                                               │  SQLite /app/data    │
                                               │  (named volume:      │
                                               │   voicemate-data)    │
                                               └──────────────────────┘
```

- The browser only ever talks to **relative** `/api/...` URLs — no hardcoded `localhost` in browser code. In Docker, nginx forwards those requests to the backend container over the Compose network; in local development, the Vite dev server proxy does the same.
- The backend is additionally exposed on host port **8000** for direct access and the interactive API docs.
- SQLite lives in `/app/data`, mounted from the named volume `voicemate-data`, so data survives container recreation.

## Directory Structure

```
voicemate/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/        # AppLayout, Sidebar, MobileNavigation
│   │   │   ├── dashboard/     # CurrentSessionCard, RecentActivity
│   │   │   ├── workouts/      # WorkoutCard, ExerciseCard, SetTracker,
│   │   │   │                  # WorkoutProgress, WorkoutSummary
│   │   │   ├── timer/         # RestTimer (timestamp-based countdown)
│   │   │   ├── voice/         # MicrophoneButton (honest Stage 3 placeholder)
│   │   │   ├── progress/      # StatCard, CategoryDistribution, SessionHistoryList
│   │   │   └── BackendStatus.jsx
│   │   ├── pages/             # Dashboard, Workouts, WorkoutDetail,
│   │   │                      # ActiveWorkout, Progress, Settings
│   │   ├── context/           # WorkoutSessionContext (reducer state machine),
│   │   │                      # SettingsContext
│   │   ├── data/              # Workout/exercise library definitions
│   │   ├── hooks/             # useBackendHealth, useRestTimer, useNow
│   │   ├── services/          # api.js (fetch client, relative URLs)
│   │   ├── utils/             # storage, format, stats, sound helpers
│   │   ├── styles/            # Tailwind v4 theme (charcoal + lime)
│   │   ├── App.jsx            # Router + providers
│   │   └── main.jsx
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── nginx.conf             # Serves SPA + proxies /api to backend
│   ├── Dockerfile             # Multi-stage: node build → nginx
│   └── .dockerignore
├── backend/
│   ├── app/
│   │   ├── main.py            # FastAPI app, CORS, logging, error handling
│   │   ├── api/               # Central router + health endpoint
│   │   ├── core/              # Settings (env-driven, safe defaults)
│   │   ├── database/          # SQLite init + connection helper
│   │   ├── models/            # (future) workout & user models
│   │   └── services/          # (future) business logic
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .dockerignore
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## Prerequisites

- **Docker Desktop** (or Docker Engine + Compose v2) — the only requirement for running the full stack.
- For local (non-Docker) development: **Node.js 20+** and **Python 3.11+**.
- Works on Windows, macOS, and Linux. No API keys, accounts, or `.env` file needed.

## Quick Start with Docker

```bash
cd voicemate
docker compose up --build
```

Then open:

| URL                              | What you get                      |
| -------------------------------- | --------------------------------- |
| http://localhost:3000            | VoiceMate React application       |
| http://localhost:8000/api/health | Backend health JSON               |
| http://localhost:8000/docs       | Interactive FastAPI documentation |

Stop with `Ctrl+C` or `docker compose down`. Database data is preserved — remove it explicitly with `docker compose down -v` if you ever want a clean slate.

## Local Development (without Docker)

**Backend**

```bash
cd voicemate/backend
python -m venv .venv
# Windows: .venv\Scripts\activate    macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

**Frontend** (separate terminal)

```bash
cd voicemate/frontend
npm install
npm run dev
```

The Vite dev server runs on http://localhost:3000 and proxies `/api` to the backend on port 8000.

## Environment Variables

All optional — everything starts with safe defaults. See [.env.example](./.env.example).

| Variable                 | Default                                      | Purpose                                     |
| ------------------------ | -------------------------------------------- | ------------------------------------------- |
| `VOICEMATE_DATA_DIR`     | `./data` (local) / `/app/data` (Docker)      | Where the SQLite file is stored             |
| `VOICEMATE_CORS_ORIGINS` | localhost:3000 / 127.0.0.1:3000 / Vite ports | Allowed CORS origins for the API            |
| `VITE_API_PROXY_TARGET`  | `http://localhost:8000`                      | Dev-server proxy target (local dev only)    |
| `SPEECH_API_KEY`         | — (unused)                                   | Reserved for Stage 3 voice integration      |
| `LANGUAGE_API_KEY`       | — (unused)                                   | Reserved for Stage 6 multilingual support   |

## Troubleshooting

| Problem | Fix |
| ------- | --- |
| `port is already allocated` | Another process is using 3000 or 8000. Stop it, or start VoiceMate on different host ports without editing any file: set `VOICEMATE_FRONTEND_PORT` / `VOICEMATE_BACKEND_PORT` (e.g. PowerShell: `$env:VOICEMATE_FRONTEND_PORT=3100; $env:VOICEMATE_BACKEND_PORT=8100; docker compose up --build`). |
| Frontend shows **Backend unreachable** | Check `docker compose ps` — the backend must be `healthy`. Inspect logs with `docker compose logs backend`. |
| Changes not appearing after rebuild | Run `docker compose up --build` (the `--build` flag matters), or `docker compose build --no-cache` for a fully clean rebuild. |
| Database seems empty after restart | Expected only if you ran `docker compose down -v`, which deletes the `voicemate-data` volume. A plain `down`/`up` keeps data. |
| Slow first build | The first build downloads base images and npm/pip packages. Subsequent builds use the Docker layer cache and are much faster. |
| Windows line-ending warnings | Harmless. Configure `git config core.autocrlf input` if you want to silence them. |

## Stage 1 Completion Checklist

- [x] Monorepo structure: `frontend/` + `backend/` + Docker at the root
- [x] React 19 + Vite + Tailwind CSS v4 frontend with premium dark fitness theme
- [x] Responsive landing experience (mobile / tablet / desktop)
- [x] Live backend connection status fetched from the real health API
- [x] FastAPI backend with `GET /api/health`, CORS, central API router, logging, and global exception handling
- [x] SQLite initialisation in a persistent `/app/data` volume (no invented tables/data)
- [x] Production Dockerfiles (multi-stage frontend build, non-root backend user)
- [x] `docker compose up --build` one-command startup, health checks, restart policies
- [x] nginx reverse proxy so the browser never needs container hostnames
- [x] `.env.example`, `.gitignore`, `.dockerignore` — no secrets, no required `.env`
- [x] FastAPI docs at `/docs`

## Stage 2 Completion Checklist

- [x] Client-side navigation (React Router): Dashboard, Workouts, Active Workout, Progress, Settings — no full-page reloads
- [x] Workout library data module: Leg Day, Chest Day, Arm Day (9 exercises with IDs, targets, instructions)
- [x] Interactive workout sessions driven by a pure reducer state machine (start, record sets/reps, next exercise, pause/resume, finish, summary)
- [x] Invalid-action guards: no double set completion, no negative reps, no advancing past the final exercise, no finishing twice, no overlapping rest timers
- [x] Rest timer: 30/60/90s presets, start/pause/resume/reset, timestamp-based countdown (tab-throttle safe), interval cleanup, finish beep (optional)
- [x] Floating microphone button with an honest "coming in Stage 3" message — no fake listening states
- [x] Progress page computed from real completed sessions (totals, category distribution, history) with genuine empty states
- [x] Settings: language (English/Telugu/Hindi), default rest duration, sound toggle, clear-history confirmation — persisted in localStorage
- [x] Session/history persistence across refresh (active sessions restore as paused)
- [x] Stage 1 preserved: backend, health endpoint, SQLite volume, Docker services, nginx proxy
- [x] Fixed frontend container healthcheck (IPv6 localhost) and stale-HTML caching (`Cache-Control: no-cache` on the SPA shell)

## Roadmap — Stages 2 to 10

| Stage | Focus | Status |
| ----- | ----- | ------ |
| 2  | Interactive fitness dashboard — navigation, workout sessions, rest timer, progress, settings | ✅ Done |
| 3  | Voice command engine — mic capture, speech-to-text, intent handling | Planned |
| 4  | Workout tracking — sets, reps, sessions, streaks, history | Planned |
| 5  | Backend persistence — move sessions/preferences to FastAPI + SQLite | Planned |
| 6  | Multilingual support — Hindi + regional Indian languages | Planned |
| 7  | Camera-based posture detection and rep counting | Planned |
| 8  | Nutrition tracking with Indian food database | Planned |
| 9  | Insights dashboard — progress analytics and goal coaching | Planned |
| 10 | Polish, offline resilience, accessibility audit, final demo build | Planned |

---

*VoiceMate — because fitness guidance should speak your language.*
