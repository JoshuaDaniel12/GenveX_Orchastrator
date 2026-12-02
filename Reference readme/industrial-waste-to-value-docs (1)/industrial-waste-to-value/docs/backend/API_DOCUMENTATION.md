# API Documentation

Base URL: `/api/v1`  
Content-Type: `application/json`  
User Auth: `Authorization: Bearer <JWT>`  
Device Auth: `X-Device-Token: <device_secret>`

---

## 1. Authentication & Organizations

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| `POST` | `/auth/login` | Public | Authenticate user and return JWT |
| `POST` | `/organizations` | Public | Submit new industry registration request |
| `GET` | `/admin/organizations` | Super Admin | List all organizations |
| `PATCH` | `/admin/organizations/{id}/status` | Super Admin | Approve, reject, or suspend organization |
| `GET` | `/users/me` | Authenticated | Get current user profile & role |

---

## 2. Devices & IoT Telemetry

### `POST /api/v1/telemetry`
Ingests a reading from an ESP32 node (`X-Device-Token` required).

**Request (TEG Example):**
```json
{
  "schema_version": "1.0",
  "device_id": "teg-node-01",
  "module": "waste_heat_to_electricity",
  "timestamp": "2026-11-30T10:30:00Z",
  "sequence": 245,
  "measurements": {
    "hot_side_temp_c": 82.5,
    "cold_side_temp_c": 31.2,
    "voltage_v": 1.2,
    "current_a": 0.12
  },
  "status": {
    "thermocouple_hot_ok": true,
    "thermocouple_cold_ok": true,
    "electrical_meter_ok": true
  }
}
```

**Response (`201 Created`):**
```json
{
  "reading_id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "quality": "valid",
  "calculated": {
    "delta_temp_c": 51.3,
    "power_w": 0.144
  }
}
```

### Other Device & Session Endpoints
- `GET /devices` — List permitted devices
- `POST /devices` — Register a new device (returns one-time device token)
- `GET /devices/{device_id}/readings?limit=100` — Historical readings
- `GET /modules/co2/latest` — Latest CO₂ reading + provenance
- `GET /modules/teg/latest` — Latest TEG reading + calculated power
- `POST /iot-sessions` — Start an experiment session
- `POST /iot-sessions/{session_id}/stop` — Stop session and compute summary

---

## 3. Virtual Industrial Lab & Simulations

- `GET /pathways` — List conversion pathways with maturity level & input schema
- `POST /waste-streams` — Register a waste-stream profile
- `GET /waste-streams` — List organization waste streams
- `POST /simulations` — Run a Digital Twin simulation (`pathway_id`, `waste_stream_profile_id`, `inputs`)
- `GET /simulations/{simulation_id}` — Retrieve outputs, assumptions, warnings, and `model_version`
- `POST /simulations/compare` — Compare 2+ saved simulation runs

---

## 4. AI, Matching, Alerts & Reports

- `POST /ai/analyse-waste-stream` — Structure plain-text waste description & suggest pathways
- `POST /ai/explain-results` — Plain-language explanation of sensor trends or simulation outputs
- `POST /resource-matches` — Propose compatible receiving industries
- `GET /alerts` — List active/acknowledged alerts
- `POST /alerts/{alert_id}/acknowledge` — Acknowledge an alert
- `POST /reports` — Generate exportable multi-currency report (`currency`: `INR` | `USD` | `EUR` | `GBP` | `JPY`, storing FX rate snapshot)
- `GET /vr-lab/scene-state` — Fetch combined live (`MEASURED`) and virtual (`SIMULATED`) node states for the 3D/VR Industry Lab

---

## 5. WebSocket Channels

- `ws://<host>/ws/modules/co2` — Live CO₂ telemetry stream
- `ws://<host>/ws/modules/teg` — Live TEG telemetry stream
- `ws://<host>/ws/alerts` — Real-time alert notifications

---

## 6. Standard Error Format

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "hot_side_temp_c exceeds configured sensor range",
    "details": { "field": "measurements.hot_side_temp_c" }
  }
}
```
