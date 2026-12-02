import { create } from 'zustand';
import { IoTState } from '@/types/iot';
import { subscribeToConnectionStatus, subscribeToIoT, writeCommand, writeEmergencyStop } from '@/lib/firebase/database';

interface IoTStoreState extends IoTState {
  // Actions
  startListening: () => () => void;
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
  isConnected: false,
  lastUpdated: null,
  connectionError: null,
  history: [],

  startListening: () => {
    set({ isConnected: false, connectionError: null });

    const unsubscribeConnection = subscribeToConnectionStatus((connected) => {
      set((state) => ({
        isConnected: state.connectionError ? false : connected,
      }));
    });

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

    return () => {
      unsubscribeConnection();
      unsubscribeIoT();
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

