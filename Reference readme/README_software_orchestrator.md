# AI-Powered Industrial Waste-to-Value Platform
## Software Orchestrator, Live IoT Demonstrations & Virtual Industrial Lab

> **Project planning and software architecture document**
>
> This README defines the proposed software orchestrator for the industrial waste-to-value platform. It brings together two physical IoT demonstrations and a broader virtual industrial laboratory powered by Digital Twin concepts.

---

## 1. Project vision

The project is an AI-powered platform that helps industries understand their waste streams and explore ways to convert waste into useful resources.

The software orchestrator is the **central coordination layer** of the platform. It connects:

1. Physical IoT hardware demonstrations.
2. Real-time data ingestion and monitoring.
3. AI-based analysis and recommendations.
4. Digital Twin simulations.
5. A virtual industrial laboratory.
6. Industrial waste-to-resource matching.
7. Dashboards, alerts, reports and experiment history.

The platform has two distinct operating modes:

| Mode | What it does | Data source |
|---|---|---|
| **Live IoT Lab** | Displays and analyses readings from the two physical working prototypes | Actual sensors and hardware |
| **Virtual Industrial Lab** | Lets users configure, simulate and compare additional waste-conversion pathways | User inputs, reference datasets, engineering models and clearly labelled AI estimates |

These modes should appear together in one application, but must never confuse measured hardware data with simulated or predicted values.

### Core concept

**Two real-world demonstrations + an expandable virtual industrial laboratory + one software orchestrator.**

---

## 2. Confirmed project scope

### 2.1 Physical IoT module A — CO₂ monitoring and conversion feasibility

The physical module will:

- Measure CO₂ concentration using the selected CO₂ sensor.
- Collect relevant environmental readings, such as temperature if included in the hardware setup.
- Send timestamped readings to the orchestrator through the IoT data pipeline.
- Display live sensor values and historical trends.
- Check data quality and identify unusual readings.
- Pass relevant inputs to an AI/analysis service.
- Estimate whether a selected CO₂ conversion route is worth exploring.
- Show a **simulated CO₂-to-methanol feasibility workflow**, including assumptions, resource requirements, indicative process stages and estimated outputs where the model supports them.

**Important boundary:** The prototype monitors CO₂ and simulates conversion feasibility. It does not physically synthesise methanol. The interface must label sensor measurements, AI estimates and simulation outputs separately. Methanol synthesis requires specialist process engineering and safety controls and is outside the physical student prototype.

### 2.2 Physical IoT module B — waste heat to electricity

The physical module will:

- Use a thermoelectric generator (TEG) to demonstrate electricity generation from a temperature difference.
- Measure hot-side and cold-side temperatures.
- Measure electrical voltage and current within the selected measurement hardware's ratings.
- Calculate electrical power from measured voltage and current.
- Send readings to the orchestrator.
- Display live values, trends and experiment status.
- Compare output under different temperature-difference and load conditions.
- Save experiment sessions for later comparison.

Suggested live values:

- Hot-side temperature (°C)
- Cold-side temperature (°C)
- Temperature difference (°C)
- TEG voltage (V)
- TEG current (A or mA)
- Electrical power (W or mW)
- Sensor/device connection status
- Timestamp and experiment/session ID

Power calculation:

\[
P = V \times I
\]

For example, 1.2 V × 0.12 A = 0.144 W. This is only an arithmetic example, not a guaranteed output from the prototype.

**Important boundary:** If a heater is used as the controlled demonstration heat source, the dashboard must describe it as a bench-scale heat-source simulation. Do not claim net energy savings unless the energy consumed by the heater, fan and other equipment is also measured and included in the calculation.

### 2.3 Virtual Industrial Lab — Digital Twin environment

The Virtual Industrial Lab is a software sub-system inside the orchestrator. It is intended for exploring **additional conversion pathways without constructing a physical prototype for every pathway**.

Users should be able to:

1. Select a waste category or industrial waste stream.
2. Enter or choose waste characteristics.
3. Select a potential conversion pathway.
4. Configure process parameters.
5. Run a simulation.
6. View the process flow and expected outputs.
7. Review resource, energy, operating and environmental estimates.
8. Compare alternative pathways.
9. Save experiments and export reports.

Possible future pathways can include:

- CO₂ to methanol (simulation only in the current scope).
- CO₂ to calcium carbonate.
- Nutrient-rich wastewater to struvite.
- Fly ash to geopolymer products.
- Flue-gas SO₂/NOx treatment and resource recovery.
- Other industrial by-product and waste-heat recovery pathways.

These are **virtual-lab candidates**, not confirmed physical prototypes. Each pathway must be added only when a suitable model, input requirements, assumptions and validation status have been documented.

---

## 3. What is the software orchestrator?

The orchestrator is not simply a website or dashboard. It coordinates the complete lifecycle of data and work across the platform.

It should:

- Receive data from IoT devices.
- Validate, timestamp and store readings.
- Route data to the correct module.
- Trigger analysis when new data arrives or a user requests it.
- Invoke AI services and simulation models.
- Manage virtual laboratory experiments.
- Store experiment inputs, outputs and model versions.
- Match waste streams with possible resource users.
- Generate alerts and reports.
- Show the origin and confidence/status of every displayed value.

### Example: live CO₂ workflow

