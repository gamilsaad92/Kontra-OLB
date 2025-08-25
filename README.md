# Kontra — Occupancy‑Linked Bonds (OLB) SaaS

A monorepo implementing an MVP system to issue, verify, calculate, and service **Hotel Occupancy‑Linked Bonds**.
Includes:
- **API** (Express + Supabase)
- **UI** (React + Vite + Tailwind)
- **DB schema** (Supabase SQL)
- CI/CD stubs (Render, Vercel, GitHub Actions)

## Quick start
1) Create a Supabase project → copy **SUPABASE_URL** and **Service Role** key.
2) In Supabase SQL editor, run `db/schema.sql` then `db/seed.sql` (optional).
3) Copy `.env.example` to `.env` (root *and* `api/.env.example` to `api/.env`) and fill values.
4) Install & run:
```bash
pnpm -v || npm i -g pnpm
pnpm install
pnpm --filter kontra-olb-api dev         # API on :8787
pnpm --filter kontra-olb-ui dev          # UI on :5173 (VITE_API_URL must point to API)
```

## Deploy
- **API (Render)**: see `infra/render.yaml` and set env vars.
- **UI (Vercel)**: set Root Directory to `ui/`, set `VITE_API_URL` to your API URL.

> Security note: Keep `SUPABASE_SERVICE_ROLE` **server-only**. Enable RLS and role-based policies before production.
