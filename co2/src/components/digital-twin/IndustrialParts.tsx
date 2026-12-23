'use client';

/**
 * Shared industrial equipment kit for every digital-twin scene.
 *
 * The implementation lives in ./parts so scenes can import from one stable
 * entry point while the kit itself stays split by discipline:
 *   parts/materials  – PBR material presets and colour helpers
 *   parts/core       – lighting, civil, structure, platforms, racks
 *   parts/piping     – pipe runs, valves, pumps, exchangers, compressors
 *   parts/instruments– tags, gauges, level glasses, local panels
 *   parts/vessels    – columns, reactors, silos, spheres, separators
 *   parts/machines   – conveyors, crushers, kilns, autoclaves, PBRs, etc.
 */

export {
  COLORS,
  MAT,
  equipmentAccent,
  clamp01,
  lerpColor,
} from './parts/materials';

export {
  IndustrialLighting,
  IndustrialFloor,
  SteelFrame,
  Platform,
  Ladder,
  PipeRack,
  Foundation,
  StatusBeacon,
  HazardStripe,
  ControlCabinet,
  TaglessPlate,
} from './parts/core';

export {
  IndustrialPipe,
  ControlValve,
  CentrifugalPump,
  HeatExchanger,
  Compressor,
} from './parts/piping';

export {
  EquipmentTag,
  AnalogGauge,
  LevelGauge,
  InstrumentPanel,
  HmiScreen,
} from './parts/instruments';

export {
  PressureVessel,
  ScrubberColumn,
  AgitatedReactor,
  CycloneSeparator,
  IndustrialSilo,
  StorageSphere,
} from './parts/vessels';

export {
  ConveyorSystem,
  JawCrusher,
  VibratingScreen,
  RotaryKiln,
  Autoclave,
  ElectrolyzerStack,
  PhotobioreactorArray,
  Centrifuge,
  PalletStack,
  ThermoelectricModule,
} from './parts/machines';
