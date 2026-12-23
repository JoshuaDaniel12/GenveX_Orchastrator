import type { IndustryKey } from '@/types/industry';

export type InstrumentKind =
  | 'temperature'
  | 'pressure'
  | 'flow'
  | 'level'
  | 'ph'
  | 'load'
  | 'speed'
  | 'purity'
  | 'vibration'
  | 'power'
  | 'conversion'
  | 'moisture'
  | 'force'
  | 'humidity'
  | 'cycle'
  | 'ratio'
  | 'density'
  | 'production'
  | 'current';

export interface BenchmarkInstrument {
  id: string;
  label: string;
  unit: string;
  /** Dial / bar scale minimum. */
  min: number;
  /** Dial / bar scale maximum. */
  max: number;
  /** Lower bound of the normal operating envelope. */
  normalMin: number;
  /** Upper bound of the normal operating envelope. */
  normalMax: number;
  decimals?: number;
  color: string;
  kind: InstrumentKind;
  /** Reading when the plant is stopped. Defaults to 0 (or nominal for level/pH). */
  ambient?: number;
  /** Optional real Firebase sensor key under /iot/<industry>/<key>. */
  sensorKey?: string;
  /** Use the live CO₂ feed to modulate this reading. */
  co2Linked?: boolean;
}

export interface ProcessBenchmark {
  processId: string;
  industry: IndustryKey;
  title: string;
  tag: string;
  /** Referenced codes / industrial benchmark family. */
  standard: string;
  /** Nominal design throughput used in the HUD. */
  capacity: string;
  instruments: BenchmarkInstrument[];
}

const AMBIENT_TEMP = 24.5;
const AMBIENT_PRESS = 1.0;

