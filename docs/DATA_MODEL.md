# Data model

All documents use ISO-8601 strings for `createdAt` / `measuredAt` so the SPA types in
`src/types/index.ts` can consume them directly. Server timestamps are stored in separate
`receivedAt`, `indexedAt`, or `updatedAt` fields.

## Collections

| Collection | Key fields | Written by |
| --- | --- | --- |
| `organizations/{id}` | `name`, `baseCurrency`, `createdAt` | Admin SDK only |
| `users/{uid}` | `name`, `email`, `role`, `organization`, `organizationId`, `avatar`, `assignedDevices` | Self (limited fields) / Admin SDK |
| `devices/{deviceId}` | `id`, `code`, `name`, `module`, `status`, `lastSeen`, `firmware`, `signal`, `organizationId`, `active`, `credential.tokenHash` | `industry_admin` / `super_admin`; `lastSeen` + `status` by `ingestTelemetry` |
| `sensorReadings/{deviceId_seq...}` | `deviceId`, `organizationId`, `module`, `schemaVersion`, `measuredAt`, `receivedAt`, `sequence`, `dedupeKey`, `status`, `deviceStatus`, `normalized`, `raw`, `warnings`, `provenance: 'MEASURED'` | `ingestTelemetry` only |
| `telemetryQuarantine/{id}` | `deviceId`, `organizationId`, `reason`, `raw`, `status`, `receivedAt` | `ingestTelemetry` only |
| `telemetrySessions/{id}` | `organizationId`, `deviceId`, `operatorUid`, `status`, `notes`, `startedAt`, `endedAt` | Assigned `operator`, `industry_admin` |
| `wasteStreams/{id}` | `id`, `name`, `category`, `source`, `quantity`, `unit`, `composition`, `hazard`, `status`, `createdAt`, `organizationId`, `visibility` | `industry_admin` / `super_admin` |
| `pathways/{id}` | `id`, `name`, `input`, `output`, `type`, `maturity`, `modelVersion`, `status`, `description`, `resources`, `assumptions`, `organizationId` or `visibility`, `visibility` | `super_admin` only |
| `simulationRuns/{id}` | `organizationId`, `createdBy`, `createdAt`, `name`, `pathwayId`, `pathwayName`, `inputs`, `outputs`, `assumptions`, `warnings`, `modelVersion`, `maturity`, `status` | `runSimulation` only |
| `simulations/{id}` | Same fields as `simulationRuns` (frontend-compatible mirror) | `runSimulation` only |
| `matches/{id}` | `id`, `wasteStream`, `producer`, `receiver`, `score`, `status`, `reason`, `distanceKm`, `material`, `verification`, `organizationId`, `visibility` | `industry_admin` / `super_admin` |
| `alerts/{id}` | `id`, `severity`, `title`, `detail`, `source`, `createdAt`, `acknowledged`, `organizationId`, `acknowledgedBy`, `acknowledgedAt` | `industry_admin` / `super_admin`; ack by `operator` |
| `reports/{id}` | `id`, `title`, `type`, `range`, `createdAt`, `status`, `size`, `organizationId`, `createdBy`, `baseCurrency`, `reportCurrency`, `fxRate`, `fxTimestamp`, `fxSource`, `payload` | `generateReport` only |
| `auditEvents/{id}` | `action`, `actorUid`, `role`, `organizationId`, `targetId`, `detail`, `createdAt` | Functions only; client writes blocked |

`visibility: 'approved_demo'` (or `approvedDemo: true`) marks records that `viewer` users may
read. Organization-owned records must carry `organizationId` matching the user claim.

Client queries should filter by `organizationId`; unfiltered collection reads are denied by the
organization-scoped rules, and the SPA then falls back to its labelled demo dataset. Report
creation likewise goes through `generateReport` rather than a direct `reports` write.

## Telemetry payload and normalized reading

Envelope accepted by `POST /telemetry`:

```json
{
  "version": 1,
  "module": "co2_monitoring",
  "deviceId": "dev-co2",
  "measuredAt": "2026-11-30T12:00:00.000Z",
  "sequence": 41,
  "readings": { "co2Ppm": 712, "temperatureC": 28.4 }
}
```

`module: "waste_heat_to_electricity"` accepts `hotSideC`, `coldSideC`, `voltageV`, `currentA`,
and optional `powerW`. Snake-case aliases (`co2_ppm`, `temperature_c`, `hot_side_c`,
`cold_side_c`, `voltage_v`, `current_a`) are also accepted. Ranges are enforced; out-of-range
or structurally invalid payloads are written to `telemetryQuarantine` and answered with HTTP
`422`.

Stored `normalized` shape:

```json
{
  "schemaVersion": 1,
  "module": "waste_heat_to_electricity",
  "values": {
    "hotSideC": 74.2,
    "coldSideC": 30.1,
    "voltageV": 1.28,
    "currentA": 0.142,
    "delta_temp_c": 44.1,
    "power_w": 0.18176
  },
  "units": { "hotSideC": "degC", "coldSideC": "degC", "voltageV": "V", "currentA": "A", "delta_temp_c": "degC", "power_w": "W" },
  "provenance": {
    "hotSideC": "MEASURED",
    "coldSideC": "MEASURED",
    "voltageV": "MEASURED",
    "currentA": "MEASURED",
    "delta_temp_c": "CALCULATED",
    "power_w": "CALCULATED"
  }
}
```

`delta_temp_c` and `power_w` appear **only** on TEG readings. A failed sensor yields `null` in
`values` plus a warning string; it is never replaced with `0`. The original body is preserved in
`raw`, and dedupe uses `sequence` (or a measuredAt+content hash when no sequence is supplied).

## Simulation and report outputs

`runSimulation` returns a frontend-compatible `SimulationRun` plus `organizationId`,
`createdBy`, `assumptions`, and a safety-warning array. `outputs` always contains:

```json
{
  "screening": "Simulation only - prerequisites present; no conversion claimed",
  "quantitative_yield": "Not claimed",
  "evidence": "Rule-based screening of user-supplied inputs...",
  "maturity_band": "TRL-1"
}
```

`generateReport` stores a `payload.sections` array; each section carries a provenance label and
a sampled item list. Currency fields are fixed to the demo snapshot:
`fxRate: null`, `fxTimestamp: null`, `fxSource: 'not_available_in_demo'`.
