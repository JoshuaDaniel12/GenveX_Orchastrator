# Project Scope & Boundaries

> **Critical Rule:** Never blur the boundary between physical hardware output, calculated derivations, and software simulations.

---

## 1. What We Are Building (In Scope)

### 1.1 Physical IoT Prototype A — CO₂ Monitoring & Conversion Feasibility
- **Hardware:** ESP32 DevKit + MH-Z19B NDIR CO₂ sensor + DS18B20 temperature sensor (+ optional OLED).
- **Capabilities:**
  - Measure ambient/stream CO₂ concentration (ppm) and temperature (°C).
  - Transmit timestamped readings over Wi-Fi to the orchestrator.
  - Display live readings, historical trends, and sensor health/data-quality flags.
  - Feed CO₂ context into an **AI-assisted, simulated CO₂-to-alcohol solution feasibility workflow**.
- **Official Presentation Title:** *"CO₂ Monitoring and AI-Based Alcohol Content & Concentration Feasibility Simulation"*

### 1.2 Physical IoT Prototype B — Waste Heat to Electricity (TEG)
- **Hardware:** ESP32 DevKit + 2× generator-rated TEG modules + 2× K-type thermocouples + 2× MAX6675 SPI modules + INA219 I2C meter + aluminium heat sinks + cooling fan + controlled heating plate + LED/resistor load.
- **Capabilities:**
  - Convert a controlled bench-scale temperature difference ($\Delta T = T_{\text{hot}} - T_{\text{cold}}$) into measurable DC electricity.
  - Measure hot/cold temperatures, voltage ($V$), and current ($I$).
  - Calculate $\Delta T$, electrical power ($P = V \times I$), and cumulative energy ($Wh$).
  - Save and compare experiment sessions under varying thermal and load conditions.
- **Official Presentation Title:** *"IoT-Based Industrial Waste Heat Recovery and Electricity Generation"*

### 1.3 Software Orchestrator & Virtual Industrial Lab
- Multi-tenant web application with RBAC (`Super Admin`, `Industry Admin`, `Operator`, `Viewer / Jury`).
- Waste-stream registration and classification.
- Modular Digital Twin simulation engine for exploring additional conversion pathways.
- AI-assisted waste analysis, trend explanation, and industry-to-industry resource matching.
- **Virtual Reality (VR) Industry Lab:** WebXR/3D digital twin walkthrough of the plant, live IoT nodes, and simulated conversion units (with desktop 3D fallback).
- **Multi-Currency Reports:** Exportable cost, revenue, and resource-recovery reports in `INR`, `USD`, `EUR`, `GBP`, or `JPY` using recorded exchange-rate snapshots.
- Alerts, experiment history, and exportable reports.

---

## 2. What We Are NOT Building (Out of Scope)

1. **Phosphorus-Rich Wastewater → Struvite Module:** Previously considered during early planning, **explicitly excluded** from the current physical build, firmware, and budget.
2. **Physical Alcohol Content/Concentration Synthesis:** No DIY chemical reactor, hydrogen handling, high-pressure vessels, catalysts, or alcohol production. Alcohol Content/Concentration conversion is **simulation/feasibility only**.
3. **Industrial-Scale Power Claims:** The bench-scale TEG prototype demonstrates the Seebeck principle; it does not prove industrial-scale net power generation.
4. **Net Energy Savings Claims Without Auxiliary Metering:** Because the bench-scale heating plate and cooling fan consume electricity, dashboards must label the heater as a *bench-scale heat-source simulation* and never claim net energy savings unless heater/fan power is measured and subtracted.
5. **Automated Physical Safety Shutdown via Web UI:** Over-temperature protection must be implemented in hardware; the web dashboard is never a safety controller.
6. **Multi-Tenant Enterprise Billing:** Not required for the hackathon MVP.

---

## 3. Preliminary Hardware Budget Target

- **Combined Two-Module Target:** ₹8,000 – ₹13,000 (practical planning target: ~₹12,000 INR).
- **Waste-Heat Module Earlier Estimate:** ~₹4,140 core components + ₹900–₹1,200 accessories (independent USB supply, clamps, heat-resistant wires, terminals, multimeter, fuses/thermal protection) = ₹5,040–₹5,340 before shipping.
- **Note:** All prices are preliminary Indian-market estimates; verify datasheets and supplier quotes before purchasing.

---

## 4. MVP Deliverables

1. Unified web application with Overview Dashboard, Live IoT Lab, Virtual Industrial Lab, AI Insights, Resource Matching, and Jury Mode.
2. Working CO₂ ESP32 node streaming live `MEASURED` telemetry.
3. Working TEG ESP32 node streaming live `MEASURED` thermal/electrical telemetry and `CALCULATED` power.
4. Backend ingestion, validation, PostgreSQL/Firebase persistence, and WebSocket/realtime updates.
5. At least one documented Level 1–2 Virtual Lab simulation workflow (`co2-to-alcohol content/concentration in solution`).
6. Repeatable jury demonstration script and labelled offline sample-data fallback.
