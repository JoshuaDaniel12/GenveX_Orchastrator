# Testing & Validation Procedures

---

## 1. Backend & API Tests (`pytest`)

- Unit tests for $\Delta T$, $P = V \times I$, and `PathwayModel` calculations.
- Schema validation tests ensuring malformed or out-of-range telemetry is quarantined, never coerced to `0`.
- RBAC integration tests verifying `Operator` and `Viewer` cannot access admin endpoints or other organizations' data.

---

## 2. Frontend Tests

- Verify provenance badges (`MEASURED`, `CALCULATED`, `SIMULATED`) render accurately on all views.
- Verify offline/stale state transitions when WebSocket messages stop arriving.
- Verify `Demo Mode` banner appears whenever sample fallback data is active.

---

## 3. Hardware & End-to-End Tests

| Check | Acceptance Criteria |
|---|---|
| Hot/Cold Thermocouples | Respond plausibly to heat; disconnected probe reports `false` status |
| INA219 Meter | Voltage & current agree with independent digital multimeter |
| TEG Polarity & Load | Verified with multimeter before connecting INA219/load |
| Wi-Fi Resilience | ESP32 reconnects automatically after router/hotspot drop |
| Demo Rehearsal | Full jury script runs cleanly from cold boot + offline fallback ready |
