/* ---- IoT Types ---- */

export interface IoTSensorReading {
  value: number | boolean | string;
  unit?: string;
  timestamp?: number;
}

export interface IoTDeviceData {
  id: string;
  name: string;
  type: 'esp32' | 'plc' | 'gateway' | 'sensor';
  industry: string;
  factoryId?: string;
  plantId?: string;
  productionLine?: string;
  processId?: string;
  status: 'online' | 'offline' | 'error' | 'maintenance';
  lastSeen: number;
  firmwareVersion?: string;
  connectionType?: 'wifi' | 'ethernet' | 'lora' | 'cellular';
  batteryLevel?: number;
  sensors: Record<string, IoTSensorReading>;
}

export interface IoTLegacyData {
  co2_ppm: number | null;
  approval: boolean;
  pump: boolean;
  emergencyStop: boolean;
  status: string;
}

export interface HeatToEnergyData {
  temperature: number;
  tec_voltage: number;
  current_ma: number;
  power_mw: number;
  status: string;
  led_on: boolean;
  last_updated: number | null;
}

export interface IoTState extends IoTLegacyData {
  devices: Record<string, IoTDeviceData>;
  wasteStreams: Record<string, Record<string, unknown>>;
  conversions: Record<string, Record<string, unknown>>;
  revenue: Record<string, Record<string, unknown>>;
  isConnected: boolean;
  lastUpdated: number | null;
  connectionError: string | null;
  history: Array<{ time: string; value: number; timestamp: number }>;
}