1. CO₂ sensor measures the surrounding gas concentration.
2. ESP32 reads the sensor.
3. ESP32 sends a structured message over Wi-Fi.
4. The ingestion service authenticates and validates the message.
5. The orchestrator stores the reading with a timestamp and device ID.
6. The live dashboard updates.
7. The analysis service checks the reading and data quality.
8. If enabled, the AI service evaluates the available information against a configured conversion scenario.
9. The simulation engine calculates scenario outputs using documented assumptions.
10. The UI displays measured CO₂ separately from AI analysis and simulated results.

### Example: waste-heat workflow

1. Thermocouples measure hot-side and cold-side temperatures.
2. The electrical measurement circuit measures voltage and current.
3. ESP32 packages the readings.
4. The orchestrator validates and stores them.
5. The dashboard updates live temperature and electrical readings.
6. The calculation service derives temperature difference and power.
7. The analytics service compares the current session with earlier sessions.
8. The user can save the run and compare it with another experiment.

### Example: virtual-lab workflow

1. User opens the Virtual Industrial Lab.
2. User selects a waste stream and a conversion pathway.
3. The UI displays required inputs and units.
4. User enters values or chooses a sample scenario.
5. The orchestrator validates the inputs.
6. The simulation service runs the relevant model.
7. Results are stored with model version and assumptions.
8. The UI displays the process flow, outputs, resource needs, estimates and limitations.
9. User saves or compares the experiment.

---

## 4. Proposed application structure

Use one application with clearly separated workspaces.

### Main navigation

1. **Overview Dashboard**
2. **Live IoT Lab**
   - CO₂ Monitoring
   - Waste Heat to Electricity
3. **Virtual Industrial Lab**
   - Waste Stream Explorer
   - Conversion Pathway Library
   - Experiment Builder
   - Simulation Results
   - Experiment Comparison
4. **AI Insights**
5. **Industrial Resource Matching**
6. **Data & Analytics**
7. **Reports**
8. **Device & System Management**
9. **Settings / About**

### 4.1 Overview Dashboard

Purpose: give a quick view of the whole platform.

Recommended cards:

- CO₂ sensor: live reading and device status.
- TEG module: hot-side temperature, cold-side temperature and temperature difference.
- Electrical output: live voltage, current and calculated power.
- IoT devices online/offline.
- Latest virtual-lab experiments.
- Latest AI insights.
- Conversion pathways available in the virtual lab.
- Recent alerts.
- Recent experiment activity.

Do not show simulated outputs as if they were live physical measurements.

### 4.2 Live IoT Lab

This workspace is dedicated to the two physical demonstrations.

**CO₂ page**
- Live CO₂ concentration.
- Sensor status and last update.
- Temperature, if measured.
- Time-series chart.
- Data-quality status.
- Analysis/feasibility panel.
- Link to the corresponding virtual CO₂ conversion scenario.
- Clear labels: `MEASURED`, `AI ANALYSIS`, `SIMULATED`.

**Waste-heat page**
- Hot-side and cold-side temperature.
- Temperature difference.
- Voltage and current.
- Calculated power.
- Time-series charts.
- Device status.
- Experiment start/stop and save controls.
- Comparison with saved runs.
- Clear indication of whether a value is directly measured or calculated.

### 4.3 Virtual Industrial Lab

This is the main Digital Twin concept within the software.

It should feel like a virtual process-development environment, not merely a list of conversion ideas.

Suggested sections:

**A. Virtual Lab Home**
- Introductory view of the virtual industrial facility.
- Categories of waste streams.
- Available conversion pathways.
- Recently run simulations.
- Model status and validation level.

**B. Waste Stream Explorer**
- Choose waste category: gas, liquid, solid, thermal/energy or mixed stream.
- Enter stream name and source industry.
- Enter composition and operating conditions.
- Upload a supported data file if file import is implemented.
- Select a sample dataset for demonstration.
- Save a reusable waste-stream profile.

**C. Conversion Pathway Library**
Each pathway should have a dedicated information page containing:
- Pathway name.
- Input waste stream.
- Required input characteristics.
- Output product(s).
- Process overview.
- Required resources and utilities.
- Important process parameters.
- Model type and version.
- Assumptions and exclusions.
- Safety and operational considerations.
- Validation status.
- References or technical basis.

**D. Experiment Builder**
- Select a waste-stream profile.
- Select a conversion pathway.
- Enter process parameters.
- Choose a baseline or alternative scenario.
- Validate inputs before running.
- Show a review screen before simulation.

**E. Simulation Results**
- Input summary.
- Process-flow diagram.
- Estimated output quantities.
- Resource and utility requirements.
- Energy estimate.
- Indicative operating cost, only if supported by data.
- Environmental indicators, only if the calculation method is documented.
- Sensitivity to selected parameters.
- Model assumptions, warnings and uncertainty.
- Save, export and compare actions.

**F. Experiment Comparison**
- Compare two or more saved scenarios.
- Show differences in inputs and outputs.
- Highlight trade-offs.
- Do not automatically declare a pathway “best” unless the ranking criteria and weights are visible.

---

## 5. Digital Twin: what it means in this project

A Digital Twin is a digital representation of a real or proposed system that can be used to understand, monitor or simulate its behaviour.

For this project, use two related but distinct concepts:

### 5.1 Live-connected digital representation

For the two physical IoT modules, create a live digital representation using real sensor data.

