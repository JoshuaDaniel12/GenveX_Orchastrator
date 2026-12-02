# System Architecture

The platform is built as a **central Software Orchestrator** (modular monolith) connecting two physical IoT prototypes with a Virtual Industrial Lab, AI insight services, and role-based web dashboards.

---

## 1. High-Level Architecture Diagram

```text
                 PHYSICAL IoT PROTOTYPES
             ┌─────────────────────────────┐
             │ CO₂ Sensor + ESP32          │
             │ TEG + Thermocouples + ESP32 │
             │ Voltage / Current Metering  │
             └──────────────┬──────────────┘
                            │ Wi-Fi (HTTPS REST or MQTT)
                            ▼
                 DEVICE INGESTION LAYER
             ┌─────────────────────────────┐
             │ Per-device authentication   │
             │ JSON schema validation      │
             │ Server receipt timestamping │
             │ Unit & range checks         │
             └──────────────┬──────────────┘
                            ▼
                  SOFTWARE ORCHESTRATOR
             ┌─────────────────────────────┐
             │ API & Workflow Coordinator  │
             │ Device & Module Registry    │
             │ RBAC & Organization Scoping │
             │ Rules & Data Provenance     │
             └───────┬───────────┬─────────┘
                     │           │
          ┌──────────┘           └─────────────────┐
          ▼                                        ▼
   LIVE IoT SERVICES                       VIRTUAL LAB SERVICES
┌─────────────────────┐                 ┌────────────────────────┐
│ CO₂ Analytics       │                 │ Waste Stream Profiles  │
│ TEG Calculations    │                 │ Pathway Library        │
│ Device Health       │                 │ Experiment Builder     │
│ Threshold Alerts    │                 │ Simulation Engine      │
└──────────┬──────────┘                 │ Scenario Comparison    │
           │                            └───────────┬────────────┘
           └──────────────────┬─────────────────────┘
                              ▼
                      AI / INSIGHT SERVICES
                 ┌──────────────────────────┐
                 │ Waste classification     │
                 │ Feasibility explanation  │
                 │ Resource matching        │
                 │ Report summarization     │
                 └────────────┬─────────────┘
                              ▼
                    DATA / STORAGE LAYER
                 ┌──────────────────────────┐
                 │ PostgreSQL (core + runs) │
                 │ Live telemetry store     │
                 │ Audit logs & reports     │
                 └────────────┬─────────────┘
                              ▼
                       USER APPLICATION
                 ┌──────────────────────────┐
                 │ Super Admin / Industry   │
                 │ Operator / Jury Viewer   │
                 └──────────────────────────┘
```

---

## 2. Core Architectural Principles

1. **Thin Edge, Smart Orchestrator:** ESP32 devices only acquire sensor data, perform basic sanity checks, and transmit JSON payloads. They never run AI models or process simulations.
2. **Modular Monolith for MVP:** All backend services live in one structured codebase with clear module boundaries (`auth`, `devices`, `telemetry`, `waste`, `simulations`, `ai`, `matching`, `alerts`, `reports`).
3. **Strict Data Provenance:** Every stored and displayed metric carries an explicit provenance tag: `MEASURED`, `CALCULATED`, `SIMULATED`, `AI_ESTIMATE`, `USER_INPUT`, or `REFERENCE_DATA`.
4. **Multi-Tenant Isolation:** Every organization-owned record includes `organization_id`, enforced in backend queries and role guards.
5. **Single Ingestion Contract:** Whether transport is HTTPS REST or MQTT, payloads normalize to one canonical internal schema before reaching analytics and dashboards.

---

## 3. End-to-End Data Flows

### 3.1 Live CO₂ Monitoring Flow
1. MH-Z19B & DS18B20 are read by ESP32 (`co2-node-01`).
2. ESP32 sends JSON over Wi-Fi to `POST /api/v1/telemetry`.
3. Ingestion service authenticates device token, validates ranges, adds `received_at`, and stores raw + normalized values.
4. Live dashboard receives update via WebSocket (`/ws/modules/co2`) or Firebase listener.
5. Optional: User triggers the CO₂-to-alcohol solution Digital Twin simulation, which uses documented engineering assumptions and displays `SIMULATED` outputs separately from `MEASURED` ppm.

### 3.2 Live Waste-Heat (TEG) Flow
1. Hot/cold K-type thermocouples (via MAX6675) and INA219 are read by ESP32 (`teg-node-01`).
2. ESP32 sends JSON to `POST /api/v1/telemetry`.
3. Ingestion/analytics service computes $\Delta T = T_{\text{hot}} - T_{\text{cold}}$ and $P = V \times I$ (`CALCULATED`).
4. Dashboard updates live cards and charts via `/ws/modules/teg`; user can start/stop/save `iot_experiment_sessions`.

### 3.3 Virtual Industrial Lab Flow
1. User selects/creates a `waste_stream_profile` and picks a `conversion_pathway`.
2. User enters process parameters with explicit units.
3. Orchestrator validates inputs against the pathway's JSON schema and invokes the Python `PathwayModel`.
4. Results, assumptions, warnings, and `model_version` are saved in `simulation_runs`.
