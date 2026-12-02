# Module A: CO₂ Monitoring & Feasibility Simulation

> **Scope Reminder:** This module monitors CO₂ concentration and temperature. The CO₂-to-alcohol solution workflow on the dashboard is a **simulation**, not physical alcohol synthesis.

---

## 1. Bill of Materials (Module A)

| Component | Qty | Function |
|---|---|---|
| ESP32 DevKit | 1 | Wi-Fi microcontroller |
| MH-Z19B NDIR CO₂ Sensor | 1 | Measures CO₂ concentration (ppm) |
| DS18B20 Temperature Sensor | 1 | Measures gas/ambient temperature (°C) |
| OLED Display (I2C, optional) | 1 | Local readout |
| Breadboard, jumper wires, 5V USB supply | 1 set | Prototyping & regulated power |

---

## 2. Wiring & Interface Notes

- **MH-Z19B:** Connect via UART (`RX`/`TX` to ESP32 `HardwareSerial`, e.g., `GPIO 16` / `GPIO 17`) or PWM. Verify 5V supply vs. 3.3V logic level compatibility per module datasheet. Allow sensor warm-up before trusting readings.
- **DS18B20:** 1-Wire interface (e.g., `GPIO 4`) with a 4.7 kΩ pull-up resistor to 3.3V.
- **OLED (optional):** I2C (`SDA = GPIO 21`, `SCL = GPIO 22`).

---

## 3. Dashboard & Digital Twin Integration

- Live CO₂ (`co2_ppm`) and temperature (`temperature_c`) appear on the **Live IoT Lab → CO₂ Monitoring** page tagged as `MEASURED`.
- The linked **CO₂-to-Alcohol Solution Feasibility** panel uses stated engineering assumptions (user-entered industrial feed rate, H₂ availability, pressure/temperature) to display `SIMULATED` outputs. Ambient `co2_ppm` is never falsely extrapolated as an industrial mass flow rate.
