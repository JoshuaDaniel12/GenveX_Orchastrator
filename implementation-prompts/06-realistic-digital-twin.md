# Change Point 6 — Realistic Industrial Digital Twin Simulation

## Prompt

Replace the generic 3D geometry in the digital twin scenes with realistic industrial-standard visualizations that follow industrial standards and benchmarks.

### Requirements
The CO2 mineral carbonation reactor (and all other industry scenes) should look like real industrial equipment:
- Proper piping, vessels, valves, pumps, gauges, conveyor systems
- Accurate material flow visualization
- Realistic lighting and physically-based rendering
- Industrial benchmarks: temperature, pressure, flow rate gauges
- Equipment that responds to real IoT data from Firebase
- Each scene should reflect its specific industry process (CO2 carbonation, steel slag processing, energy/thermal ash valorization, aluminum red mud processing)

## Files to Read

- `co2/src/components/digital-twin/scenes/CO2Scene.tsx` — main scene (341 lines), currently basic cylinders/boxes
- `co2/src/components/digital-twin/scenes/SteelScene.tsx`
- `co2/src/components/digital-twin/scenes/EnergyScene.tsx`
- `co2/src/components/digital-twin/scenes/AluminumScene.tsx`
- `co2/src/components/digital-twin/scenes/SyntheticMethaneScene.tsx`
- `co2/src/components/digital-twin/scenes/EMethaneScene.tsx`
- `co2/src/components/digital-twin/scenes/CarbonCuredConcreteScene.tsx`
- `co2/src/components/digital-twin/scenes/MicroalgaeBiomassScene.tsx`
- `co2/src/stores/digitalTwinStore.ts` — twin state machine (80 lines)
- `co2/src/app/dashboard/digital-twin/page.tsx` — digital twin page (345 lines)
- `co2/src/types/industry.ts` — industry/equipment types (lines 1-92)
- `co2/src/data/industries.ts` — industry definitions with equipment positions (lines 1-628)

## Files to Create / Modify

- All 8 scene files under `co2/src/components/digital-twin/scenes/`
- `co2/src/stores/digitalTwinStore.ts` — add industrial benchmark state if needed
- `co2/src/app/dashboard/digital-twin/page.tsx` — wire realistic sensor gauges/readouts

## Constraints

- Follow industrial standards and benchmarks
- Equipment must respond to real IoT data from Firebase
- Each industry scene should reflect its specific process
