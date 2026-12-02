# Module B: Waste Heat to Electricity (TEG)

---

## 1. Operating Principle

A **Thermoelectric Generator (TEG)** converts a temperature difference ($\Delta T = T_{\text{hot}} - T_{\text{cold}}$) into DC voltage via the **Seebeck effect**.

> **Component Warning:** Purchase **generator-rated TEG modules**, not ordinary Peltier cooling modules (e.g., `TEC1-12706`), which have lower thermal ratings and different performance.

---

## 2. Bill of Materials (Module B)

| Component | Qty | Function |
|---|---|---|
| ESP32 DevKit | 1 | Main IoT controller |
| Generator-rated TEG module | 2 | Heat-to-electricity conversion |
| K-Type Thermocouple + MAX6675 | 2 + 2 | Hot-side & cold-side temperature |
| INA219 Sensor | 1 | I2C DC voltage & current metering |
| Aluminium heat sinks + cooling fan | 2 + 1 | Cold-side heat dissipation |
| Controlled heating plate + thermal paste | 1 + 1 | Bench-scale heat source simulation |
| LED + suitable resistor | 1 set | Demonstration electrical load |
| DC-DC boost converter (optional) | 1 | Voltage conditioning (check startup voltage) |
| Clamps, heat-resistant wires, fuses, multimeter | 1 set | Mechanical contact, safety & verification |

---

## 3. Proposed ESP32 Pin Allocation

| Signal | ESP32 GPIO | Bus |
|---|---|---|
| MAX6675 SCK (shared) | `GPIO 18` | SPI |
| MAX6675 MISO / SO (shared) | `GPIO 19` | SPI |
| MAX6675 #1 CS (Hot-side) | `GPIO 5` | SPI |
| MAX6675 #2 CS (Cold-side) | `GPIO 17` | SPI |
| INA219 SDA (+ optional OLED) | `GPIO 21` | I2C |
| INA219 SCL (+ optional OLED) | `GPIO 22` | I2C |

*Verify exact breakout board pinouts and 3.3V/5V logic levels before powering.*

---

## 4. Calculations & Gross vs. Net Energy

$$\Delta T = T_{\text{hot}} - T_{\text{cold}} \qquad P\,(\text{W}) = V\,(\text{V}) \times I\,(\text{A}) \qquad E\,(\text{Wh}) = \sum P \cdot \Delta t$$

- Power the cooling fan from a separate supply initially so its draw does not obscure TEG output.
- Label the heating plate as a **bench-scale heat-source simulation**; do not claim net energy savings without measuring heater and fan power consumption.
