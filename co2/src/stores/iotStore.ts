import { create } from 'zustand';
import { HeatToEnergyData, IoTState } from '@/types/iot';
import {
  subscribeToConnectionStatus,
  subscribeToConversions,
  subscribeToHeatToEnergy,
  subscribeToIndustrySensors,
  subscribeToIoT,
  subscribeToRevenue,
  subscribeToWasteStreams,
  writeCommand,
  writeEmergencyStop,
} from '@/lib/firebase/database';

interface IoTStoreState extends IoTState {
  /** Numeric per-industry sensor branches: /iot/steel, /iot/energy, /iot/aluminum. */
  industrySensors: Record<string, Record<string, number>>;
  /** Live thermoelectric telemetry from /heat_to_energy. */
  heatToEnergy: HeatToEnergyData;
  heatToEnergyHistory: Array<{ time: string; value: number; timestamp: number }>;
  // Actions
  startListening: (companyId?: string) => () => void;
  setConnected: (connected: boolean) => void;
  toggleApproval: () => Promise<void>;
  setApproval: (granted: boolean) => Promise<void>;
  togglePump: () => Promise<void>;
  toggleEmergencyStop: () => Promise<void>;
  writeCO2Ppm: (ppm: number) => Promise<void>;
}

export const useIoTStore = create<IoTStoreState>((set, get) => ({
  co2_ppm: null,
  approval: false,
  pump: false,
  emergencyStop: false,
  status: 'OFFLINE',
  devices: {},
  wasteStreams: {},
  conversions: {},
  revenue: {},
  isConnected: false,
  lastUpdated: null,
  connectionError: null,
  history: [],
  industrySensors: {},
  heatToEnergy: {
    temperature: 0,
    tec_voltage: 0,
    current_ma: 0,
    power_mw: 0,
    status: 'IDLE',
    led_on: false,
    last_updated: null,
  },
  heatToEnergyHistory: [],

  startListening: (companyId = 'default_company') => {
    set({ isConnected: false, connectionError: null });

    const unsubscribeConnection = subscribeToConnectionStatus((connected) => {
      set((state) => ({
        isConnected: state.connectionError ? false : connected,
      }));
    });

    const unsubscribeWaste = subscribeToWasteStreams(companyId, (data) => {
      set({ wasteStreams: (data as Record<string, Record<string, unknown>>) || {} });
    });

    const unsubscribeConversions = subscribeToConversions(companyId, (data) => {
      set({ conversions: (data as Record<string, Record<string, unknown>>) || {} });
    });

    const unsubscribeRevenue = subscribeToRevenue(companyId, (data) => {
      set({ revenue: (data as Record<string, Record<string, unknown>>) || {} });
    });

    const INDUSTRY_BRANCHES = ['steel', 'energy', 'aluminum'] as const;
    const unsubscribeIndustry = INDUSTRY_BRANCHES.map((branch) =>
      subscribeToIndustrySensors(branch, (sensors) => {
        set((state) => ({
          industrySensors: { ...state.industrySensors, [branch]: sensors },
        }));
      })
    );

    const unsubscribeIoT = subscribeToIoT((data) => {
      if (data.error) {
        set({
          co2_ppm: null,
          approval: false,
          pump: false,
          emergencyStop: false,
          status: 'ERROR',
          isConnected: false,
          connectionError: data.error,
        });
        return;
      }

      const currentHistory = get().history;
      let newHistory = currentHistory;

      if (data.co2_ppm !== null && typeof data.co2_ppm === 'number' && Number.isFinite(data.co2_ppm)) {
        const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        newHistory = [
          ...currentHistory.slice(-29),
          { time: timeStr, value: data.co2_ppm, timestamp: Date.now() },
        ];
      }

      set({
        co2_ppm: data.co2_ppm,
        approval: data.approval,
        pump: data.pump,
        emergencyStop: data.emergencyStop,
        status: data.status,
        isConnected: true,
        lastUpdated: Date.now(),
        connectionError: null,
        history: newHistory,
      });
    });

    const unsubscribeHeatToEnergy = subscribeToHeatToEnergy((data) => {
      if (data.error) return;

      const currentEnergyHistory = get().heatToEnergyHistory;
      const timeStr = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      const nextEnergyHistory = [
        ...currentEnergyHistory.slice(-14),
        { time: timeStr, value: data.power_mw, timestamp: Date.now() },
      ];

      set({
        heatToEnergy: {
          temperature: data.temperature,
          tec_voltage: data.tec_voltage,
          current_ma: data.current_ma,
          power_mw: data.power_mw,
          status: data.status,
          led_on: data.led_on,
          last_updated: data.last_updated,
        },
        heatToEnergyHistory: nextEnergyHistory,
      });
    });

    return () => {
      unsubscribeConnection();
      unsubscribeWaste();
      unsubscribeConversions();
      unsubscribeRevenue();
      unsubscribeIndustry.forEach((unsubscribe) => unsubscribe());
      unsubscribeIoT();
      unsubscribeHeatToEnergy();
      set({ isConnected: false });
    };
  },

  setConnected: (connected) => set({ isConnected: connected }),

  toggleApproval: async () => {
    const nextApproval = !get().approval;
    // Automatically turn pump ON when approval granted, and OFF when denied
    await writeCommand('approval', nextApproval);
    await writeCommand('pump', nextApproval);
  },

  setApproval: async (granted: boolean) => {
    await writeCommand('approval', granted);
    await writeCommand('pump', granted);
  },

  togglePump: async () => {
    const nextVal = !get().pump;
    await writeCommand('pump', nextVal);
  },

  toggleEmergencyStop: async () => {
    const nextVal = !get().emergencyStop;
    await writeEmergencyStop(nextVal);
    if (nextVal) {
      await writeCommand('pump', false);
      await writeCommand('approval', false);
    }
  },

  writeCO2Ppm: async (ppm: number) => {
    await writeCommand('co2_ppm', ppm);
  },
}));