- CO₂ module: live sensor values, trends, device health and linked feasibility scenario.
- Waste-heat module: live thermal and electrical readings, derived values and experiment history.

This is a live data-connected representation of the prototype. Do not claim it is a fully validated physics-based Digital Twin unless the underlying model has been developed and validated.

### 5.2 Virtual process twins

For additional industrial conversion ideas, create virtual process models that can be explored without physical equipment.

Examples:
- Simulate how changing a feed composition affects a proposed conversion.
- Explore the effect of temperature, pH, flow rate or reagent dosage where relevant to the pathway.
- Estimate output quantities using a documented mass-balance or other suitable model.
- Compare scenarios under different assumptions.

The model must disclose whether it is:
- A deterministic engineering calculation.
- A simplified empirical model.
- A machine-learning prediction.
- An AI-generated qualitative explanation.
- A demonstration-only placeholder.

These are not interchangeable. A language model explanation is not a validated process simulation.

---

## 6. System architecture

### 6.1 High-level architecture

```text
                 PHYSICAL IoT PROTOTYPES
             ┌─────────────────────────────┐
             │ CO₂ Sensor + ESP32          │
             │ TEG + Thermocouples + ESP32 │
             │ Voltage / Current Metering  │
             └──────────────┬──────────────┘
                            │ Wi-Fi / MQTT or HTTPS
                            ▼
                 DEVICE INGESTION LAYER
             ┌─────────────────────────────┐
             │ Device authentication       │
             │ Payload validation          │
             │ Timestamping                │
             │ Unit and range checks       │
             └──────────────┬──────────────┘
                            ▼
                  SOFTWARE ORCHESTRATOR
             ┌─────────────────────────────┐
             │ API / Workflow Coordinator │
             │ Device & Module Registry   │
             │ Event / Job Management     │
             │ Rules & Data Validation    │
             │ User / Role Management     │
             └───────┬───────────┬─────────┘
                     │           │
          ┌──────────┘           └─────────────────┐
          ▼                                        ▼
   LIVE IoT SERVICES                       VIRTUAL LAB SERVICES
┌─────────────────────┐                 ┌────────────────────────┐
│ CO₂ Analytics       │                 │ Waste Stream Profiles  │
│ TEG Calculations    │                 │ Pathway Library        │
│ Device Health       │                 │ Experiment Builder     │
│ Alerts              │                 │ Simulation Engine      │
└──────────┬──────────┘                 │ Scenario Comparison    │
           │                            └───────────┬────────────┘
           └──────────────────┬─────────────────────┘
                              ▼
                      AI / INSIGHT SERVICES
                 ┌──────────────────────────┐
                 │ Classification support   │
                 │ Feasibility assessment   │
                 │ Recommendations          │
                 │ Resource matching        │
                 │ Report assistance        │
                 └────────────┬─────────────┘
                              ▼
                    DATA / STORAGE LAYER
                 ┌──────────────────────────┐
                 │ Sensor time-series data  │
                 │ Device metadata          │
                 │ Waste-stream profiles    │
                 │ Simulation runs          │
                 │ Model versions           │
                 │ Alerts and reports       │
                 └────────────┬─────────────┘
                              ▼
                       USER APPLICATION
                 ┌──────────────────────────┐
                 │ Overview Dashboard       │
                 │ Live IoT Lab             │
                 │ Virtual Industrial Lab   │
                 │ AI Insights              │
                 │ Resource Matching        │
                 │ Reports                  │
                 └──────────────────────────┘
```

### 6.2 Architecture principle

Keep the system modular. The ESP32 should not directly call an AI model or contain simulation logic. It should focus on reliable sensor acquisition and sending data. The backend/orchestrator should manage validation, storage, workflows, analytics and simulation.

---

## 7. Recommended technology stack

Choose technologies the team can build and debug within the hackathon timeframe. Avoid adding infrastructure merely because it sounds advanced.

### Practical recommended stack

| Layer | Suggested technology | Purpose |
|---|---|---|
| Frontend | React + Vite + TypeScript | Main web application |
| UI styling | Tailwind CSS | Consistent responsive UI |
| Charts | Recharts or Chart.js | Live and historical charts |
| Process diagrams | React Flow | Conversion and workflow diagrams |
| Backend API | Python FastAPI | API and orchestration services |
| IoT transport | MQTT (Mosquitto/managed broker) or HTTPS | Device-to-server data transfer |
| Real-time updates | WebSockets or Server-Sent Events | Push live readings to UI |
| Database | PostgreSQL | Users, devices, profiles, experiments and results |
| Time-series storage | PostgreSQL initially; TimescaleDB if needed | Sensor readings and time-based queries |
| Cache / job queue | Redis + background worker, optional | Queued simulation and analysis jobs |
| AI integration | Python service with model/provider abstraction | Classification and insight generation |
| Simulation | Python calculation modules | Deterministic process calculations |
| Authentication | Managed auth or secure backend auth | User identity and access |
| Deployment | Docker; cloud/VPS or local laptop for demo | Repeatable deployment |
| Version control | Git + GitHub | Team collaboration |

**Hackathon simplification:** React + FastAPI + PostgreSQL (or Firebase if already implemented) + MQTT/HTTP + Python simulation modules is enough. Do not attempt to deploy every optional component at once.

### Choosing MQTT or HTTPS

