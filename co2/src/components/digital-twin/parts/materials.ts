/**
 * Shared physically-based material presets for the digital-twin plant kit.
 * Keeping these in one place makes every scene read as the same plant build:
 * painted carbon steel, stainless process lines, concrete pads, grating, etc.
 */

export const COLORS = {
  background: '#0C1014',
  concrete: '#262B31',
  concreteEdge: '#1A1E23',
  carbonSteel: '#48535C',
  carbonSteelDark: '#2E363D',
  stainless: '#A7B2BA',
  stainlessDark: '#77848D',
  paintedGreen: '#2F5B4C',
  paintedBlue: '#2F4E66',
  paintedTan: '#7A6248',
  insulation: '#C7CCD0',
  copper: '#B87333',
  yellow: '#D9A521',
  safetyRed: '#B5453F',
  grating: '#20262C',
  rubber: '#121518',
} as const;

export const MAT = {
  concrete: {
    color: COLORS.concrete,
    roughness: 0.94,
    metalness: 0.03,
  },
  concreteEdge: {
    color: COLORS.concreteEdge,
    roughness: 0.9,
    metalness: 0.04,
  },
  carbonSteel: {
    color: COLORS.carbonSteel,
    metalness: 0.82,
    roughness: 0.38,
    envMapIntensity: 1.1,
  },
  carbonSteelDark: {
    color: COLORS.carbonSteelDark,
    metalness: 0.78,
    roughness: 0.46,
    envMapIntensity: 0.95,
  },
  stainless: {
    color: COLORS.stainless,
    metalness: 0.96,
    roughness: 0.22,
    envMapIntensity: 1.35,
  },
  stainlessDark: {
    color: COLORS.stainlessDark,
    metalness: 0.9,
    roughness: 0.3,
    envMapIntensity: 1.15,
  },
  paintedGreen: {
    color: COLORS.paintedGreen,
    metalness: 0.55,
    roughness: 0.42,
    envMapIntensity: 0.95,
  },
  paintedBlue: {
    color: COLORS.paintedBlue,
    metalness: 0.55,
    roughness: 0.42,
    envMapIntensity: 0.95,
  },
  insulation: {
    color: COLORS.insulation,
    metalness: 0.35,
    roughness: 0.62,
    envMapIntensity: 0.8,
  },
  copper: {
    color: COLORS.copper,
    metalness: 0.92,
    roughness: 0.28,
    envMapIntensity: 1.2,
  },
  grating: {
    color: COLORS.grating,
    metalness: 0.72,
    roughness: 0.55,
  },
  rubber: {
    color: COLORS.rubber,
    metalness: 0.05,
    roughness: 0.92,
  },
  safetyYellow: {
    color: COLORS.yellow,
    metalness: 0.35,
    roughness: 0.55,
  },
  safetyRed: {
    color: COLORS.safetyRed,
    metalness: 0.35,
    roughness: 0.5,
  },
} as const;

export function equipmentAccent(active: boolean, emergency: boolean, accent: string): string {
  if (emergency) return COLORS.safetyRed;
  return active ? accent : COLORS.stainlessDark;
}

export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function lerpColor(from: string, to: string, t: number): string {
  const a = parseInt(from.replace('#', ''), 16);
  const b = parseInt(to.replace('#', ''), 16);
  const ar = (a >> 16) & 255;
  const ag = (a >> 8) & 255;
  const ab = a & 255;
  const br = (b >> 16) & 255;
  const bg = (b >> 8) & 255;
  const bb = b & 255;
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bl = Math.round(ab + (bb - ab) * t);
  return `#${((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1)}`;
}
