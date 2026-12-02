# AI-Powered Industrial Waste-to-Value Platform

## Project README and Implementation Plan

> **Project status:** Prototype planning and component selection\
> **Current physical prototypes:**\
> 1. CO₂ monitoring with methanol-process feasibility simulation\
> 2. Industrial waste heat recovery and electricity generation using a
> thermoelectric generator (TEG)
>
> **Important scope clarification:** The team previously considered a
> phosphorus-rich wastewater-to-struvite module, but has since decided
> **not to build that module**. It is excluded from the current hardware
> plan and budget.

------------------------------------------------------------------------

## Table of Contents

1.  [Project Overview](#1-project-overview)
2.  [Problem Statement](#2-problem-statement)
3.  [Project Objectives](#3-project-objectives)
4.  [Current Project Scope](#4-current-project-scope)
5.  [System Architecture](#5-system-architecture)
6.  [Module 1: CO₂ Monitoring and Methanol-Process
    Simulation](#6-module-1-co₂-monitoring-and-methanol-process-simulation)
7.  [Module 2: Industrial Waste Heat to
    Electricity](#7-module-2-industrial-waste-heat-to-electricity)
8.  [IoT Architecture and Data Flow](#8-iot-architecture-and-data-flow)
9.  [Dashboard Requirements](#9-dashboard-requirements)
10. [Hardware Shopping List](#10-hardware-shopping-list)
11. [Estimated Budget](#11-estimated-budget)
12. [Build and Demonstration Plan](#12-build-and-demonstration-plan)
13. [Testing and Validation Plan](#13-testing-and-validation-plan)
14. [Safety Requirements](#14-safety-requirements)
15. [Known Limitations and Technical
    Decisions](#15-known-limitations-and-technical-decisions)
16. [Future Enhancements](#16-future-enhancements)
17. [Suggested Repository Structure](#17-suggested-repository-structure)
18. [Project Deliverables](#18-project-deliverables)
19. [Team Checklist](#19-team-checklist)
20. [Glossary](#20-glossary)

------------------------------------------------------------------------

## 1. Project Overview

The project is an **AI-powered industrial waste-to-value platform**
intended to demonstrate how industrial waste streams and unused energy
can be monitored, evaluated, and directed toward resource recovery
opportunities.

The broader concept is to connect waste-generating industries with
potential resource-consuming industries, using IoT monitoring,
AI-assisted analysis, digital-twin simulations, and a common dashboard.

For the current physical prototype phase, the team has narrowed the
scope to two modules:

-   **CO₂ module:** Measure and monitor CO₂-related process data,
    transmit it through an ESP32, and use an AI/Digital Twin layer to
    demonstrate the feasibility and process logic of CO₂-to-methanol
    conversion.
-   **Waste-heat module:** Use a thermoelectric generator (TEG) to
    convert a controlled heat source into measurable electrical output,
    while monitoring temperatures, voltage, current, and power through
    IoT.

The two modules have different demonstration levels. The waste-heat
module is planned as a physical energy-conversion prototype. The CO₂
module is planned as a sensing, monitoring, and simulation
demonstration---not a DIY methanol synthesis plant.

### Project concept

**Industrial waste input → sensing and data collection → ESP32 →
cloud/dashboard → AI analysis and simulation → resource recovery
insight**

------------------------------------------------------------------------

## 2. Problem Statement

Industrial operations can release or discard materials and energy that
may have further value. Examples include:

-   CO₂-containing gas streams.
-   Waste heat from hot surfaces, pipes, exhausts, or industrial
    equipment.
-   Other industrial residues that may be considered in future platform
    extensions.

Without monitoring and decision support, it can be difficult to
understand the characteristics of a waste stream, estimate its recovery
potential, or identify a suitable conversion pathway.

This project explores a small-scale demonstrator that combines physical
sensing and conversion with digital analysis. It is intended as an
educational and hackathon prototype, not as a certified industrial
process or a substitute for plant engineering.

------------------------------------------------------------------------

## 3. Project Objectives

1.  Monitor selected industrial waste and energy parameters using
    sensors.
2.  Acquire sensor readings through ESP32 microcontrollers.
3.  Transmit readings to a cloud database over Wi-Fi.
4.  Display current values and historical trends on a web dashboard.
5.  Demonstrate a physical thermoelectric heat-to-electricity pathway.
6.  Demonstrate CO₂ monitoring and a digital representation of the
    CO₂-to-methanol process.
7.  Use AI/Digital Twin concepts to explain conversion feasibility,
    process parameters, and potential resource value.
8.  Provide a clear, measurable demonstration for a hackathon jury.

### Expected outcomes

-   Live sensor values from the physical prototypes.
-   A dashboard showing temperature, voltage, current, power, and CO₂
    measurements as applicable.
-   A visible electrical load demonstration from the TEG module, if the
    measured output is sufficient.
-   A digital simulation/feasibility view for the methanol pathway.
-   Documented test results and limitations.

------------------------------------------------------------------------

## 4. Current Project Scope

### Included

  -----------------------------------------------------------------------
  Area                                Current scope
  ----------------------------------- -----------------------------------
  CO₂                                 CO₂ concentration monitoring,
                                      temperature/process monitoring
                                      where appropriate, ESP32 data
                                      transmission, AI/Digital Twin
                                      feasibility simulation

  Waste heat                          TEG-based physical electricity
                                      generation, hot/cold temperature
                                      measurement, electrical output
                                      measurement, IoT dashboard

  IoT                                 ESP32, sensors, Wi-Fi, cloud
                                      database, web dashboard

  Digital layer                       Live monitoring, historical charts,
                                      AI-assisted interpretation,
                                      simulation

  Demonstration                       Bench-scale, controlled, supervised
                                      prototype
  -----------------------------------------------------------------------

### Excluded from the current build

-   **Phosphorus-rich wastewater → Struvite:** Previously considered,
    but removed from the current physical prototype plan.
-   Actual industrial-scale methanol synthesis.
-   A high-pressure hydrogen/methanol chemical reactor.
-   Claims that the CO₂ module physically produces methanol.
-   Claims of industrial-scale electrical output from the small TEG
    setup.

### Terminology to use in presentations

For accuracy, describe the CO₂ module as:

**"CO₂ Monitoring and AI-Based Methanol Conversion Feasibility
Simulation"**

Do not describe it as an operational methanol production unit unless a
separately engineered, certified facility actually performs and verifies
the synthesis.

Describe the TEG module as:

**"IoT-Based Industrial Waste Heat Recovery and Electricity
Generation"**

------------------------------------------------------------------------

## 5. System Architecture

The platform has two related but distinct data paths.

### 5.1 Physical energy path --- waste heat module

``` text
Controlled heat source
        |
        v
Hot-side metal block / thermal interface
        |
        v
Thermoelectric generator (TEG)
        |
        v
Electrical output measurement
        |
        v
Suitable conditioning circuit (if required)
        |
        v
Electrical load (LED / rated resistor / small DC load)
```

### 5.2 IoT data path

``` text
Temperature sensors                 Electrical measurement
(K-type thermocouples)               (INA219, within ratings)
        |                                     |
        v                                     v
MAX6675 interface modules                 I2C data
        |                                     |
        +------------------+------------------+
                           |
                           v
                      ESP32
                           |
                         Wi-Fi
                           |
                           v
                  Cloud database
                     (Firebase)
                           |
                           v
                  Web dashboard
```

### 5.3 CO₂ digital demonstration path

``` text
CO₂ sensor / suitable measurement source
                 |
                 v
               ESP32
                 |
               Wi-Fi
                 |
                 v
          Cloud database
                 |
                 v
      CO₂ monitoring dashboard
                 |
                 v
   AI / Digital Twin feasibility layer
                 |
                 v
   Simulated methanol-process information
```

The digital simulation must clearly distinguish measured sensor data
from calculated, estimated, or simulated values.

------------------------------------------------------------------------

## 6. Module 1: CO₂ Monitoring and Methanol-Process Simulation

### 6.1 Purpose

This module represents a potential CO₂-to-methanol conversion pathway.
The current planned prototype focuses on CO₂ sensing, IoT data
acquisition, and a digital process/feasibility demonstration.

It does **not** include a DIY methanol synthesis reactor.

### 6.2 Proposed hardware

  ------------------------------------------------------------------------
  Component                         Planned quantity Function
  --------------------- ---------------------------- ---------------------
  ESP32 DevKit                                     1 Reads sensor data and
                                                     sends it over Wi-Fi

  MH-Z19B NDIR CO₂                                 1 Measures CO₂
  sensor                                             concentration within
                                                     its specified range

  DS18B20 temperature                              1 Measures temperature
  sensor                                             at the selected
                                                     monitoring point

  OLED display                           1, optional Displays local
                                                     readings

  Breadboard and jumper                        1 set Low-voltage prototype
  wires                                              wiring

  USB cable and                                    1 Powers/programs ESP32
  suitable power supply                              

  Enclosure and                          As required Protects and
  connectors                                         organizes the
                                                     electronics
  ------------------------------------------------------------------------

**Sensor selection note:** MH-Z19B was preferred in the earlier planning
over buying both MH-Z19B and MG-811. The two sensors are alternatives
for this basic plan; purchasing both is not mandatory. Confirm the
selected sensor's range, accuracy, interface, calibration needs, and
compatibility before ordering.

### 6.3 Sensor roles

**ESP32** - Reads the CO₂ sensor and temperature sensor. - Adds
timestamps or uses server-side timestamps. - Sends data to the cloud
through Wi-Fi. - Can drive a local OLED display.

**MH-Z19B** - Provides CO₂ concentration readings. - It is an NDIR
sensor; follow its datasheet for power, UART/PWM interface, operating
conditions, and calibration behaviour. - It does not identify all gases
and should not be represented as a complete gas-composition analyser.

**DS18B20** - Measures temperature at the selected monitoring point. -
Provides a digital temperature reading. - Must be installed at a
location that makes sense for the measurement being presented.

### 6.4 Digital Twin / AI layer

The digital layer may show:

-   Current CO₂ concentration.
-   Temperature readings where measured.
-   Data trends over time.
-   A conceptual CO₂-to-methanol pathway.
-   Input requirements and process constraints at a high level.
-   Feasibility status based on stated assumptions.
-   Simulated or estimated process outputs, clearly marked as
    simulations.

The simulation should not imply that methanol has been produced by the
physical hardware.

### 6.5 Methanol process context

Industrial CO₂-to-methanol synthesis generally involves CO₂ and
hydrogen, a suitable catalyst, controlled operating conditions,
pressure-rated equipment, process control, gas handling, and product
separation. This is a specialist chemical-engineering process.

The hackathon prototype should therefore stop at safe sensing and
digital simulation. Do not construct or operate a DIY high-pressure
hydrogen/methanol synthesis system. Do not purchase or handle hydrogen,
catalysts, pressure reactors, or methanol process chemicals for an
improvised setup.

### 6.6 CO₂ module demonstration sequence

1.  Power the ESP32 and CO₂ sensor.
2.  Confirm that the sensor has completed its required
    warm-up/initialization.
3.  Read CO₂ concentration.
4.  Read temperature if the temperature sensor is installed.
5.  Send timestamped readings to the cloud.
6.  Display readings on the web dashboard.
7.  Open the digital methanol-process view.
8.  Explain that the conversion pathway and output shown there are
    simulated/analytical, not physically produced methanol.

------------------------------------------------------------------------

## 7. Module 2: Industrial Waste Heat to Electricity

### 7.1 Purpose

This module demonstrates recovery of thermal energy using a
thermoelectric generator (TEG). A controlled bench-top heat source
represents an industrial hot surface or waste-heat source.

The TEG generates an electrical potential when a temperature difference
exists between its hot and cold faces. This is associated with the
**Seebeck effect**.

The prototype measures both thermal conditions and electrical output. A
suitable electrical load may be powered if the measured TEG output is
sufficient.

### 7.2 Main operating principle

``` text
Hot surface                         Cold surface
     |                                   |
     v                                   v
  Heat input                         Heat removed
     |                                   |
     +---------- TEG module -------------+
                       |
                       v
                Electrical output
```

The key thermal variable is:

``` text
Delta T = Hot-side temperature - Cold-side temperature
```

A larger temperature difference can improve the potential output, but
actual performance also depends on the TEG model, thermal contact, heat
flow, cooling, electrical load, and operating limits.

### 7.3 Proposed component list

  ---------------------------------------------------------------------------
  Component             Planned quantity Priority         Function
  ---------------- --------------------- ---------------- -------------------
  ESP32 DevKit                         1 Essential        Main IoT controller

  TEG generator                        2 Essential to     Converts
  module                                 planned build    temperature
                                                          difference into
                                                          electrical output

  K-Type                               2 Essential        Measures hot-side
  thermocouple                                            and cold-side
                                                          temperatures

  MAX6675 module                       2 Essential        Interfaces each
                                                          K-type thermocouple
                                                          with the controller

  INA219                               1 Essential,       Measures
                                         subject to       voltage/current in
                                         ratings          a compatible
                                                          low-voltage DC
                                                          circuit

  Aluminium heat                       2 Essential        Provides thermal
  sink                                                    transfer and heat
                                                          dissipation

  Cooling fan                          1 Recommended      Improves cold-side
                                                          cooling

  DC-DC boost                          1 Recommended,     Conditions low TEG
  converter                              subject to       voltage when
                                         startup/input    appropriate
                                         range            

  OLED display                         1 Recommended      Displays local
                                                          measurements

  Controlled                           1 Essential for    Provides a
  heating plate                          bench            controlled heat
                                         demonstration    source

  Thermal paste /                      1 Essential        Improves thermal
  suitable thermal                                        contact where
  interface                                               specified

  LED + suitable                   1 set Essential        Provides a visible
  resistor                               demonstration    electrical output
                                         load             

  Breadboard                           1 Essential for    Prototyping
                                         low-voltage      sensor/controller
                                         signals only     connections

  Jumper wires                     1 set Essential        Signal connections

  Suitable power                       1 Essential        Powers the ESP32
  adapter                                                 and/or accessories
                                                          as designed

  Mounting plate                       1 Essential        Supports the
                                                          assembly
  ---------------------------------------------------------------------------

### 7.4 Additional items identified as missing

  --------------------------------------------------------------------------
  Additional item                   Suggested quantity Purpose
  ----------------------- ---------------------------- ---------------------
  Separate regulated USB                             1 Powers the ESP32
  supply for ESP32                                     independently of raw
                                                       TEG output

  TEG clamps / bolts /                           1 set Maintains stable,
  springs / mounting                                   even mechanical
  hardware                                             contact

  Heat-resistant                                 1 set Connects the TEG/load
  electrical wire                                      where exposed to
                                                       warmth

  Screw terminals /                              1 set Provides reliable
  connectors                                           electrical
                                                       connections

  Digital multimeter                                 1 Independent
                                                       verification of
                                                       voltage and
                                                       continuity

  Appropriate fuse and                     As designed Protects against
  thermal protection                                   electrical/thermal
                                                       faults

  Temperature-resistant                    As required Protects nearby
  insulation                                           wiring and mounting
                                                       surfaces

  Suitable metal                                     1 Transfers controlled
  spreader/block                                       heat to the TEG
                                                       uniformly, if
                                                       required by the
                                                       selected design
  --------------------------------------------------------------------------

### 7.5 Component functions in detail

#### ESP32 DevKit

-   Acts as the central controller.
-   Reads temperature interface modules.
-   Reads INA219 data over I2C.
-   Calculates temperature difference and electrical power.
-   Sends measurements to Firebase or the selected cloud service over
    Wi-Fi.
-   Must be powered from a suitable regulated supply, not directly from
    raw TEG output.

#### TEG generator module

-   Converts a temperature difference into electrical output.
-   One face is thermally coupled to the hot-side block.
-   The other face is thermally coupled to the cold-side heat sink.
-   Its maximum temperature, temperature difference, voltage, current,
    and mechanical requirements must be checked in the exact
    manufacturer's datasheet.

**Important selection warning:** Buy a generator-rated TEG, not an
ordinary Peltier/TEC cooling module solely because it looks similar. A
TEC1-12706 is commonly sold as a thermoelectric cooler and must not be
assumed to have the same performance or thermal rating as a generator
module.

Two modules may be tested individually first. Series connection
generally increases voltage; parallel connection can increase current
under suitable matched conditions. Do not decide the arrangement until
each module's polarity and output have been measured and its datasheet
reviewed.

#### K-Type thermocouples

-   One probe measures the hot-side temperature.
-   One probe measures the cold-side temperature.
-   Their readings are used to calculate the temperature difference.
-   Secure each probe at the intended measurement location. The measured
    surface temperature may differ from the internal TEG junction
    temperature.

#### MAX6675 modules

-   Each module interfaces with a K-type thermocouple.
-   The MAX6675 converts the thermocouple signal to a digital reading.
-   The modules communicate with the ESP32 using SPI.
-   Two modules can share SCK and SO lines where supported by the board
    arrangement, while using separate chip-select pins.
-   Check the exact breakout-board pinout and logic-level requirements.

#### INA219

-   Measures bus voltage and shunt current in a compatible DC circuit.
-   Communicates with ESP32 over I2C.
-   Power can be calculated from measured voltage and current.
-   The sensor's voltage, current, shunt, and power limits must be
    respected.
-   Do not connect a TEG output outside the INA219 board's ratings.

#### Heat sinks and cooling fan

-   The hot-side thermal interface transfers heat from the heated block
    to the TEG.
-   The cold-side heat sink dissipates heat.
-   The fan moves air across the cold-side heat sink.
-   The fan should initially use a separate supply so its consumption
    does not obscure the TEG output.
-   If total net energy is later evaluated, measure the fan's power
    consumption separately and subtract it from gross generation.

#### DC-DC boost converter

-   May increase a low DC input voltage.
-   Must be selected based on the measured TEG output range and the
    converter's minimum startup/input voltage.
-   A common boost board may fail to start if the TEG voltage is too
    low.
-   A converter does not create energy; it trades voltage and current
    and has losses.
-   Measure output after conditioning separately if the dashboard
    reports it.

#### OLED display

-   Optional local display.
-   Can show hot temperature, cold temperature, temperature difference,
    voltage, current, and power.
-   The web dashboard remains the main monitoring interface.

#### Controlled heating plate

-   Supplies repeatable heat for the bench demonstration.
-   Use temperature control and independent thermal protection.
-   Do not use uncontrolled flame or exceed the selected TEG's specified
    operating limits.

### 7.6 Electrical power calculation

For a compatible DC measurement:

``` text
Power (W) = Voltage (V) × Current (A)
```

Illustrative calculation only:

``` text
Voltage = 1.20 V
Current = 0.120 A

Power = 1.20 × 0.120
      = 0.144 W
      = 144 mW
```

These are example values for explaining the calculation. They are **not
guaranteed output specifications** for the planned prototype.

### 7.7 Suggested ESP32 interface allocation

The following is a proposed pin allocation, not a universal wiring
guarantee. Check the exact ESP32 board and breakout boards before
wiring.

  Signal                                Example ESP32 GPIO
  ----------------------------------- --------------------
  SPI SCK for MAX6675 modules                      GPIO 18
  SPI MISO / SO for MAX6675 modules                GPIO 19
  MAX6675 #1 CS                                     GPIO 5
  MAX6675 #2 CS                                    GPIO 17
  I2C SDA for INA219                               GPIO 21
  I2C SCL for INA219                               GPIO 22

The OLED can share the I2C bus with INA219 if its address and electrical
requirements permit it. The MAX6675 modules use SPI, not I2C.

**Electrical precautions:** - Confirm logic levels and supply voltage
for every breakout board. - Do not assume every module is 3.3 V
tolerant. - Do not power an ESP32 from the raw TEG terminals. - Keep
heater wiring and high-current paths separate from low-voltage sensor
wiring. - Use suitable connectors, strain relief, fusing, and
insulation. - Do not place a solderless breadboard near a hot plate or
hot metal block.

### 7.8 Waste-heat module demonstration sequence

1.  Inspect the TEG, thermal interfaces, heat sinks, wiring, and
    mechanical mounting.
2.  Check continuity and polarity with a multimeter while the system is
    unpowered.
3.  Power the ESP32 independently from a regulated USB supply.
4.  Confirm both thermocouple readings.
5.  Confirm INA219 readings using a safe known test condition.
6.  Start the controlled heating source within the TEG's rated
    temperature limits.
7.  Observe hot-side and cold-side temperatures.
8.  Observe the TEG's electrical output.
9.  Connect a suitable load only after verifying voltage and current
    limits.
10. Transmit readings through Wi-Fi to the cloud.
11. Display live readings and trends on the laptop dashboard.
12. Stop heating and allow the assembly to cool safely.

------------------------------------------------------------------------

## 8. IoT Architecture and Data Flow

### 8.1 Proposed technology stack

  -----------------------------------------------------------------------
  Layer                   Proposed technology     Responsibility
  ----------------------- ----------------------- -----------------------
  Sensors                 MH-Z19B, DS18B20,       Physical measurements
                          K-type thermocouples,   
                          MAX6675, INA219         

  Controller              ESP32                   Sensor acquisition and
                                                  local processing

  Connectivity            Wi-Fi                   Sends data to cloud

  Cloud database          Firebase Realtime       Stores live and
                          Database (proposed)     historical readings

  Backend / logic         Project backend or      Validation, timestamps,
                          Firebase client logic   calculations

  Dashboard               Existing project web    Displays readings and
                          application             graphs

  AI / Digital Twin       Project-specific        Feasibility analysis
                          software layer          and simulated scenarios
  -----------------------------------------------------------------------

Firebase is the current proposed cloud choice from the planning
discussions. Final implementation details, database rules, and data
schema still need to be confirmed.

### 8.2 Suggested data fields

#### Waste-heat module

``` json
{
  "module": "waste_heat_to_electricity",
  "timestamp": "server-generated timestamp",
  "hot_temperature_c": null,
  "cold_temperature_c": null,
  "temperature_difference_c": null,
  "voltage_v": null,
  "current_a": null,
  "power_w": null,
  "load_connected": null,
  "sensor_status": "unknown"
}
```

Replace `null` with actual measured values. Use a server timestamp or a
reliable device time source. Do not publish fabricated sample values as
live measurements.

#### CO₂ module

``` json
{
  "module": "co2_monitoring",
  "timestamp": "server-generated timestamp",
  "co2_ppm": null,
  "temperature_c": null,
  "sensor_status": "unknown",
  "data_type": "measured"
}
```

For the digital simulation, use separate fields or a separate database
path, for example:

``` json
{
  "module": "methanol_process_simulation",
  "timestamp": "server-generated timestamp",
  "data_type": "simulated",
  "simulation_status": "not_run",
  "assumptions": {},
  "estimated_outputs": {}
}
```

Measured and simulated data must never be mixed without a clear label.

### 8.3 Suggested database organization

``` text
project/
  live/
    co2_monitoring/
    waste_heat_to_electricity/
  history/
    co2_monitoring/
    waste_heat_to_electricity/
  simulation/
    methanol_feasibility/
  device_status/
    esp32_co2/
    esp32_waste_heat/
```

The final structure should be adapted to the Firebase project and
security rules.

### 8.4 Reliability requirements

-   Validate sensor readings before uploading.
-   Include timestamps.
-   Indicate sensor disconnection or invalid readings.
-   Avoid treating missing values as zero.
-   Handle Wi-Fi loss without crashing the acquisition loop.
-   Consider a small local buffer if readings must be retained during
    temporary disconnection.
-   Secure cloud database access; do not expose administrative
    credentials in ESP32 firmware or frontend source code.
-   Use appropriate Firebase security rules and device authentication.

------------------------------------------------------------------------

## 9. Dashboard Requirements

The dashboard should make the prototype understandable to a jury at a
glance.

### 9.1 Waste-heat dashboard

Suggested title:

**Industrial Waste Heat Recovery and Energy Monitoring**

#### Metric cards

  -----------------------------------------------------------------------
  Metric                  Unit                    Source
  ----------------------- ----------------------- -----------------------
  Hot-side temperature    °C                      Hot-side K-type
                                                  thermocouple + MAX6675

  Cold-side temperature   °C                      Cold-side K-type
                                                  thermocouple + MAX6675

  Temperature difference  °C                      Calculated from
                                                  measured temperatures

  Voltage                 V                       INA219

  Current                 A or mA                 INA219

  Electrical power        W or mW                 Calculated/measured
                                                  from voltage and
                                                  current
  -----------------------------------------------------------------------

#### Charts

1.  Hot-side temperature vs time.
2.  Cold-side temperature vs time.
3.  Temperature difference vs time.
4.  Voltage vs time.
5.  Current vs time.
6.  Generated electrical power vs time.

#### Status indicators

-   ESP32 online/offline.
-   Wi-Fi connected/disconnected.
-   Firebase connected/disconnected.
-   Thermocouple 1 status.
-   Thermocouple 2 status.
-   INA219 status.
-   Load connected/disconnected, if load detection is implemented.

### 9.2 CO₂ dashboard

Suggested title:

**CO₂ Monitoring and Conversion Feasibility**

Show:

-   CO₂ concentration in ppm.
-   Temperature, if measured.
-   Historical CO₂ trend.
-   Sensor connection status.
-   Digital Twin / simulation status.
-   Simulation assumptions.
-   Clearly labelled simulated process outputs.

### 9.3 Dashboard data labels

Every displayed value should be identifiable as one of:

-   **Measured:** directly read from a physical sensor.
-   **Calculated:** derived from measured values using a formula.
-   **Simulated:** generated by the Digital Twin or model.
-   **Estimated:** based on stated assumptions or a model.

This distinction is essential for technical credibility.

------------------------------------------------------------------------

## 10. Hardware Shopping List

### 10.1 CO₂ module

  Component                         Quantity Status
  ------------------------------ ----------- ----------
  ESP32 DevKit                             1 Planned
  MH-Z19B NDIR CO₂ sensor                  1 Planned
  DS18B20                                  1 Planned
  OLED display                             1 Optional
  Breadboard                               1 Planned
  Jumper wires                         1 set Planned
  USB cable / regulated supply             1 Planned
  Enclosure and connectors         As needed Planned

### 10.2 Waste-heat module

  Component                             Quantity Status
  -------------------------------- ------------- -----------------------------------
  ESP32 DevKit                                 1 Planned
  Generator-rated TEG module                   2 Planned; exact model to verify
  K-type thermocouple                          2 Planned
  MAX6675                                      2 Planned
  INA219                                       1 Planned; check measurement limits
  Aluminium heat sink                          2 Planned
  Cooling fan                                  1 Recommended
  DC-DC boost converter                        1 Recommended; check startup range
  OLED display                                 1 Recommended
  Controlled heating plate                     1 Planned
  Thermal paste / interface                    1 Planned
  LED + resistor                           1 set Planned
  Breadboard                                   1 Planned
  Jumper wires                             1 set Planned
  Regulated power adapter                      1 Planned
  Mounting plate                               1 Planned
  TEG clamps / mounting hardware           1 set Add
  Heat-resistant wires                     1 set Add
  Screw terminals / connectors             1 set Add
  Multimeter                                   1 Add / borrow
  Fuse and thermal protection        As designed Add
  Suitable thermal insulation          As needed Add
  Heat spreader / metal block                  1 Verify design need

### 10.3 Common items

Some tools and accessories can be shared between the two modules if the
build schedule allows:

-   Multimeter.
-   Soldering tools.
-   Wire stripper and cutter.
-   Screwdriver set.
-   Spare jumper wires.
-   Resistors and LEDs.
-   USB cables.
-   Computer for firmware development.
-   Wi-Fi access.
-   Laptop for dashboard demonstration.

Do not assume that a single power adapter can safely power every device.
Calculate the required voltage/current and provide separate regulated
supplies where necessary.

------------------------------------------------------------------------

## 11. Estimated Budget

### 11.1 Earlier planning estimate --- waste-heat module

The following prices were discussed as rough Indian-market budgeting
estimates. They are not supplier quotations and must be rechecked before
purchase.

  Component                 Quantity   Approximate unit estimate   Approximate total
  ----------------------- ---------- --------------------------- -------------------
  ESP32 DevKit                     1                        ₹400                ₹400
  TEG generator module             2                        ₹350                ₹700
  K-type thermocouple              2                        ₹150                ₹300
  MAX6675                          2                        ₹280                ₹560
  INA219                           1                        ₹180                ₹180
  Aluminium heat sink              2                        ₹200                ₹400
  Cooling fan                      1                        ₹100                ₹100
  DC-DC boost converter            1                        ₹100                ₹100
  OLED display                     1                        ₹150                ₹150
  Heating plate                    1                        ₹500                ₹500
  Thermal paste                    1                        ₹100                ₹100
  LED + resistor               1 set                         ₹30                 ₹30
  Breadboard                       1                         ₹70                 ₹70
  Jumper wires                 1 set                        ₹100                ₹100
  Power adapter                    1                        ₹200                ₹200
  Mounting plate                   1                        ₹250                ₹250
  **Earlier subtotal**                                                    **₹4,140**

Additional accessories were estimated at approximately ₹900--₹1,200:

-   Separate ESP32 USB supply.
-   TEG mounting bolts/clamps.
-   Heat-resistant wires.
-   Screw terminals.
-   Multimeter.
-   Thermal/electrical protection.

This gave an earlier rough estimate of **₹5,040--₹5,340**, before
shipping and any upgraded heater or TEG.

### 11.2 Current two-module budget estimate

The earlier combined planning estimate for the CO₂ monitoring/simulation
module, waste-heat module, common accessories, and contingency was
approximately:

**₹8,000--₹13,000**

A practical planning target discussed was around **₹12,000**.

This is a preliminary estimate, not a verified final bill of materials.
It excludes an actual industrial methanol synthesis facility. The final
amount depends on exact TEG specifications, heating equipment, sensor
quality, power supplies, mounting hardware, and supplier prices.

### 11.3 Purchasing rules

Before placing an order:

1.  Confirm exact module model and datasheet.
2.  Confirm operating voltage and current.
3.  Confirm connector/pinout.
4.  Confirm the seller's listing is for a generator-rated TEG.
5.  Confirm the heater includes suitable temperature control and
    protection.
6.  Confirm the boost converter starts at the expected TEG input
    voltage.
7.  Check INA219 ratings against the actual circuit.
8.  Include shipping, GST if applicable, and spare parts in the final
    quotation.
9.  Avoid purchasing optional modules until the essential circuit has
    been tested.

------------------------------------------------------------------------

## 12. Build and Demonstration Plan

### Phase 1 --- Finalize the design

-   Confirm exact TEG model.
-   Obtain the TEG datasheet.
-   Confirm maximum hot-side temperature and maximum temperature
    difference.
-   Confirm heater power and temperature control.
-   Confirm thermocouple and MAX6675 compatibility.
-   Confirm INA219 range and shunt configuration.
-   Decide whether to test one TEG first or two.
-   Finalize the mounting arrangement.
-   Finalize the ESP32 pin allocation.
-   Finalize the dashboard data fields.

**Exit condition:** A reviewed bill of materials and wiring plan exist.

### Phase 2 --- Assemble the thermal stack

-   Prepare the heat source and metal spreader/block.
-   Prepare the hot-side and cold-side thermal interfaces.
-   Mount the TEG according to the manufacturer's pressure and
    orientation requirements.
-   Install heat sinks.
-   Install the cooling fan.
-   Attach thermocouples to the intended measurement locations.
-   Route wires away from hot surfaces.
-   Add mechanical stability and thermal protection.

**Exit condition:** The thermal assembly is stable, insulated where
needed, and within component ratings.

### Phase 3 --- Verify electrical generation

-   Keep the ESP32 and sensitive electronics disconnected from the raw
    TEG output.
-   Use a multimeter to verify the TEG output safely.
-   Check polarity.
-   Measure output under a controlled temperature difference.
-   Test each TEG module separately.
-   Compare series/parallel arrangements only after individual testing
    and rating checks.
-   Test a suitable load.
-   Record actual voltage and current.

**Exit condition:** A repeatable, measured electrical output is obtained
under documented test conditions.

### Phase 4 --- Build the sensor/controller circuit

-   Connect each K-type thermocouple to its MAX6675 board.
-   Connect the MAX6675 boards to ESP32 SPI pins.
-   Connect INA219 to the ESP32 I2C bus.
-   Connect OLED to the I2C bus if used.
-   Power ESP32 from a regulated independent supply.
-   Verify readings with a multimeter/reference thermometer where
    possible.
-   Check for disconnected-sensor errors and invalid readings.

**Exit condition:** The ESP32 reliably reads both temperatures and
electrical measurements.

### Phase 5 --- Firmware development

Suggested firmware tasks:

1.  Initialize serial debugging.
2.  Initialize SPI and MAX6675 interfaces.
3.  Initialize I2C and INA219.
4.  Initialize OLED if present.
5.  Read hot-side temperature.
6.  Read cold-side temperature.
7.  Calculate temperature difference.
8.  Read voltage and current.
9.  Calculate power.
10. Validate readings.
11. Add timestamps or sequence numbers.
12. Connect to Wi-Fi.
13. Upload data to Firebase.
14. Recover from temporary network failure.
15. Display sensor status and errors.

### Phase 6 --- Cloud and dashboard

-   Create the Firebase project/database.
-   Configure authentication and database security rules.
-   Define the data paths.
-   Connect the web application to Firebase.
-   Show current measurements.
-   Add time-series charts.
-   Show connection status.
-   Clearly label measured and calculated data.
-   Test dashboard updates with real sensor readings.

### Phase 7 --- Integrated demonstration

-   Start the ESP32 and dashboard.
-   Confirm sensors are online.
-   Start the controlled heater.
-   Show the changing hot-side and cold-side temperatures.
-   Show the temperature difference.
-   Show measured TEG voltage/current.
-   Connect the safe electrical load.
-   Show generated power and trends on the laptop.
-   Explain the role of Firebase and ESP32.
-   Explain the difference between gross TEG output and any system-level
    net energy.

------------------------------------------------------------------------

## 13. Testing and Validation Plan

### 13.1 Sensor tests

  -----------------------------------------------------------------------
  Test                                Expected check
  ----------------------------------- -----------------------------------
  Hot-side thermocouple               Responds plausibly to controlled
                                      heating

  Cold-side thermocouple              Responds plausibly to heat
                                      sink/cooling

  Temperature difference              Matches subtraction of the two
                                      readings

  INA219 voltage                      Agrees reasonably with independent
                                      meter

  INA219 current                      Agrees reasonably with a suitable
                                      reference measurement

  OLED                                Displays current valid values

  ESP32 Wi-Fi                         Connects and recovers from
                                      disconnection

  Firebase                            Receives timestamped readings

  Dashboard                           Updates and plots the correct
                                      fields
  -----------------------------------------------------------------------

### 13.2 Energy tests

Record the following for each test:

-   TEG model and quantity.
-   Hot-side temperature.
-   Cold-side temperature.
-   Temperature difference.
-   Open-circuit voltage, if measured safely.
-   Loaded voltage.
-   Load resistance/type.
-   Current.
-   Calculated power.
-   Test duration.
-   Heater power consumption.
-   Fan power consumption.
-   Ambient temperature.
-   Notes about mounting and thermal contact.

### 13.3 Gross and net energy

The TEG's electrical output is not automatically the net energy benefit
of the whole prototype.

If the heater and cooling fan consume electricity, record their
consumption separately.

A system-level energy comparison should distinguish:

-   Gross TEG electrical output.
-   Heater electrical input.
-   Fan electrical input.
-   Other auxiliary power.
-   Net electrical balance.

For a hackathon bench demonstration, the heater is a controlled heat
simulator. It does not prove that the complete setup saves energy when
powered by electricity. The industrial application concept is recovery
of heat that would otherwise be wasted.

### 13.4 Acceptance criteria

The prototype is ready for demonstration when:

-   The TEG assembly is mechanically stable.
-   Temperatures can be read reliably.
-   Electrical output is measured independently and through the sensor
    circuit.
-   A suitable load operates if output is sufficient.
-   ESP32 uploads valid readings.
-   Dashboard values match the underlying readings.
-   Sensor/network failures are visibly handled.
-   All results are described honestly as measured, calculated, or
    simulated.

Do not define a guaranteed voltage, current, or power threshold until
the exact TEG module and thermal design have been tested.

------------------------------------------------------------------------

## 14. Safety Requirements

### Thermal safety

-   Use a controlled heating plate with suitable independent thermal
    protection.
-   Never exceed the manufacturer's TEG temperature limits.
-   Use stable mounting and suitable thermal interfaces.
-   Keep hands, cables, and plastic parts away from hot surfaces.
-   Allow the assembly to cool before handling.
-   Use heat-resistant gloves and suitable eye protection.
-   Do not use uncontrolled open flame.

### Electrical safety

-   Keep low-voltage ESP32 electronics away from the heater and hot
    metal.
-   Power the ESP32 from a suitable regulated supply.
-   Never connect raw TEG output directly to an ESP32 power pin.
-   Use fuses and correctly rated wires/connectors.
-   Check polarity before energizing.
-   Avoid exposed conductive connections.
-   Do not exceed INA219, converter, wire, or load ratings.
-   Do not work on the circuit while it is powered unless the test
    procedure requires it and appropriate precautions are in place.

### Chemical/process safety

The current CO₂ module is a sensing and simulation demonstrator. Do not
build an improvised high-pressure hydrogen/methanol synthesis system.
Actual methanol synthesis requires specialist process engineering,
certified equipment, appropriate gas detection, pressure controls,
hazardous-area considerations, and trained supervision.

------------------------------------------------------------------------

## 15. Known Limitations and Technical Decisions

1.  **Methanol is not physically produced in the current plan.** The CO₂
    module is monitoring plus AI/Digital Twin simulation.
2.  **The Struvite module has been removed.** It is not part of the
    current build.
3.  **TEG output is not fixed.** It depends on module specifications,
    temperature difference, thermal contact, cooling, and load.
4.  **A heating plate is a simulation source.** It demonstrates the
    conversion principle but does not prove recovery from an operating
    industrial plant.
5.  **A cooling fan consumes energy.** Measure it separately if
    calculating net energy.
6.  **INA219 has measurement limits.** Verify the circuit against the
    exact board and shunt specifications.
7.  **A boost converter may not start at very low input voltage.**
    Select a suitable energy-harvesting or DC-DC solution based on
    measured output.
8.  **Two TEG modules need correct configuration.** Test each
    individually before series/parallel use.
9.  **Sensor readings require validation.** A dashboard alone does not
    prove accuracy.
10. **AI outputs need transparent assumptions.** Do not label model
    estimates as measured facts.

------------------------------------------------------------------------

## 16. Future Enhancements

These are possible extensions, not confirmed current-build requirements:

-   Add a better energy-harvesting power-management circuit.
-   Add data logging to local storage during Wi-Fi outages.
-   Add calibration and sensor-health screens.
-   Add automated alerts for temperature limits and sensor faults.
-   Add AI analysis of temperature/output relationships.
-   Add a Digital Twin that compares operating scenarios.
-   Add a thermal-efficiency or energy-balance model using measured
    heater/fan input and TEG output.
-   Test multiple TEG configurations.
-   Use a real industrial waste-heat source only after site-specific
    engineering and safety review.
-   Expand the broader waste-to-value platform to other conversion
    pathways in future project phases.

------------------------------------------------------------------------

## 17. Suggested Repository Structure

``` text
industrial-waste-to-value/
│
├── README.md
│
├── docs/
│   ├── project-overview.md
│   ├── system-architecture.md
│   ├── bill-of-materials.md
│   ├── safety-and-testing.md
│   ├── dashboard-specification.md
│   └── presentation-notes.md
│
├── hardware/
│   ├── co2-monitoring/
│   │   ├── component-list.md
│   │   ├── wiring-notes.md
│   │   └── photos/
│   │
│   └── waste-heat-teg/
│       ├── component-list.md
│       ├── wiring-notes.md
│       ├── test-results/
│       └── photos/
│
├── firmware/
│   ├── co2-monitoring/
│   │   └── [ESP32 firmware]
│   │
│   └── waste-heat-teg/
│       └── [ESP32 firmware]
│
├── dashboard/
│   ├── [web application source]
│   └── README.md
│
├── simulation/
│   └── methanol-feasibility/
│       ├── assumptions.md
│       └── [simulation source]
│
├── data/
│   ├── sample-measurements/
│   └── test-logs/
│
└── assets/
    ├── architecture-diagrams/
    ├── prototype-images/
    └── presentation-images/
```

This is a suggested structure. It should be adapted to the team's actual
repository and framework.

------------------------------------------------------------------------

## 18. Project Deliverables

### Physical deliverables

-   CO₂ monitoring electronics prototype.
-   Waste-heat TEG electricity-generation prototype.
-   Sensor wiring and mounting.
-   Demonstrable electrical load, subject to measured output.
-   Photographs and short demonstration video.

### Software deliverables

-   ESP32 firmware for each module.
-   Cloud database structure and security configuration.
-   Web dashboard.
-   Live data charts and status indicators.
-   Digital Twin / methanol feasibility simulation.
-   Test logs and measurement records.

### Documentation deliverables

-   Final bill of materials.
-   Component datasheets.
-   Wiring diagrams.
-   Safety checklist.
-   Testing and validation report.
-   Budget and purchase receipts.
-   PPT presentation.
-   README and setup instructions.

------------------------------------------------------------------------

## 19. Team Checklist

### Scope and planning

-   [ ] Confirm the two-module scope.
-   [ ] Keep Struvite out of the current build.
-   [ ] Confirm CO₂ module is monitoring/simulation only.
-   [ ] Select exact TEG model.
-   [ ] Obtain component datasheets.
-   [ ] Finalize the bill of materials.
-   [ ] Confirm final budget.

### Purchasing

-   [ ] ESP32 boards.
-   [ ] CO₂ sensor.
-   [ ] Temperature sensors.
-   [ ] Generator-rated TEG modules.
-   [ ] MAX6675 modules.
-   [ ] INA219.
-   [ ] Heat sinks and fan.
-   [ ] Controlled heating plate.
-   [ ] DC-DC converter, if suitable.
-   [ ] Display and wiring.
-   [ ] Mounting hardware.
-   [ ] Thermal and electrical protection.
-   [ ] Multimeter and tools.

### Hardware

-   [ ] Assemble TEG thermal stack.
-   [ ] Confirm mechanical pressure and thermal contact.
-   [ ] Attach hot-side thermocouple.
-   [ ] Attach cold-side thermocouple.
-   [ ] Connect MAX6675 modules.
-   [ ] Connect INA219.
-   [ ] Connect ESP32.
-   [ ] Verify power and signal wiring.
-   [ ] Test TEG output independently.
-   [ ] Test the electrical load.

### Firmware and cloud

-   [ ] Read both temperatures.
-   [ ] Read voltage and current.
-   [ ] Calculate temperature difference.
-   [ ] Calculate electrical power.
-   [ ] Validate sensor errors.
-   [ ] Connect to Wi-Fi.
-   [ ] Upload data to Firebase.
-   [ ] Handle network failure.
-   [ ] Verify dashboard values.

### Final demonstration

-   [ ] Show heat input.
-   [ ] Show hot/cold temperature difference.
-   [ ] Show actual measured electrical output.
-   [ ] Demonstrate the load if output permits.
-   [ ] Show live IoT dashboard.
-   [ ] Explain the CO₂ simulation honestly.
-   [ ] Distinguish measured, calculated, and simulated data.
-   [ ] Present limitations and future scope.

------------------------------------------------------------------------

## 20. Glossary

  -----------------------------------------------------------------------
  Term                                Meaning
  ----------------------------------- -----------------------------------
  ESP32                               Wi-Fi/Bluetooth-capable
                                      microcontroller used for sensor
                                      acquisition and connectivity

  TEG                                 Thermoelectric generator; converts
                                      a temperature difference into
                                      electrical output

  Seebeck effect                      Voltage generation associated with
                                      a temperature difference across a
                                      thermoelectric material

  K-type thermocouple                 Temperature sensor commonly used
                                      over a broad temperature range

  MAX6675                             Digital interface/converter for a
                                      K-type thermocouple

  INA219                              I2C voltage and current monitoring
                                      sensor

  I2C                                 Two-wire serial communication bus

  SPI                                 Serial Peripheral Interface
                                      communication bus

  NDIR                                Non-dispersive infrared gas-sensing
                                      technique

  MH-Z19B                             NDIR CO₂ sensor

  DS18B20                             Digital temperature sensor

  Firebase                            Cloud platform/database proposed
                                      for storing and serving prototype
                                      readings

  Digital Twin                        Digital representation used to
                                      model or simulate a physical
                                      process

  ΔT                                  Temperature difference between hot
                                      and cold sides

  DC-DC converter                     Circuit that converts one DC
                                      voltage level to another

  Gross output                        Electrical energy produced by the
                                      TEG before auxiliary consumption is
                                      deducted

  Net output                          Output after accounting for
                                      relevant auxiliary energy
                                      consumption
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## Final Project Summary

The current project plan consists of two physical/digital demonstration
modules under a broader AI-powered industrial waste-to-value platform:

1.  **CO₂ monitoring and AI-based methanol conversion feasibility
    simulation:** Uses an ESP32 and CO₂ sensor to collect data and
    present a digital process representation. It does not physically
    synthesize methanol.
2.  **Industrial waste heat to electricity:** Uses a generator-rated
    TEG, controlled heat input, hot/cold thermocouples, MAX6675
    interfaces, INA219 measurement, ESP32, cloud connectivity, and a
    laptop dashboard to demonstrate and monitor real electrical
    generation.

The phosphorus-rich wastewater-to-struvite module is excluded from the
current build.

The project's technical credibility depends on safe construction,
correct component selection, measured results, transparent assumptions,
and a clear distinction between physical conversion, sensor
measurements, calculations, and simulation.

**Project principle:** Measure what is real, calculate what can be
derived, and label what is simulated.
