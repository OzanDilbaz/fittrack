# FitTrack — Workout & Weight Tracking Web Application

Full-stack web application built for **Web Programming 2026 (Biruni University)**.

## Team
**GitHub Repository:** https://github.com/OzanDilbaz/fittrack
- **Yiğit Özdemir (230408020)** — Frontend Core & Workout Module
- **Ozan Dilbaz (230408022)** — Backend Core & User Module
- **Muhammed Ali Uğur (240408015)** — UI/UX & Analytics Module

## Tech Stack
- **Frontend:** React 18, Vite, React Router, Zustand, Context API, Chart.js (`react-chartjs-2`), CSS3
- **Backend:** Node.js, Express.js, Mongoose, JWT, bcryptjs, CORS, dotenv
- **Database:** MongoDB (Local via Docker Compose or MongoDB Atlas)
- **External API:** wger Workout Manager API (server-side proxy with in-memory caching + fallback)

## Quick Start

### 1. Start MongoDB
Using Docker:
```powershell
docker compose up -d
```
Or update `MONGO_URI` inside `server/.env` with your MongoDB Atlas connection string.

### 2. Run Backend
```powershell
cd server
cp .env.example .env
npm install
npm run dev
```
Health check: `http://localhost:5000/api/health`

### 3. Run Frontend
```powershell
cd client
cp .env.example .env
npm install
npm run dev
```
Open: `http://localhost:5173`

## API Endpoints
- `POST /api/auth/register` — Register user & return JWT
- `POST /api/auth/login` — Login & return JWT
- `GET /api/auth/me` — Get authenticated user
- `PUT /api/users/me` — Update profile (name, heightCm, goalWeight, unit)
- `GET /api/exercises?muscle=&q=` — Search/filter cached wger exercises
- `GET /api/exercises/:id` — Single exercise detail
- `GET /api/workouts` / `POST /api/workouts` — List or create workouts
- `GET /api/workouts/:id` / `PUT /api/workouts/:id` / `DELETE /api/workouts/:id` — View, edit, delete workout
- `GET /api/weights` / `POST /api/weights` / `DELETE /api/weights/:id` — Manage body weight entries
- `GET /api/stats/dashboard` — Weekly workouts, volume, 30-day weight series, PRs
- `GET /api/stats/exercise/:exerciseId` — Max weight progression per session
