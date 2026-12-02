# GENVEX architecture

GENVEX is Firebase-first: the React SPA reads Firestore directly, while anything that
needs trust, validation, or a server-side decision runs in Cloud Functions (v2, Node 20).

```
Device ──POST /telemetry (device token)──▶ ingestTelemetry ──▶ sensorReadings + devices
User ──Firebase Auth──▶ Firestore rules ──▶ devices / wasteStreams / pathways / alerts / reports
User ──Callable───────▶ runSimulation ───▶ simulationRuns + simulations mirror
User ──Callable───────▶ generateReport ──▶ reports + auditEvents
```

## Trust boundaries

- **Client reads** are scoped by Firestore rules using `role`, `organizationId`, and
  `assignedDevices` custom claims. Unknown collections are denied by default.
- **Client writes** are limited: `industry_admin` (and `super_admin`) can edit operating
  records in their own organization; `operator` can write only assigned telemetry sessions
  and acknowledge alerts; `viewer` is read-only and only sees records marked as approved demo
  data (`visibility: 'approved_demo'` or `approvedDemo: true`).
- **Server-only writes**: `auditEvents`, `telemetryQuarantine`, device token hashes,
  `simulationRuns` / `simulations` results, and `reports` (including currency snapshot fields)
  cannot be written by clients. Rules block these; Functions use the Admin SDK.
- **Device identity is separate from user identity.** Telemetry uses a per-device token sent in
  `x-device-token`; only its SHA-256 digest is stored. The token is never written to Firestore.

## Provenance labels

Every user-visible value should carry or inherit one of these labels:

| Label | Meaning | Example |
| --- | --- | --- |
| `MEASURED` | Direct sensor reading | `co2Ppm`, `hotSideC`, `voltageV` |
| `CALCULATED` | Deterministic arithmetic on measured values | `delta_temp_c`, `power_w` |
| `SIMULATED` | Rule-based screening, no physical claim | `screening` from `runSimulation` |
| `AI_ESTIMATE` | Candidate matching / heuristic | industry match scores |
| `USER_INPUT` | Supplied by an operator | waste stream quantity, simulation inputs |
| `REFERENCE_DATA` | Maintained reference/configuration | conversion pathways, device registry |

Provenance is not decorative: the frontend must not relabel an `AI_ESTIMATE` as measured, or a
`SIMULATED` screening as a validated yield.

## Safety rules

- Failed or missing sensors are recorded as `null` with a warning. They are **never coerced to
  `0`**. Derived TEG values are also `null` when an input sensor failed.
- `delta_temp_c` and `power_w` exist only on TEG readings and are marked `CALCULATED`.
- `quantitative_yield` is always `Not claimed` in screening results.
- The `co2-to-methanol` pathway is explicitly labelled **SIMULATION ONLY**: no physical
  methanol is produced and ambient CO₂ telemetry is never used as a feed rate.
- FX data is a demo placeholder only: `fxRate: null`, `fxTimestamp: null`,
  `fxSource: 'not_available_in_demo'`. No currency conversion is invented.

## Simulation maturity

Maturity follows the pathway document's 0–4 band and is reported as `TRL-n`:

- **0** – concept only; numerical outputs are withheld.
- **1** – rule-based screening over user-supplied inputs; no yield claim.
- **2** – bench-scale physical telemetry available; gross output kept separate from auxiliary
  consumption.
- **3–4** – reserved for documented validation; the backend does not promote a pathway to
  these bands automatically.

`runSimulation` is deterministic for a given `(organization, user, pathway, name, inputs)` and
writes the same document ID on repeat calls. `createdAt` is the only time-varying field.
