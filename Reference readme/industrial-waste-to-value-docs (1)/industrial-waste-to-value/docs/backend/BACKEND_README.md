# Backend Orchestrator Architecture

The backend is a **Python FastAPI modular monolith** serving as the central orchestrator for authentication, IoT telemetry ingestion, live analytics, Digital Twin simulations, AI insights, and industry matching.

---

## 1. Folder Structure

```text
backend/
├── app/
│   ├── main.py                # FastAPI app, CORS, router registration, WebSockets
│   ├── core/                  # Config, security, JWT/Firebase auth, dependencies
│   ├── database/              # SQLAlchemy/asyncpg models, migrations (Alembic)
│   ├── schemas/               # Pydantic request/response & telemetry schemas
│   ├── api/v1/                # Versioned REST endpoints
│   ├── ingestion/             # Device auth, payload validation, normalization
│   ├── analytics/             # Live CO₂ trends, TEG ΔT & power calculations
│   ├── simulations/           # PathwayModel base class + pathway plugins
│   ├── ai/                    # Prompting, guardrails, structured waste analysis
│   ├── matching/              # Transparent rule-based + AI-assisted matching
│   ├── alerts/                # Thresholds, stale-device detection, notifications
│   └── reports/               # JSON/PDF/CSV report generation
└── tests/
```

---

## 2. Core Responsibilities

1. **IoT Ingestion & Normalization:** Authenticate devices via `X-Device-Token`, validate JSON schema and physical ranges, preserve raw payload, compute derived values (`delta_temp_c`, `power_w`), and broadcast updates.
2. **Workflow Coordination:** Trigger live analytics, threshold alerts, and WebSocket pushes when telemetry arrives.
3. **Simulation Execution:** Validate user inputs against pathway schemas, run deterministic `PathwayModel` plugins, and persist `model_version`, `assumptions`, and `warnings`.
4. **RBAC Enforcement:** Verify user JWT, role, and `organization_id` on every protected endpoint.