- **MQTT:** suitable for continuous IoT telemetry, topic-based routing and multiple devices.
- **HTTPS REST:** easier to implement for a small prototype and suitable for periodic sensor posts.
- **Recommended:** use MQTT if the team can configure and test a broker reliably. Otherwise use HTTPS first and keep the payload format transport-independent.

Do not run MQTT and HTTPS in parallel without a clear reason. The backend should expose one consistent ingestion interface to the rest of the application.

---

## 8. Orchestrator modules and responsibilities

### 8.1 Device Registry

Stores:
- Device ID.
- Device name.
- Module association.
- Hardware type.
- Sensor list.
- Location or demo station.
- Firmware version.
- Authentication credential reference.
- Last-seen timestamp.
- Online/offline/unknown status.

Example device IDs:
- `co2-node-01`
- `teg-node-01`

Never store raw device secrets in frontend code or public repositories.

### 8.2 IoT Ingestion Service

Responsibilities:
- Receive telemetry.
- Authenticate the device.
- Validate the payload schema.
- Check required fields and data types.
- Check units and plausible ranges.
- Add server receipt time.
- Preserve device measurement time.
- Store valid readings.
- Quarantine or reject malformed readings.
- Publish a data-updated event for dashboards and analytics.

### 8.3 Data Normalisation Service

Different sensors may use different units or field names. Normalise data into consistent units and field names.

Examples:
- Temperature in °C.
- Voltage in V.
- Current in A.
- Power in W.
- CO₂ concentration in ppm, if that is what the selected sensor reports.

Keep the original raw payload for traceability. Store normalised values separately or alongside it.

### 8.4 Live Analytics Service

For CO₂:
- Latest value.
- Minimum, maximum and average over a selected time window.
- Rate of change.
- Missing-data and stale-data detection.
- Basic out-of-range flags based on configured limits.

For waste heat:
- Temperature difference.
- Electrical power.
- Minimum, maximum and average output.
- Session-level summaries.
- Comparison between test runs.

### 8.5 Workflow Engine

The workflow engine decides what happens after an event or user action.

Example triggers:
- New CO₂ reading received.
- New TEG reading received.
- Device disconnected.
- User starts a simulation.
- User saves an experiment.
- User requests a resource match.
- A configured threshold is crossed.

For the first version, implement explicit Python functions and a small job table rather than introducing a complex workflow platform.

### 8.6 AI Service

Use AI where it adds value:
- Explain trends in plain language.
- Help classify a described waste stream.
- Suggest potentially relevant conversion pathways.
- Summarise simulation results.
- Explain trade-offs and missing information.
- Assist in matching waste producers with potential consumers.

AI should not invent process yields, safety limits, prices or environmental benefits. Numerical outputs must come from documented calculations, trusted datasets or clearly labelled estimates.

### 8.7 Simulation Service

Runs deterministic or otherwise documented models for virtual-lab pathways.

Each model should expose:
- Input schema.
- Units.
- Validation rules.
- Model version.
- Equations or calculation method.
- Assumptions.
- Output schema.
- Known limitations.
- Validation status.

### 8.8 Resource Matching Service

Potential future matching logic:
- Waste type and composition.
- Quantity and availability.
- Physical form and contamination.
- Location and transport distance.
- Required preprocessing.
- Potential receiving-industry input requirements.
- Regulatory and safety constraints.
- Indicative value or demand, if reliable data exists.

Return a match explanation, not just a score. Clearly mark matches as suggestions requiring technical and commercial verification.

### 8.9 Alerts and Notifications

Examples:
- Device offline.
- No recent sensor readings.
- Invalid sensor value.
- Temperature outside configured demo limits.
- Voltage/current measurement unavailable.
- Simulation failed.
- Missing required input.
- Data quality warning.

Alerts must distinguish safety-critical conditions from ordinary software/data warnings. Physical heater protection must be implemented in hardware and must not rely solely on a web dashboard.

### 8.10 Experiment and Report Manager

Store:
- Experiment name and owner.
- Module or pathway.
- Start and end time.
- Input parameters.
- Sensor readings or selected dataset.
- Model and software versions.
- Outputs.
- Assumptions.
- Warnings.
- Notes and attachments.
- Exported report reference.

---

## 9. Data design and payload examples

Use consistent JSON payloads and version the schema.

### 9.1 CO₂ telemetry example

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

The example values are illustrative only. The actual fields must match the sensors installed.

### 9.2 Waste-heat telemetry example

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

Again, these readings are sample data, not promised prototype performance.

### 9.3 Normalised reading example

