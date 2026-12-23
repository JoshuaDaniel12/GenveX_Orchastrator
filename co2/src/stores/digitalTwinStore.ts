import { create } from 'zustand';

export type ProcessState =
  | 'idle'
  | 'pre-processing'
  | 'running'
  | 'completed'
  | 'paused'
  | 'error'
  | 'emergency_stop';

interface DigitalTwinState {
  isRunning: boolean;
  isPaused: boolean;
  speed: number; // 0.5, 1, 2, 4
  selectedEquipment: string | null;
  processState: ProcessState;
  outputScenario: string; // for Energy/Aluminum product selection
  wasteQuantity: number;
  productQuantity: number;
  conversionProgress: number; // 0-100
  temperatureC: number;
  pressureBar: number;
  flowRateLpm: number;
  /** Live benchmark readings for the active process, keyed by instrument id. */
  telemetry: Record<string, number>;
  telemetryUpdatedAt: number | null;

  // Actions
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  setSpeed: (speed: number) => void;
  selectEquipment: (id: string | null) => void;
  setProcessState: (state: ProcessState) => void;
  setOutputScenario: (scenario: string) => void;
  setWasteQuantity: (qty: number) => void;
  setProductQuantity: (qty: number) => void;
  setConversionProgress: (progress: number) => void;
  setTelemetry: (telemetry: Record<string, number>) => void;
}

export const useDigitalTwinStore = create<DigitalTwinState>((set) => ({
  isRunning: false,
  isPaused: false,
  speed: 1,
  selectedEquipment: null,
  processState: 'idle',
  outputScenario: 'default',
  wasteQuantity: 0,
  productQuantity: 0,
  conversionProgress: 0,
  temperatureC: 24.5,
  pressureBar: 1.0,
  flowRateLpm: 0,
  telemetry: {},
  telemetryUpdatedAt: null,

  start: () =>
    set({ isRunning: true, isPaused: false, processState: 'running' }),

  pause: () =>
    set({ isPaused: true, processState: 'paused' }),

  resume: () =>
    set({ isPaused: false, processState: 'running' }),

  reset: () =>
    set({
      isRunning: false,
      isPaused: false,
      processState: 'idle',
      conversionProgress: 0,
      productQuantity: 0,
      selectedEquipment: null,
    }),

  setSpeed: (speed) => set({ speed }),

  selectEquipment: (id) => set({ selectedEquipment: id }),

  setProcessState: (processState) => set({ processState }),

  setOutputScenario: (scenario) => set({ outputScenario: scenario }),

  setWasteQuantity: (qty) => set({ wasteQuantity: qty }),

  setProductQuantity: (qty) => set({ productQuantity: qty }),

  setConversionProgress: (progress) => set({ conversionProgress: progress }),

  setTelemetry: (telemetry) => set({ telemetry, telemetryUpdatedAt: Date.now() }),
}));
