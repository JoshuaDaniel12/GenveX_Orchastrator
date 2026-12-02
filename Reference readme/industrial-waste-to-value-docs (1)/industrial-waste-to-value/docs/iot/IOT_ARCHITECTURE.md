# IoT & Hardware Architecture

The IoT subsystem connects two physical bench-scale prototypes to the Software Orchestrator over Wi-Fi.

---

## 1. Hardware-to-Cloud Data Flow

```text
[Prototype A: CO₂]                     [Prototype B: Waste Heat]
MH-Z19B + DS18B20                      2× TEG + 2× K-Type + 2× MAX6675 + INA219
        │                                              │
        ▼                                              ▼
  ESP32 DevKit                                   ESP32 DevKit
  (co2-node-01)                                  (teg-node-01)
        │                                              │
        └──────────────────┬───────────────────────────┘
                           │ Wi-Fi (HTTPS POST /api/v1/telemetry)
                           ▼
                Backend Ingestion Layer
          (Auth, Schema Check, Timestamp, Units)
                           │
            ┌──────────────┴──────────────┐
            ▼                             ▼
   PostgreSQL History           WebSocket / Live Store
   (Raw + Normalised)           (Real-Time Dashboard)
```

---

## 2. Firmware Design Principles

1. **Non-Blocking Loop:** Use `millis()` intervals (e.g., every 2–5 seconds) rather than long `delay()` calls.
2. **Sequence Numbers:** Increment a monotonic `sequence` counter per reading for duplicate detection.
3. **Fault Reporting:** Never convert a failed sensor read (`NaN` / disconnected thermocouple) into `0.0`. Set the sensor status boolean to `false` and report `null`.
4. **Wi-Fi Recovery:** Automatically reconnect on Wi-Fi drop without crashing the measurement loop.
5. **Independent Power:** Always power each ESP32 from a regulated 5V USB supply—**never** from raw TEG terminals.

---

## 3. Physical & Electrical Safety Rules

- The controlled heating plate **must** have independent physical temperature protection; the ESP32/dashboard is never a safety controller.
- Keep solderless breadboards, ESP32s, and plastic enclosures away from hot metal blocks.
- Stay strictly within TEG, MAX6675, and INA219 voltage/current/temperature datasheet ratings.
- No DIY chemical/hydrogen/alcohol content/concentration in solution reactor is part of the hardware build.