```json
{
  "reading_id": "generated-unique-id",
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

### 9.4 Simulation run example

```json
{
  "experiment_id": "sim-0001",
  "pathway_id": "co2-to-methanol",
  "model_version": "0.1.0",
  "mode": "simulation",
  "inputs": {
    "co2_feed_rate": 1.0,
    "co2_feed_rate_unit": "kg_per_hour"
  },
  "outputs": {},
  "assumptions": [
    "Demonstration model only",
    "Outputs depend on model assumptions"
  ],
  "validation_status": "prototype_unvalidated"
}
```

Do not populate numerical outputs until the underlying model and its units are defined. The example is a schema illustration, not a process model.

### 9.5 Data provenance labels

Every data item displayed in the UI should have a provenance label:

| Label | Meaning |
|---|---|
| `MEASURED` | Directly read from a physical sensor or instrument |
| `CALCULATED` | Derived from measured or entered values using a stated formula |
| `SIMULATED` | Generated by a process model |
| `AI_ESTIMATE` | Predicted or estimated by an AI/ML model |
| `USER_INPUT` | Entered by the user |
| `REFERENCE_DATA` | Loaded from a documented external or sample dataset |

This is one of the most important design requirements in the project.

---

## 10. Suggested database structure

A relational database is suitable for the first version.

### Core tables

**users**
- `id`
- `name`
- `email`
- `role`
- `created_at`

**devices**
- `id`
- `device_code`
- `name`
- `module`
- `firmware_version`
- `status`
- `last_seen_at`
- `created_at`

**sensor_readings**
- `id`
- `device_id`
- `measured_at`
- `received_at`
- `sequence`
- `raw_payload`
- `normalised_values`
- `quality_status`

**alerts**
- `id`
- `device_id`
- `severity`
- `category`
- `message`
- `created_at`
- `acknowledged_at`

**waste_stream_profiles**
- `id`
- `name`
- `waste_category`
- `source_industry`
- `composition`
- `quantity`
- `quantity_unit`
- `properties`
- `created_by`
- `created_at`

**conversion_pathways**
- `id`
- `name`
- `input_category`
- `output_products`
- `description`
- `model_type`
- `model_version`
- `validation_status`
- `input_schema`
- `created_at`

**simulation_runs**
- `id`
- `pathway_id`
- `waste_stream_profile_id`
- `created_by`
- `status`
- `model_version`
- `inputs`
- `outputs`
- `assumptions`
- `warnings`
- `started_at`
- `completed_at`

**iot_experiment_sessions**
- `id`
- `device_id`
- `module`
- `name`
- `started_at`
- `ended_at`
- `summary`
- `notes`

**resource_matches**
- `id`
- `waste_stream_profile_id`
- `potential_receiver`
- `match_score`
- `match_explanation`
- `verification_status`
- `created_at`

**audit_events**
- `id`
- `actor_id`
- `action`
- `entity_type`
- `entity_id`
- `created_at`
- `details`

Use JSON/JSONB for flexible sensor payloads and pathway-specific parameters, while keeping important searchable fields in normal columns.

---

## 11. API design

Example REST endpoints for the first implementation:

### Device and telemetry

```text
POST   /api/v1/telemetry
GET    /api/v1/devices
GET    /api/v1/devices/{device_id}
GET    /api/v1/devices/{device_id}/readings
GET    /api/v1/modules/co2/latest
GET    /api/v1/modules/teg/latest
GET    /api/v1/modules/{module}/history
```

### Experiments

```text
POST   /api/v1/iot-sessions
POST   /api/v1/iot-sessions/{session_id}/stop
GET    /api/v1/iot-sessions
GET    /api/v1/iot-sessions/{session_id}
```

### Virtual Industrial Lab

```text
GET    /api/v1/waste-categories
GET    /api/v1/pathways
GET    /api/v1/pathways/{pathway_id}
POST   /api/v1/waste-streams
GET    /api/v1/waste-streams
POST   /api/v1/simulations
GET    /api/v1/simulations/{simulation_id}
GET    /api/v1/simulations/{simulation_id}/results
POST   /api/v1/simulations/compare
```

### AI and resource matching

```text
POST   /api/v1/ai/analyse-waste-stream
POST   /api/v1/ai/explain-results
POST   /api/v1/resource-matches
GET    /api/v1/resource-matches/{match_id}
```

### Reports and alerts

```text
GET    /api/v1/alerts
POST   /api/v1/alerts/{alert_id}/acknowledge
POST   /api/v1/reports
GET    /api/v1/reports/{report_id}
```

For live updates, use WebSocket channels such as:

```text
/ws/modules/co2
/ws/modules/teg
/ws/alerts
/ws/simulations/{simulation_id}
```

These are proposed endpoint names. Implement only the endpoints needed by the first release.

---

## 12. Simulation engine design

Do not build one giant simulation function. Create a pathway plug-in pattern.

Each pathway should implement a common interface:

```python
class PathwayModel:
    pathway_id: str
    version: str

    def validate_inputs(self, inputs: dict) -> dict:
        """Return validation errors and warnings."""

    def run(self, inputs: dict) -> dict:
        """Return outputs, assumptions, warnings and metadata."""
