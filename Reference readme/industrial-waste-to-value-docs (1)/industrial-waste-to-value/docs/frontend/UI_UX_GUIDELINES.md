# UI & UX Guidelines

---

## 1. Visual Direction (Industrial Control-Room Theme)

- **Base Surfaces:** Dark navy / charcoal (`#0F172A`, `#1E293B`) for control-room clarity, with high-contrast light text (`#F8FAFC`, `#94A3B8`) meeting WCAG ≥ 4.5:1 contrast.
- **Semantic Accent Colors:**
  - **Teal / Emerald (`#10B981`):** Healthy devices, valid readings, active recovery.
  - **Amber / Orange (`#F59E0B`):** Thermal/heat metrics, stale-data warnings.
  - **Cyan / Blue (`#06B6D4`):** Simulated / Digital Twin / AI outputs.
  - **Red (`#EF4444`):** Critical alerts, offline/faulted sensors, out-of-range limits.
- **Typography:** Clean sans-serif (`Inter`) for UI/labels; tabular monospace (`JetBrains Mono`) for live sensor readouts and timestamps so numbers don't jitter.

---

## 2. Mandatory Data Provenance Badges

Every KPI card, chart series, and table cell displaying a value must show its provenance badge:

| Badge | Color | Meaning |
|---|---|---|
| `MEASURED` | Emerald | Direct physical sensor reading |
| `CALCULATED` | Blue | Derived via stated formula (e.g., $\Delta T$, $P = V \times I$) |
| `SIMULATED` | Cyan | Output from a Digital Twin / engineering model |
| `AI_ESTIMATE` | Violet | Qualitative or predictive AI output |
| `USER_INPUT` | Slate | Manually entered parameter |
| `REFERENCE_DATA` | Gray | Loaded from documented sample/reference dataset |

---

## 3. Layout & Responsiveness

- **KPI Cards:** Large numeric readout + explicit unit (°C, ppm, V, A, W) + provenance badge + relative `last_updated` timestamp.
- **Charts:** Every chart must include axis units, timestamps, and a selectable time window (e.g., `5m`, `30m`, `Session`).
- **Jury Mode:** Full-screen layout with enlarged KPI typography, side-by-side Physical vs. Simulated indicators, and zero clutter.
