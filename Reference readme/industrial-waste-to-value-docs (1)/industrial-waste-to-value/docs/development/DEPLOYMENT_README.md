# Deployment & Hosting Guide

---

## 1. Local Demo Deployment (Docker Compose)

For hackathon jury presentations, run the full stack locally on the demo laptop with Docker Compose so internet hiccups do not break the database or dashboard:

- `postgres`: Persistent volume for readings, profiles, and simulations.
- `backend`: FastAPI container on port `8000`.
- `frontend`: Built static bundle served via Nginx or Vite preview on port `5173`.
- **Network:** Connect both ESP32 nodes and the demo laptop to a dedicated mobile hotspot for predictable local IP routing.

---

## 2. Cloud Production Deployment

- **Frontend:** Vercel / Netlify / Cloudflare Pages over HTTPS.
- **Backend:** Containerized FastAPI on Render, Railway, Fly.io, or a cloud VPS behind HTTPS (Nginx/Caddy reverse proxy).
- **Database:** Managed PostgreSQL (Supabase, Neon, or RDS) with automated daily backups.
- **Security Checklist:** Rotate `JWT_SECRET_KEY`, enforce HTTPS for all `POST /api/v1/telemetry` calls, verify CORS origins, and confirm no secrets exist in the repository.