```

Suggested model result format:

```json
{
  "status": "completed",
  "pathway_id": "example-pathway",
  "model_version": "0.1.0",
  "outputs": {},
  "resource_requirements": {},
  "energy_estimate": {},
  "environmental_indicators": {},
  "assumptions": [],
  "warnings": [],
  "uncertainty": null,
  "validation_status": "prototype_unvalidated"
}
```

### Simulation model levels

Use a clear maturity system:

- **Level 0 — Concept:** pathway description only; no numerical model.
- **Level 1 — Rule-based:** simple screening logic and feasibility checks.
- **Level 2 — Engineering calculation:** documented equations, mass/energy balances or empirical calculations.
- **Level 3 — Calibrated model:** model calibrated against appropriate experimental or trusted reference data.
- **Level 4 — Validated model:** validation against independent data with documented error metrics and domain limits.

Show the level in the UI. Do not call a Level 0 or Level 1 pathway a validated Digital Twin.

### Example: CO₂-to-methanol feasibility simulation

For the current CO₂ module:
- Use live CO₂ sensor information only as a monitoring input or contextual signal.
- Do not infer industrial CO₂ feed rate from an ambient CO₂ ppm reading.
- Ask for process-specific inputs such as feed composition, flow rate, pressure, temperature and hydrogen availability if a model genuinely requires them.
- Do not assume these process conditions are measured by the prototype.
- Clearly label unprovided inputs as user-entered assumptions or unavailable.
- Use a documented engineering model before reporting numerical yield, energy use or cost.
- Do not present an AI-generated number as a process calculation.

### Example: additional virtual pathways

For a future wastewater-to-struvite model, inputs might include phosphate concentration, ammonium concentration, magnesium availability, pH, flow or batch volume and temperature. A model must document its chemistry assumptions and limits before returning numerical recovery estimates.

For a fly-ash-to-geopolymer model, inputs might include ash composition, activator properties, liquid-to-solid ratio, curing conditions and a documented strength or quality model. Do not claim predicted strength without calibration data.

These are examples for future model design, not current physical demonstrations.

---

## 13. AI design and guardrails

AI should support the orchestrator, not replace engineering calculations.

### Appropriate AI tasks

- Convert a user's plain-language waste description into a structured draft profile.
- Ask for missing composition or operating information.
- Suggest candidate pathways from the pathway library.
- Explain why a pathway may or may not fit.
- Summarise trends from measured sensor data.
- Explain simulation outputs and assumptions.
- Generate a readable experiment report.
- Explain resource-matching recommendations.

### Tasks requiring deterministic models or verified data

- Mass balance.
- Energy balance.
- Chemical stoichiometry.
- Product yield.
- Process operating limits.
- Equipment sizing.
- Cost calculations.
- Emissions and environmental impact.
- Safety limits.

AI can explain the results of these calculations, but should not fabricate them.

### AI response structure

Every AI recommendation should include:
- Recommendation.
- Evidence or input data used.
- Missing information.
- Assumptions.
- Confidence or uncertainty description, if the model can justify one.
- Reasons to verify with a domain expert.

Do not display a made-up numerical confidence percentage.

---

## 14. Industrial waste-to-resource matching

This module connects a waste producer with a potential industrial user.

### Example workflow

1. Register a waste-generating industry.
2. Record its waste type, composition, quantity, location and availability.
3. Register potential receiving industries and their input requirements.
4. Compare waste characteristics with receiving requirements.
5. Identify preprocessing or transport constraints.
6. Rank candidate matches using transparent criteria.
7. Explain the match and list information still requiring verification.

### Suggested match dimensions

- Material compatibility.
- Composition range.
- Contamination limits.
- Quantity and consistency of supply.
- Receiving industry's demand.
- Distance and transport practicality.
- Preprocessing needs.
- Applicable compliance requirements.

The hackathon version can use sample industry profiles. Mark them as demonstration data and do not imply that a real commercial exchange has been arranged.

---

## 15. Frontend user experience

### Design direction

Use a clean industrial control-room style:
- Dark navy or charcoal base with restrained accent colours.
- Clear typography and strong contrast.
- Compact KPI cards.
- Real-time charts.
- Process flow diagrams.
- Status indicators.
- Consistent units.
- Responsive layout for laptop and tablet.

Avoid filling every screen with charts. Each chart should answer a question.

### Important UI patterns

**Live values**
- Large value.
- Unit.
- `MEASURED` or `CALCULATED` label.
- Last updated time.
- Device status.

**Simulation outputs**
- `SIMULATED` or `AI_ESTIMATE` label.
- Model version.
- Input assumptions.
- Warnings and validation level.

**Connection status**
- Online.
- Offline.
- Stale data.
- Invalid data.
- Connecting.

Do not show a green “online” status merely because the dashboard is open. Derive device status from recent authenticated device messages and a defined timeout.

### Recommended live dashboard behaviour

- Update values as new telemetry arrives.
- Preserve a short rolling chart window.
- Let users choose a longer historical time range.
- Show when data stops arriving.
- Avoid animating old values as if they were new.
- Show timestamps and units on charts.
- Provide a demo-data mode that is visibly labelled.

---

## 16. Security, reliability and data integrity

Minimum requirements:

- Keep API keys and secrets on the backend.
- Use per-device credentials or tokens.
- Validate every incoming payload.
- Use HTTPS outside a trusted local network.
- Restrict administrative actions by role.
- Rate-limit public endpoints.
- Log important actions.
- Back up experiment and configuration data.
- Avoid collecting unnecessary personal information.
- Do not expose database credentials in frontend code or GitHub.
- Use environment variables and an `.env.example` file.
- Keep sample data separate from real telemetry.

### Reliability

- Store a server-side receipt timestamp.
- Detect stale telemetry.
- Handle duplicate messages using device ID and sequence number or message ID.
- Handle out-of-order readings.
- Buffer or retry telemetry if network connectivity is interrupted, where feasible.
- Do not silently convert missing readings to zero.
- Record sensor errors and calibration status.
- Show when the system is operating in demo/simulated-data mode.

### Physical safety

The web application is not a safety controller.

- The heater must have independent physical temperature protection.
- The ESP32/dashboard must not be the only over-temperature protection.
- Keep electronics and breadboards away from hot surfaces.
- Use suitable wiring, insulation, mounting and fusing.
- Stay within TEG, sensor and measurement-board ratings.
- Do not connect raw TEG output directly to ESP32 power.
- Keep CO₂ monitoring and methanol feasibility simulation separate from any actual chemical synthesis.
- No methanol synthesis or hydrogen/pressurised-reactor demonstration is part of this prototype.

---

## 17. Suggested repository structure

```text
industrial-waste-to-value/
│
├── README.md
├── .gitignore
├── .env.example
├── docker-compose.yml
│
├── frontend/
│   ├── package.json
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── Overview/
│   │   │   ├── LiveIoTLab/
│   │   │   ├── VirtualIndustrialLab/
│   │   │   ├── AIInsights/
│   │   │   ├── ResourceMatching/
│   │   │   └── Reports/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── types/
│   │   └── styles/
│   └── public/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── api/
│   │   ├── core/
│   │   ├── orchestrator/
│   │   ├── ingestion/
│   │   ├── devices/
│   │   ├── analytics/
│   │   ├── ai/
│   │   ├── simulations/
│   │   │   ├── base.py
│   │   │   ├── co2_to_methanol/
│   │   │   └── future_pathways/
│   │   ├── matching/
│   │   ├── alerts/
│   │   ├── reports/
│   │   ├── database/
│   │   └── schemas/
│   └── tests/
│
├── firmware/
│   ├── co2_esp32/
│   └── teg_esp32/
│
├── simulation-models/
│   ├── pathway-catalog/
│   ├── reference-data/
│   └── model-documentation/
│
├── docs/
│   ├── architecture/
│   ├── api/
│   ├── hardware/
│   ├── data-dictionary/
│   └── demo-script/
│
└── sample-data/
    ├── co2/
    └── teg/