export const PROCESS_BENCHMARKS: Record<string, ProcessBenchmark> = {
  mineral_carbonation: {
    processId: 'mineral_carbonation',
    industry: 'co2',
    title: 'Mineral Carbonation',
    tag: 'MC-100',
    standard: 'ASME BPVC Sec. VIII · EN 13445',
    capacity: '20–80 t CO₂/day',
    instruments: [
      { id: 'reactor_temp', label: 'Reactor Temp', unit: '°C', min: 0, max: 120, normalMin: 65, normalMax: 85, decimals: 1, color: '#D9954A', kind: 'temperature', ambient: AMBIENT_TEMP },
      { id: 'reactor_press', label: 'Reactor Press', unit: 'bar', min: 0, max: 8, normalMin: 2.5, normalMax: 5.0, decimals: 1, color: '#5CB896', kind: 'pressure', ambient: AMBIENT_PRESS },
      { id: 'slurry_flow', label: 'Slurry Flow', unit: 'm³/h', min: 0, max: 80, normalMin: 35, normalMax: 62, decimals: 0, color: '#5B8FB9', kind: 'flow' },
      { id: 'co2_feed', label: 'CO₂ Feed', unit: 'kg/h', min: 0, max: 1200, normalMin: 500, normalMax: 1000, decimals: 0, color: '#43D18B', kind: 'flow', co2Linked: true },
      { id: 'reactor_ph', label: 'Slurry pH', unit: 'pH', min: 6, max: 12, normalMin: 8.2, normalMax: 9.2, decimals: 2, color: '#8ED9A6', kind: 'ph', ambient: 9.4 },
      { id: 'conversion', label: 'CO₂ Conversion', unit: '%', min: 0, max: 100, normalMin: 80, normalMax: 90, decimals: 0, color: '#D9A521', kind: 'conversion' },
    ],
  },

  synthetic_methane: {
    processId: 'synthetic_methane',
    industry: 'co2',
    title: 'Synthetic Methane (Sabatier)',
    tag: 'SM-200',
    standard: 'ASME B31.3 · EN 13445',
    capacity: '15–60 MWh/day',
    instruments: [
      { id: 'reactor_temp', label: 'Reactor Temp', unit: '°C', min: 0, max: 500, normalMin: 350, normalMax: 420, decimals: 0, color: '#D9954A', kind: 'temperature', ambient: AMBIENT_TEMP },
      { id: 'reactor_press', label: 'Reactor Press', unit: 'bar', min: 0, max: 26, normalMin: 15, normalMax: 22, decimals: 1, color: '#5CB896', kind: 'pressure', ambient: AMBIENT_PRESS },
      { id: 'h2_co2_ratio', label: 'H₂:CO₂ Ratio', unit: ':1', min: 2, max: 6, normalMin: 3.9, normalMax: 4.1, decimals: 2, color: '#5B8FB9', kind: 'ratio' },
      { id: 'ch4_purity', label: 'CH₄ Purity', unit: '%', min: 80, max: 100, normalMin: 95, normalMax: 98, decimals: 1, color: '#43D18B', kind: 'purity' },
      { id: 'steam_flow', label: 'Steam Flow', unit: 'kg/h', min: 0, max: 3000, normalMin: 1800, normalMax: 2800, decimals: 0, color: '#8FA8B8', kind: 'flow' },
      { id: 'conversion', label: 'CO₂ Conversion', unit: '%', min: 0, max: 100, normalMin: 88, normalMax: 94, decimals: 0, color: '#D9A521', kind: 'conversion' },
    ],
  },

  e_methane: {
    processId: 'e_methane',
    industry: 'co2',
    title: 'E-Methane (Power-to-Gas)',
    tag: 'EM-300',
    standard: 'IEC 62282 · ASME B31.12',
    capacity: '5–25 t E-LNG/day',
    instruments: [
      { id: 'stack_load', label: 'Stack Load', unit: 'MW', min: 0, max: 6, normalMin: 3.2, normalMax: 4.8, decimals: 2, color: '#5B8FB9', kind: 'power' },
      { id: 'h2_purity', label: 'H₂ Purity', unit: '%', min: 98, max: 100, normalMin: 99.9, normalMax: 99.999, decimals: 3, color: '#43D18B', kind: 'purity' },
      { id: 'reactor_temp', label: 'Methanation Temp', unit: '°C', min: 0, max: 420, normalMin: 300, normalMax: 350, decimals: 0, color: '#D9954A', kind: 'temperature', ambient: AMBIENT_TEMP },
      { id: 'reactor_press', label: 'Synthesis Press', unit: 'bar', min: 0, max: 22, normalMin: 12, normalMax: 16, decimals: 1, color: '#5CB896', kind: 'pressure', ambient: AMBIENT_PRESS },
      { id: 'lng_temp', label: 'E-LNG Temp', unit: '°C', min: -175, max: -140, normalMin: -165, normalMax: -158, decimals: 1, color: '#6FC0E8', kind: 'temperature', ambient: AMBIENT_TEMP },
      { id: 'production', label: 'E-LNG Output', unit: 't/d', min: 0, max: 30, normalMin: 12, normalMax: 24, decimals: 1, color: '#D9A521', kind: 'production' },
    ],
  },

  carbon_cured_concrete: {
    processId: 'carbon_cured_concrete',
    industry: 'co2',
    title: 'Carbon-Cured Concrete',
    tag: 'CC-400',
    standard: 'ASTM C1201 · EN 13369',
    capacity: '100–300 t concrete/day',
    instruments: [
      { id: 'cure_press', label: 'Cure Pressure', unit: 'bar', min: 0, max: 3, normalMin: 0.8, normalMax: 2.0, decimals: 2, color: '#5CB896', kind: 'pressure', ambient: AMBIENT_PRESS },
      { id: 'cure_temp', label: 'Cure Temp', unit: '°C', min: 0, max: 90, normalMin: 45, normalMax: 65, decimals: 1, color: '#D9954A', kind: 'temperature', ambient: AMBIENT_TEMP },
      { id: 'humidity', label: 'Chamber RH', unit: '%', min: 0, max: 100, normalMin: 85, normalMax: 98, decimals: 0, color: '#6FC0E8', kind: 'humidity', ambient: 48 },
      { id: 'cycle_time', label: 'Cure Cycle', unit: 'h', min: 0, max: 6, normalMin: 2, normalMax: 4, decimals: 1, color: '#D9A521', kind: 'cycle' },
      { id: 'strength', label: '28-d Strength', unit: 'MPa', min: 0, max: 60, normalMin: 35, normalMax: 50, decimals: 1, color: '#43D18B', kind: 'load' },
      { id: 'co2_uptake', label: 'CO₂ Uptake', unit: '%', min: 0, max: 30, normalMin: 12, normalMax: 22, decimals: 1, color: '#8ED9A6', kind: 'conversion' },
    ],
  },

  microalgae_biomass: {
    processId: 'microalgae_biomass',
    industry: 'co2',
    title: 'Microalgae Biomass',
    tag: 'MB-500',
    standard: 'ASME BPE · ISO 14644',
    capacity: '5–15 t dry biomass/week',
    instruments: [
      { id: 'culture_ph', label: 'Culture pH', unit: 'pH', min: 5, max: 10, normalMin: 7.2, normalMax: 8.0, decimals: 2, color: '#8ED9A6', kind: 'ph', ambient: 7.6 },
      { id: 'culture_temp', label: 'Culture Temp', unit: '°C', min: 0, max: 45, normalMin: 24, normalMax: 30, decimals: 1, color: '#D9954A', kind: 'temperature', ambient: AMBIENT_TEMP },
      { id: 'co2_dissolved', label: 'Dissolved CO₂', unit: 'mg/L', min: 0, max: 60, normalMin: 25, normalMax: 50, decimals: 0, color: '#43D18B', kind: 'density', co2Linked: true },
      { id: 'biomass_density', label: 'Biomass Density', unit: 'g/L', min: 0, max: 3, normalMin: 1.2, normalMax: 2.5, decimals: 2, color: '#5CB896', kind: 'density' },
      { id: 'harvest_flow', label: 'Harvest Flow', unit: 'm³/h', min: 0, max: 20, normalMin: 8, normalMax: 16, decimals: 1, color: '#5B8FB9', kind: 'flow' },
      { id: 'dissolved_o2', label: 'Dissolved O₂', unit: 'mg/L', min: 0, max: 30, normalMin: 10, normalMax: 25, decimals: 1, color: '#6FC0E8', kind: 'density' },
    ],
  },

  slag_processing: {
    processId: 'slag_processing',
    industry: 'steel_iron',
    title: 'Slag Processing & Aggregates',
    tag: 'SP-600',
    standard: 'EN 12620 · ISO 10816-3',
    capacity: '100–500 t/day',
    instruments: [
      { id: 'crusher_load', label: 'Crusher Load', unit: '%', min: 0, max: 110, normalMin: 60, normalMax: 90, decimals: 0, color: '#5CB896', kind: 'load', sensorKey: 'crusher_load' },
      { id: 'throughput', label: 'Throughput', unit: 't/h', min: 0, max: 420, normalMin: 200, normalMax: 350, decimals: 0, color: '#43D18B', kind: 'flow', sensorKey: 'slag_level' },
      { id: 'screen_vibration', label: 'Screen Vibration', unit: 'mm/s', min: 0, max: 10, normalMin: 2.5, normalMax: 6.0, decimals: 1, color: '#D9954A', kind: 'vibration', sensorKey: 'screen_vibration' },
      { id: 'belt_speed', label: 'Belt Speed', unit: 'm/s', min: 0, max: 3, normalMin: 1.2, normalMax: 2.0, decimals: 2, color: '#5B8FB9', kind: 'speed', sensorKey: 'conveyor_speed' },
      { id: 'bearing_temp', label: 'Bearing Temp', unit: '°C', min: 0, max: 110, normalMin: 55, normalMax: 80, decimals: 1, color: '#D9954A', kind: 'temperature', ambient: AMBIENT_TEMP },
      { id: 'screen_eff', label: 'Screening Eff.', unit: '%', min: 0, max: 100, normalMin: 85, normalMax: 95, decimals: 0, color: '#D9A521', kind: 'conversion' },
    ],
  },

  ash_valorization: {
    processId: 'ash_valorization',
    industry: 'energy_thermal',
    title: 'Fly Ash Valorization',
    tag: 'AV-700',
    standard: 'ASTM C618 · EN 450-1',
    capacity: '50–200 t/day',
    instruments: [
      { id: 'ash_feed', label: 'Ash Feed', unit: 't/h', min: 0, max: 220, normalMin: 100, normalMax: 180, decimals: 0, color: '#C99A3B', kind: 'flow', sensorKey: 'ash_flow_rate' },
      { id: 'silo_level', label: 'Silo Level', unit: '%', min: 0, max: 100, normalMin: 30, normalMax: 85, decimals: 0, color: '#5CB896', kind: 'level', ambient: 72, sensorKey: 'silo_level' },
      { id: 'moisture', label: 'Mix Moisture', unit: '%', min: 0, max: 25, normalMin: 8, normalMax: 15, decimals: 1, color: '#5B8FB9', kind: 'moisture' },
      { id: 'mixer_speed', label: 'Mixer Speed', unit: 'rpm', min: 0, max: 70, normalMin: 35, normalMax: 55, decimals: 0, color: '#43D18B', kind: 'speed', sensorKey: 'mixer_speed' },
      { id: 'press_force', label: 'Press Force', unit: 'kN', min: 0, max: 420, normalMin: 250, normalMax: 380, decimals: 0, color: '#D9954A', kind: 'force' },
      { id: 'cure_temp', label: 'Cure Temp', unit: '°C', min: 0, max: 90, normalMin: 50, normalMax: 70, decimals: 1, color: '#D9954A', kind: 'temperature', ambient: AMBIENT_TEMP },
    ],
  },

  red_mud_processing: {
    processId: 'red_mud_processing',
    industry: 'aluminum',
    title: 'Red Mud Valorization',
    tag: 'RM-800',
    standard: 'EU 2008/98/EC · EN 12457',
    capacity: '30–100 t/day',
    instruments: [
      { id: 'neutral_ph', label: 'Neutralised pH', unit: 'pH', min: 4, max: 13, normalMin: 6.5, normalMax: 8.5, decimals: 2, color: '#8ED9A6', kind: 'ph', ambient: 10.8, sensorKey: 'ph_level' },
      { id: 'reactor_temp', label: 'Reactor Temp', unit: '°C', min: 0, max: 105, normalMin: 55, normalMax: 80, decimals: 1, color: '#D9954A', kind: 'temperature', ambient: AMBIENT_TEMP, sensorKey: 'reactor_temp' },
      { id: 'feed_rate', label: 'Mud Feed', unit: 't/h', min: 0, max: 70, normalMin: 30, normalMax: 55, decimals: 1, color: '#C97A4B', kind: 'flow', sensorKey: 'red_mud_level' },
      { id: 'mud_level', label: 'Thickener Level', unit: '%', min: 0, max: 100, normalMin: 35, normalMax: 80, decimals: 0, color: '#C99A3B', kind: 'level', ambient: 64, sensorKey: 'red_mud_level' },
      { id: 'line_press', label: 'Filter Press', unit: 'bar', min: 0, max: 9, normalMin: 3.5, normalMax: 6.5, decimals: 1, color: '#5CB896', kind: 'pressure', ambient: AMBIENT_PRESS },
      { id: 'neutral_eff', label: 'Neutralisation', unit: '%', min: 0, max: 100, normalMin: 85, normalMax: 97, decimals: 0, color: '#D9A521', kind: 'conversion' },
    ],
  },
};

