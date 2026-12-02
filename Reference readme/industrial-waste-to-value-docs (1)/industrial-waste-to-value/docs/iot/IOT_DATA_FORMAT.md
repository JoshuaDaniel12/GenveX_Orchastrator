# IoT Data Format & Telemetry Specification

All ESP32 nodes emit versioned UTF-8 JSON payloads (`schema_version: "1.0"`).

---

## 1. CO₂ Telemetry Payload (`co2-node-01`)

```json
{
  "schema_version": "1.0",
  "device_id": "co2-node-01",
  "module": "co2_monitoring",
  "timestamp": "2026-11-30T10:30:00Z",
  "sequence": 125,
  "measurements": {
    "co2_ppm": 620,
    "temperature_c": 29.4
  },
  "status": {
    "sensor_ok": true
  }
}
```

---

## 2. Waste-Heat Telemetry Payload (`teg-node-01`)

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

*(Sample numbers above are illustrative schema examples, not guaranteed hardware output.)*

---

## 3. Normalised Backend Record

```json
{
  "reading_id": "generated-uuid",
  "device_id": "teg-node-01",
  "module": "waste_heat_to_electricity",
  "measured_at": "2026-11-30T10:30:00Z",
  "received_at": "2026-11-30T10:30:01Z",
  "source": "iot_sensor",
  "quality": "valid",
  "values": {
    "hot_side_temp_c": 82.5,
    "cold_side_temp_c": 31.2,
    "delta_temp_c": 51.3,
    "voltage_v": 1.2,
    "current_a": 0.12,
    "power_w": 0.144
  }
}
```

**Validation Rules:**
- Reject missing `device_id`, `module`, or `sequence`.
- Reject `NaN` or out-of-range values into quarantine (`quality = "out_of_range"`).
- Never coerce `null` / disconnected sensors to `0`.
