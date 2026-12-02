# AI-Powered Industrial Waste-to-Value Platform

> **Status:** Pre-development Blueprint & Architecture Documentation  
> **Core Concept:** Two physical IoT prototypes + a Virtual Industrial Lab (Digital Twin) + one central Software Orchestrator.

---

## 1. Overview

The **AI-Powered Industrial Waste-to-Value Platform** helps industries monitor waste streams, evaluate resource recovery potential, and match waste producers with potential industrial consumers.

The platform operates in two distinct, clearly separated modes inside one unified web application:

1. **Live IoT Lab:** Streams, validates, and visualizes real-time telemetry from two physical bench-scale hardware prototypes.
2. **Virtual Industrial Lab (Digital Twin):** Allows users to configure waste-stream profiles, run documented process simulations for additional conversion pathways, compare scenarios, and review AI-assisted feasibility insights.

**Core Engineering Principle:** *Measure what is real, calculate what can be derived, and label what is simulated.*

---

## 2. Problem Statement

Industrial facilities routinely release CO₂-rich exhaust streams, waste heat, and material by-products without real-time visibility into their recovery value. Without structured monitoring, standardized characterization, and decision-support tools, industries struggle to:

- Quantify waste-stream characteristics and temporal trends.
- Evaluate whether a waste-to-product or energy-recovery pathway is technically feasible.
- Identify nearby industries that can reuse their waste streams as raw inputs.

---

## 3. Solution & Key Features

- **Physical IoT Module A — CO₂ Monitoring & Alcohol Content/Concentration Feasibility Simulation:** Uses an ESP32 and MH-Z19B NDIR CO₂ sensor (with DS18B20 temperature sensing) to stream live readings and feed an AI/Digital Twin CO₂-to-alcohol solution feasibility workflow *(simulation only; no physical alcohol synthesis)*.
- **Physical IoT Module B — Waste Heat to Electricity (TEG):** Uses generator-rated thermoelectric generator (TEG) modules, K-type thermocouples (MAX6675), and an INA219 current/voltage sensor with an ESP32 to convert a controlled bench-scale heat difference into measurable DC power.
- **Digital Twin & Virtual Reality (VR) Industry Lab:** Interactive 3D/WebXR virtual facility walkthrough and modular simulation engine for exploring conversion pathways (including simulated alcohol concentration in solution, CO₂ to calcium carbonate, fly ash to geopolymer, and flue-gas treatment) without building physical hardware for every process.
- **AI Decision Support & Industry Matching:** Structures waste descriptions, explains sensor trends, suggests candidate pathways, and proposes transparent producer-to-receiver matches.
- **Multi-Currency Reporting:** Exportable economic and resource-recovery reports supporting multiple currencies (`INR`, `USD`, `EUR`, `GBP`, `JPY`) with timestamped FX rate snapshots.
- **Role-Based Dashboards & Jury Mode:** Dedicated interfaces for Super Admin, Industry Admin, Operator, and read-only Viewer / Jury presentation mode.
- **Strict Data Provenance:** Every UI metric carries a provenance badge (`MEASURED`, `CALCULATED`, `SIMULATED`, `AI_ESTIMATE`, `USER_INPUT`, `REFERENCE_DATA`).

---

## 4. Recommended Tech Stack (Summary)

| Layer | Selection |
|---|---|
| **Frontend** | React (Vite or Next.js) + TypeScript + Tailwind CSS + Recharts + React Flow |
| **Backend Orchestrator** | Python FastAPI (modular monolith) |
| **Database & Live Telemetry** | PostgreSQL (relational/multi-tenant) + Firebase Realtime Database or WebSockets |
| **IoT Hardware & Firmware** | ESP32 DevKit, MH-Z19B, DS18B20, TEG, K-Type Thermocouples, MAX6675, INA219 (C++/Arduino) |
| **AI & Simulation** | Python deterministic pathway models + LLM/AI insight service |

See [`docs/TECH_STACK.md`](docs/TECH_STACK.md) for rationale and alternatives.

---

## 5. Documentation Map

### Pre-Development Essential Blueprint (Start Here)
1. `README.md` — Project overview & navigation (this file)
2. [`docs/PROJECT_SCOPE.md`](docs/PROJECT_SCOPE.md) — Scope, exclusions, and physical vs. simulated boundaries
3. [`docs/SYSTEM_ARCHITECTURE.md`](docs/SYSTEM_ARCHITECTURE.md) — End-to-end architecture and orchestrator design
4. [`docs/TECH_STACK.md`](docs/TECH_STACK.md) — Technology selections and trade-offs
5. [`docs/frontend/USER_ROLES.md`](docs/frontend/USER_ROLES.md) — RBAC matrix for Super Admin, Industry Admin, Operator, and Viewer/Jury
6. [`docs/backend/DATABASE_SCHEMA.md`](docs/backend/DATABASE_SCHEMA.md) — Tables, relationships, and multi-tenant isolation
7. [`docs/backend/API_DOCUMENTATION.md`](docs/backend/API_DOCUMENTATION.md) — REST & WebSocket API contracts
8. [`docs/iot/IOT_ARCHITECTURE.md`](docs/iot/IOT_ARCHITECTURE.md) — ESP32 hardware, wiring, and telemetry pipeline

### Full Documentation Tree
- **Frontend:** [`FRONTEND_README.md`](docs/frontend/FRONTEND_README.md), [`USER_ROLES.md`](docs/frontend/USER_ROLES.md), [`UI_UX_GUIDELINES.md`](docs/frontend/UI_UX_GUIDELINES.md)
- **Backend:** [`BACKEND_README.md`](docs/backend/BACKEND_README.md), [`DATABASE_SCHEMA.md`](docs/backend/DATABASE_SCHEMA.md), [`API_DOCUMENTATION.md`](docs/backend/API_DOCUMENTATION.md), [`AUTHENTICATION_README.md`](docs/backend/AUTHENTICATION_README.md)
- **IoT & Hardware:** [`IOT_ARCHITECTURE.md`](docs/iot/IOT_ARCHITECTURE.md), [`CO2_MONITORING_README.md`](docs/iot/CO2_MONITORING_README.md), [`TEG_ENERGY_README.md`](docs/iot/TEG_ENERGY_README.md), [`IOT_DATA_FORMAT.md`](docs/iot/IOT_DATA_FORMAT.md)
- **AI & Digital Twin:** [`AI_MODULE_README.md`](docs/ai/AI_MODULE_README.md), [`DIGITAL_TWIN_README.md`](docs/ai/DIGITAL_TWIN_README.md), [`INDUSTRY_MATCHING_README.md`](docs/ai/INDUSTRY_MATCHING_README.md), [`CONVERSION_PATHWAYS.md`](docs/ai/CONVERSION_PATHWAYS.md)
- **Development & Deployment:** [`INSTALLATION.md`](docs/development/INSTALLATION.md), [`ENVIRONMENT_VARIABLES.md`](docs/development/ENVIRONMENT_VARIABLES.md), [`GIT_WORKFLOW.md`](docs/development/GIT_WORKFLOW.md), [`TESTING_README.md`](docs/development/TESTING_README.md), [`DEPLOYMENT_README.md`](docs/development/DEPLOYMENT_README.md)

---

## 6. Quick Start

See [`docs/development/INSTALLATION.md`](docs/development/INSTALLATION.md) for local setup of the frontend, backend, database, and ESP32 firmware.
