# Technology Stack & Rationale

Selected to maximize team velocity, debuggability, and reliability within a hackathon timeline while keeping a clean path to production.

---

## 1. Stack Overview

| Layer | Recommended Technology | Purpose & Rationale |
|---|---|---|
| **Frontend Framework** | React + Vite (or Next.js) + TypeScript | Fast dev server, strong typing for telemetry/simulation schemas, rich ecosystem |
| **Styling** | Tailwind CSS | Rapid, consistent industrial control-room UI |
| **Charts** | Recharts or Chart.js | Responsive time-series charts for CO₂, temperature, voltage, current, power |
| **Process Diagrams** | React Flow | Interactive conversion pathway & Digital Twin flow diagrams |
| **VR & 3D Digital Twin** | Three.js / React Three Fiber + WebXR | Interactive 3D & VR Industry Lab walkthrough with desktop fallback |
| **Backend API** | Python FastAPI | Clean async REST + WebSocket support, Pydantic validation, native fit for Python simulation & AI modules |
| **Primary Database** | PostgreSQL | ACID compliance for users, organizations, devices, waste streams, simulations, and audit logs (with JSONB for flexible schemas) |
| **Live Telemetry Option** | WebSockets / SSE (or Firebase RTDB) | Sub-second dashboard updates; use **one** primary realtime mechanism per deployment |
| **IoT Transport** | HTTPS REST (primary) or MQTT (Mosquitto) | HTTPS is simplest for 2 ESP32 nodes; keep payload schema transport-independent |
| **Authentication** | JWT / OAuth2 (FastAPI) or Firebase Auth | Secure role-based and organization-scoped access |
| **AI Service** | Python LLM/Provider abstraction | Structured waste classification, explanations, and report summaries |
| **Simulation Engine** | Python deterministic modules | Transparent mass/energy/feasibility calculations |
| **Deployment** | Docker + Docker Compose | Repeatable local demo and cloud VPS deployment |

---

## 2. Key Technical Decisions

### 2.1 Why FastAPI + Python?
- Simulation models, unit conversions, and AI SDKs are naturally written in Python.
- Using FastAPI avoids maintaining a separate Node.js backend + Python AI microservice during a hackathon. *(If the team prefers TypeScript/NestJS for the core API, keep Python as an internal simulation/AI module.)*

### 2.2 HTTPS REST vs. MQTT for IoT
- **MVP Choice: HTTPS REST (`POST /api/v1/telemetry`)** — Easier to debug with Postman/curl, requires no separate broker setup, and works reliably on campus/hackathon Wi-Fi.
- **Future Upgrade: MQTT** — Ideal if scaling to dozens of continuous devices; the backend ingestion service normalizes both into the same schema.

### 2.3 PostgreSQL vs. Firebase Realtime Database
- **PostgreSQL** is the source of truth for relational multi-tenant data (`organizations`, `users`, `waste_streams`, `simulation_runs`, `audit_logs`) and supports `JSONB` for raw payloads and pathway schemas.
- **Firebase RTDB** can optionally mirror `/live/` paths if the team already has Firebase wired into the frontend, provided database rules restrict writes to authenticated backend/devices.