```

This is a proposed structure. It can be simplified for the first sprint.

---

## 18. Implementation roadmap

Build a working vertical slice first: one device sends data, the backend stores it, and the frontend displays it. Then repeat for the second device.

### Phase 1 — Foundation

- Create GitHub repository and project structure.
- Create React frontend.
- Create FastAPI backend.
- Configure database.
- Add environment configuration.
- Create basic application navigation.
- Add health-check endpoint.
- Add basic device registry.

**Completion condition:** frontend can call backend and display system status.

### Phase 2 — First live IoT connection

- Connect CO₂ ESP32 to the ingestion endpoint or MQTT broker.
- Define telemetry schema.
- Validate and store readings.
- Push readings to the frontend.
- Build CO₂ live dashboard.
- Add stale-data and offline indicators.

**Completion condition:** a physical CO₂ sensor reading appears in the application with a timestamp and measured-data label.

### Phase 3 — Second live IoT connection

- Connect TEG ESP32.
- Send hot-side/cold-side temperature and electrical measurements.
- Calculate temperature difference and power.
- Store readings.
- Build the TEG live dashboard.
- Add session history and comparison.

**Completion condition:** physical TEG readings and derived power are visible in the application.

### Phase 4 — Orchestration and analytics

- Add event handling.
- Add data-quality rules.
- Add alerts.
- Add session management.
- Add analytics summaries.
- Add clear data provenance labels.

**Completion condition:** incoming data can trigger the correct analysis and update the correct module view.

### Phase 5 — Virtual Industrial Lab MVP

- Create pathway catalogue.
- Create waste-stream profile form.
- Create experiment builder.
- Implement one simple, documented simulation model.
- Save simulation inputs and results.
- Show assumptions, warnings and model maturity.
- Add experiment history.

**Completion condition:** a user can configure and run a virtual experiment without physical hardware.

### Phase 6 — AI insights

- Add AI-based waste-description structuring.
- Add candidate pathway suggestions.
- Add result explanations.
- Add trend summaries.
- Make AI outputs cite the input data and assumptions used.
- Keep numerical calculations in the simulation service.

**Completion condition:** AI assists the user while numerical outputs remain traceable to models or data.

### Phase 7 — Resource matching and reporting

- Add sample producer and receiver profiles.
- Implement transparent matching rules.
- Explain why a match is suggested.
- Generate downloadable experiment reports.
- Add platform overview metrics.

**Completion condition:** the platform demonstrates a complete waste-to-resource exploration workflow.

### Phase 8 — Demo hardening

- Test both physical devices.
- Test loss of Wi-Fi.
- Test stale and invalid sensor data.
- Test simulation errors.
- Prepare sample datasets as a fallback.
- Verify that sample data is visibly labelled.
- Prepare a short, repeatable jury demonstration.
- Test the complete application on the presentation laptop and network.

---

## 19. Hackathon MVP: what to build first

Do not attempt every feature before the demo. Prioritise the features that prove the central concept.

### Must-have

- One unified application.
- Overview dashboard.
- Live CO₂ sensor page.
- Live TEG sensor page.
- Backend telemetry ingestion.
- Database persistence.
- Real-time frontend updates.
- Device online/offline status.
- Measured/calculated/simulated labels.
- Virtual Industrial Lab home.
- Pathway catalogue with at least a few clearly documented candidate pathways.
- One functioning simulation workflow.
- Experiment history.
- A clear end-to-end demonstration.

### Should-have

- AI-generated explanations based on actual readings and simulation results.
- Waste-stream profile builder.
- Scenario comparison.
- Alerts.
- Downloadable reports.
- Resource matching using sample industry data.

### Later enhancements

- More rigorous process models.
- Calibration and validation datasets.
- More virtual pathways.
- Role-based multi-user collaboration.
- Industry-specific dashboards.
- Advanced optimisation.
- Geospatial resource matching.
- Integration with external industrial systems.

---

## 20. Suggested jury demonstration flow

A concise demonstration should show that the orchestrator connects real hardware and virtual process exploration.

### Part A — Platform overview

1. Open the overview dashboard.
2. Explain that the platform has two physical IoT demonstrations and a virtual industrial lab.
3. Point out the live device connection indicators.

### Part B — CO₂ live monitoring

1. Show the physical CO₂ sensor and ESP32.
2. Show a live CO₂ measurement on the application.
3. Show the time-series chart.
4. Open the linked CO₂-to-methanol feasibility scenario.
5. Explain that the sensor reading is real, while the conversion pathway is simulated.

### Part C — Waste heat to electricity

1. Show the TEG hardware.
2. Show hot-side and cold-side temperatures.
3. Show measured voltage and current.
4. Show calculated electrical power.
5. Change the heat/cooling conditions safely and observe the readings change.
6. Save the run and compare it with a previous run.

### Part D — Virtual Industrial Lab

1. Open the virtual lab.
2. Select a waste stream.
3. Select a conversion pathway.
4. Enter a sample set of parameters.
5. Run the simulation.
6. Show process flow, outputs, resource needs, assumptions and limitations.
7. Compare two scenarios.

### Part E — Platform value

Explain that the physical prototypes demonstrate real-time monitoring and energy recovery, while the virtual lab allows the platform to explore additional industrial waste-conversion possibilities without building every process as hardware.

---

## 21. Testing checklist

### IoT and ingestion

- [ ] CO₂ device sends valid readings.
- [ ] TEG device sends valid readings.
- [ ] Device IDs are recognised.
- [ ] Timestamps are recorded.
- [ ] Units are consistent.
- [ ] Duplicate messages are handled.
- [ ] Invalid payloads are rejected or quarantined.
- [ ] Offline devices are detected.
- [ ] Stale data is clearly shown.

### Analytics

- [ ] CO₂ trends are calculated from stored readings.
- [ ] Temperature difference is calculated correctly.
- [ ] Power equals voltage multiplied by current.
- [ ] Missing readings are not treated as zero.
- [ ] Calculated values are labelled as calculated.

### Virtual lab

- [ ] Required inputs are shown.
- [ ] Input units are visible.
- [ ] Invalid inputs are rejected with useful messages.
- [ ] Each run records its model version.
- [ ] Assumptions and warnings are visible.
- [ ] Results can be retrieved later.
- [ ] Simulated values are never displayed as live sensor readings.

### AI

- [ ] AI receives only the context needed for its task.
- [ ] AI recommendations identify missing data.
- [ ] AI does not invent numerical yields or safety limits.
- [ ] AI explanations can be traced to inputs and model outputs.

### Demo readiness

- [ ] Both devices work on the presentation network.
- [ ] Frontend and backend start reliably.
- [ ] Sample-data fallback is available and labelled.
- [ ] No API keys or credentials are exposed.
- [ ] The demo can be repeated from a clean state.

---

## 22. Key design decisions

1. **One orchestrator, multiple modules:** the two physical IoT modules and the virtual lab use the same application and backend services.
2. **Physical and virtual are distinct:** live sensor telemetry is not mixed with simulation output.
3. **The virtual industrial lab is a subpart of the orchestrator:** it is a major workspace, not a separate disconnected application.
4. **Modular pathway models:** new conversion ideas can be added as independent simulation modules.
5. **AI supports engineering models:** AI helps classify, explain and recommend; documented calculations produce numerical engineering results.
6. **Traceability:** store raw inputs, normalised values, timestamps, assumptions and model versions.
7. **MVP before complexity:** prove end-to-end data flow for both physical modules and one virtual simulation before adding advanced features.
8. **Safety remains independent:** software dashboards do not replace physical safety controls.

---

## 23. Final product definition

The proposed product is an **AI-powered Industrial Waste-to-Value Orchestrator** with three connected pillars:

### Pillar 1 — Live IoT Demonstration Lab
Two physical working modules:
- CO₂ monitoring with AI-assisted, simulated CO₂-to-methanol feasibility.
- Waste heat to electricity using a TEG, with live thermal and electrical monitoring.

### Pillar 2 — Virtual Industrial Lab
A Digital Twin-oriented software environment for exploring additional industrial waste conversion pathways through configurable scenarios and documented simulation models.

### Pillar 3 — Intelligence and Orchestration
The central software layer that:
- Connects devices.
- Manages data.
- Runs workflows.
- Invokes AI and simulation services.
- Compares scenarios.
- Matches waste streams to potential users.
- Generates insights and reports.

**The key message:** The platform physically demonstrates two real-time IoT pathways while using a virtual industrial laboratory to explore a much wider range of industrial waste-to-value opportunities — all coordinated through one software orchestrator.

---

## 24. Important implementation note

This README is the proposed product and architecture plan, not a claim that every listed feature has already been implemented or validated. Before presenting numerical process predictions, define the engineering model, units, input requirements, assumptions and validation method. Before connecting hardware, verify the actual sensor models, wiring, electrical ratings and firmware payloads.

Build the first reliable end-to-end flow, then expand. A small system that genuinely works is more convincing than a large interface full of simulated buttons.
