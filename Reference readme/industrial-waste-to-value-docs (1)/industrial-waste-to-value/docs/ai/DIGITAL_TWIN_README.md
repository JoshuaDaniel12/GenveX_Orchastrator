# Digital Twin & Virtual Industrial Lab

The Virtual Industrial Lab provides a **modular Digital Twin simulation engine** so teams can evaluate industrial conversion pathways without building physical hardware for every process.

---

## 1. Two Distinct Digital Twin Modes

1. **Live-Connected Representation (Physical Modules):** Mirrors real-time ESP32 telemetry, derived metrics, device health, and session history for the CO₂ and TEG prototypes.
2. **Virtual Process Twins (Simulation Models):** Runs configurable what-if scenarios using documented engineering models.

---

## 2. Pathway Plugin Interface

```python
class PathwayModel:
    pathway_id: str
    version: str
    maturity_level: int  # 0 to 4

    def validate_inputs(self, inputs: dict) -> dict:
        '''Return validation errors and warnings.'''

    def run(self, inputs: dict) -> dict:
        '''Return outputs, resource_requirements, assumptions, warnings.'''
```

---

## 3. Model Maturity Levels

| Level | Label | Meaning |
|---|---|---|
| `0` | Concept | Pathway description only; no numerical outputs |
| `1` | Rule-Based | Screening logic and feasibility checks |
| `2` | Engineering Calculation | Documented stoichiometry, mass/energy balance |
| `3` | Calibrated Model | Calibrated against experimental/reference data |
| `4` | Validated Model | Independently validated with documented error bounds |

Every simulation result must display its `maturity_level`, `model_version`, `assumptions`, and `SIMULATED` badge.

---

## 4. Virtual Reality (VR) Industry Lab

- **Immersive 3D/WebXR Twin:** Renders the industrial facility layout with interactive stations for Module A (CO₂), Module B (TEG), and virtual conversion units (e.g., CO₂-to-alcohol solution tank showing simulated `% v/v` and `g/L` concentration).
- **Provenance in VR:** Floating 3D telemetry panels must preserve the same `MEASURED` vs. `SIMULATED` color-coded badges as the 2D dashboard.
- **Hardware Compatibility:** Supports WebXR headsets and standard desktop/laptop browser navigation.

---

## 5. Multi-Currency Economic Outputs

- Simulation cost/value summaries default to a base currency (`INR` or `USD`) and convert on demand to `INR`, `USD`, `EUR`, `GBP`, or `JPY`.
- Each run/report stores `base_currency`, `report_currency`, `fx_rate`, and `fx_timestamp` so exported figures remain reproducible.