export function getProcessBenchmark(processId: string | null | undefined): ProcessBenchmark | null {
  if (!processId) return null;
  return PROCESS_BENCHMARKS[processId] ?? null;
}

export interface TelemetryContext {
  active: boolean;
  co2Ppm: number | null;
  industrySensors: Record<string, Record<string, number>>;
  seconds: number;
  speed: number;
}

function phaseFor(id: string): number {
  let sum = 0;
  for (let i = 0; i < id.length; i++) sum += id.charCodeAt(i);
  return (sum % 97) / 97 * Math.PI * 2;
}

function normalNominal(inst: BenchmarkInstrument): number {
  return (inst.normalMin + inst.normalMax) / 2;
}

function pickRealSensor(
  benchmark: ProcessBenchmark,
  inst: BenchmarkInstrument,
  ctx: TelemetryContext
): number | null {
  if (!inst.sensorKey) return null;
  const industry = ctx.industrySensors[benchmark.industry];
  if (!industry) return null;
  const raw = industry[inst.sensorKey];
  return typeof raw === 'number' && Number.isFinite(raw) ? raw : null;
}

/**
 * Deterministic, physically plausible telemetry. Real Firebase readings win
 * whenever a matching sensor is online; otherwise the design envelope is used
 * with a small amount of deterministic process noise.
 */
