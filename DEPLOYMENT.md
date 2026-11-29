# Cup Theory — Deployment Guide

## Architecture Overview

Cup Theory deploys as a **single Render Web Service** serving both the React + Vite frontend (`client/dist`) and the Express 5 REST API (`/api/*`), backed by **Neon PostgreSQL** (`neondb`) via Prisma ORM.

Live URL: `https://cafe-theory-api.onrender.com`

---

## Render Web Service Settings

Configured in [render.yaml](file:///c:/Users/Ashu/OneDrive/Documents/GitHub/Cafe%20Theory/render.yaml):

| Setting | Value |
|---|---|
| **Root Directory** | `.` (repository root) |
| **Runtime** | Node |
| **Build Command** | `npm install --include=dev && npm --prefix server install --include=dev && npx prisma generate && npm run build` |
| **Start Command** | `npx prisma migrate deploy && npm --prefix server start` |
| **Health Check Path** | `/health` |

### Required Render Environment Variables

| Variable | Value |
|---|---|
| `NODE_ENV` | `production` |
| `DATABASE_URL` | Your Neon PostgreSQL connection string (`?sslmode=require`) |
| `JWT_SECRET` | Strong random secret (auto-generated via `render.yaml` or set manually) |
| `JWT_EXPIRES_IN` | `7d` |
| `CLIENT_URL` | `https://cafe-theory-api.onrender.com` |

> `DIRECT_URL` is **not required** — `npx prisma migrate deploy` works directly with your Neon `DATABASE_URL`.

---

## How Routing & Auth Work in Production

- Express serves static assets from `client/dist/` and falls back non-API `GET` routes (`/`, `/explore`, `/orders`, `/admin`, `/admin/login`, etc.) to `client/dist/index.html`.
- `/api/*` routes are registered before the static/SPA fallback, and unknown `/api/*` endpoints return JSON `404`.
- All frontend API calls use relative `/api/...` paths with `credentials: 'include'`, keeping requests and `httpOnly` auth cookies same-origin on `https://cafe-theory-api.onrender.com`.

---

## Local Development

```bash
# 1. Install dependencies (root + client + server)
npm install

# 2. Configure .env with your Neon DATABASE_URL (copy from .env.example)

# 3. Generate Prisma Client & apply migrations (safe, non-destructive)
npx prisma generate
npx prisma migrate deploy

# 4. Start both Vite (5173) and Express (3001)
npm run dev
```

Vite proxies `/api/*` to `http://localhost:3001` automatically via `client/vite.config.ts`.