export function computeProcessTelemetry(
  benchmark: ProcessBenchmark,
  ctx: TelemetryContext
): Record<string, number> {
  const values: Record<string, number> = {};
  const span = (inst: BenchmarkInstrument) => inst.max - inst.min;
  const nominal = normalNominal;
  const co2Ppm = ctx.co2Ppm;
  const co2Factor =
    co2Ppm === null || !Number.isFinite(co2Ppm)
      ? 0.82
      : Math.max(0.45, Math.min(1.12, 0.55 + (co2Ppm - 380) / 1250));
  const loadFactor = ctx.active ? 0.94 + Math.sin(ctx.seconds * 0.17) * 0.035 + Math.sin(ctx.seconds * 0.61 + 1.7) * 0.015 : 0;

  for (const inst of benchmark.instruments) {
    const phase = phaseFor(inst.id);
    const design = nominal(inst);
    const idle =
      inst.ambient !== undefined
        ? inst.ambient
        : inst.kind === 'level' || inst.kind === 'ph'
          ? design
          : inst.kind === 'temperature'
            ? AMBIENT_TEMP
            : inst.kind === 'pressure'
              ? AMBIENT_PRESS
              : 0;

    let value = idle;

    if (ctx.active) {
      const ripple =
        Math.sin(ctx.seconds * (0.24 + (phase % 0.2)) + phase) * span(inst) * 0.035 +
        Math.sin(ctx.seconds * 0.83 + phase * 2.1) * span(inst) * 0.012;

      if (inst.kind === 'ph') {
        value = design + ripple * 0.12;
      } else if (inst.kind === 'level') {
        value = design + Math.sin(ctx.seconds * 0.07 + phase) * span(inst) * 0.06;
      } else if (inst.kind === 'temperature') {
        value = design + ripple * 0.9 + (inst.id === 'lng_temp' ? Math.sin(ctx.seconds * 0.2) * 0.35 : 0);
      } else if (inst.kind === 'pressure') {
        value = design + ripple * 0.65;
      } else if (inst.kind === 'purity') {
        value = design + ripple * 0.12;
      } else if (inst.kind === 'ratio') {
        value = design + ripple * 0.05;
      } else {
        value = design * loadFactor + ripple;
      }

      if (inst.co2Linked) {
        value = design * co2Factor * (0.97 + Math.sin(ctx.seconds * 0.5 + phase) * 0.02);
      }

      const real = pickRealSensor(benchmark, inst, ctx);
      if (real !== null) {
        // Some plant tags are reported as percentages or engineering units;
        // accept the real value directly when it is inside a sane multiplier.
        if (real >= inst.min && real <= inst.max * 1.5) value = real;
        else if (real >= 0 && real <= 100 && inst.kind === 'level') value = real;
      }
    }

    values[inst.id] = Math.max(inst.min, Math.min(inst.max, value));
  }

  return values;
}

export type AlarmLevel = 'normal' | 'high' | 'low' | 'critical';

export function alarmFor(inst: BenchmarkInstrument, value: number | undefined): AlarmLevel {
  if (value === undefined) return 'normal';
  const span = inst.max - inst.min || 1;
  const highCritical = inst.normalMax + span * 0.12;
  const lowCritical = inst.normalMin - span * 0.12;
  if (value > highCritical || value < lowCritical) return 'critical';
  if (value > inst.normalMax || value < inst.normalMin) return 'high';
  return 'normal';
}

export const PROCESS_INDUSTRY: Record<string, IndustryKey> = Object.fromEntries(
  Object.values(PROCESS_BENCHMARKS).map((b) => [b.processId, b.industry])
);
