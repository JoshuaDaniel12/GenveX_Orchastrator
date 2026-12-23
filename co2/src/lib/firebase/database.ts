import {
  ref,
  onValue,
  set,
  push,
  update,
  query,
  orderByChild,
  limitToLast,
  off,
  DataSnapshot,
  Unsubscribe,
} from 'firebase/database';
import { getFirebaseDatabase } from './config';

type FirebaseCallback<T> = (data: T | null) => void;

/**
 * Subscribe to a Firebase Realtime Database path.
 * Returns an unsubscribe function.
 */
export function subscribeTo<T>(
  path: string,
  callback: FirebaseCallback<T>
): Unsubscribe {
  const db = getFirebaseDatabase();
  const dataRef = ref(db, path);
  
  const unsubscribe = onValue(
    dataRef,
    (snapshot: DataSnapshot) => {
      callback(snapshot.exists() ? (snapshot.val() as T) : null);
    },
    (error) => {
      console.error(`Firebase subscription error at ${path}:`, error);
      callback(null);
    }
  );
  
  return unsubscribe;
}

/**
 * Subscribe to Firebase Realtime Database connection state (.info/connected).
 * Returns an unsubscribe function.
 */
export function subscribeToConnectionStatus(
  callback: (connected: boolean) => void
): Unsubscribe {
  const db = getFirebaseDatabase();
  const connectedRef = ref(db, '.info/connected');

  return onValue(
    connectedRef,
    (snapshot) => {
      callback(snapshot.val() === true);
    },
    (error) => {
      console.error('Firebase connection status error:', error);
      callback(false);
    }
  );
}

/**
 * Subscribe to /heat_to_energy for the Energy / Thermal Command Center.
 * Fields: temperature, tec_voltage, current_ma, power_mw, status, led_on, last_updated
 */
export function subscribeToHeatToEnergy(
  callback: (data: {
    temperature: number;
    tec_voltage: number;
    current_ma: number;
    power_mw: number;
    status: string;
    led_on: boolean;
    last_updated: number | null;
    error?: string;
  }) => void
): Unsubscribe {
  const db = getFirebaseDatabase();
  const energyRef = ref(db, 'heat_to_energy');

  const toFinite = (val: unknown, fallback = 0): number => {
    if (val === undefined || val === null || val === '' || typeof val === 'boolean') return fallback;
    const n = Number(val);
    return Number.isFinite(n) ? n : fallback;
  };

  return onValue(
    energyRef,
    (snapshot) => {
      if (!snapshot.exists()) {
        callback({
          temperature: 0,
          tec_voltage: 0,
          current_ma: 0,
          power_mw: 0,
          status: 'IDLE',
          led_on: false,
          last_updated: null,
        });
        return;
      }

      const data = snapshot.val();
      if (!data || typeof data !== 'object') {
        callback({
          temperature: 0,
          tec_voltage: 0,
          current_ma: 0,
          power_mw: 0,
          status: 'IDLE',
          led_on: false,
          last_updated: null,
        });
        return;
      }

      const rawLed = data.led_on;
      const led_on = rawLed === true || rawLed === 'true' || rawLed === 1 || rawLed === '1';
      const rawStatus = data.status !== undefined && data.status !== null && String(data.status).trim() !== ''
        ? String(data.status).toUpperCase()
        : (led_on ? 'GENERATING' : 'IDLE');
      const lastUpdatedNum = toFinite(data.last_updated, 0);

      callback({
        temperature: toFinite(data?.temperature ?? data?.temp ?? data?.temperature_c, 0),
        tec_voltage: toFinite(data?.tec_voltage ?? data?.tecVoltage ?? data?.voltage_v ?? data?.voltage, 0),
        current_ma: toFinite(data.current_ma, 0),
        power_mw: toFinite(data?.power_mw ?? data?.power, 0),
        status: rawStatus,
        led_on,
        last_updated: lastUpdatedNum > 0 ? lastUpdatedNum : null,
      });
    },
    (error) => {
      console.error('Firebase /heat_to_energy subscription error:', error);
      callback({
        temperature: 0,
        tec_voltage: 0,
        current_ma: 0,
        power_mw: 0,
        status: 'IDLE',
        led_on: false,
        last_updated: null,
        error: error.message || 'Firebase subscription error',
      });
    }
  );
}

/**
 * Subscribe to the legacy IoT data structure (ESP32 compatible).
 * Paths: /iot/co2_ppm, /iot/approval, /iot/pump, /iot/emergencyStop, /iot/status
 */
export function subscribeToIoT(
  callback: (data: {
    co2_ppm: number | null;
    approval: boolean;
    pump: boolean;
    emergencyStop: boolean;
    status: string;
    error?: string;
  }) => void
): Unsubscribe {
  const db = getFirebaseDatabase();
  const iotRef = ref(db, 'iot');
  
  return onValue(
    iotRef,
    (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        if (!data || typeof data !== 'object') {
          callback({
            co2_ppm: null,
            approval: false,
            pump: false,
            emergencyStop: false,
            status: 'NO_DATA',
          });
          return;
        }
        
        // Robust co2_ppm parsing
        let parsedCO2: number | null = null;
        const rawCO2 = data.co2_ppm ?? data.co2 ?? data.CO2_ppm ?? data.CO2;
        if (rawCO2 !== undefined && rawCO2 !== null && rawCO2 !== '' && typeof rawCO2 !== 'boolean') {
          const num = Number(rawCO2);
          if (Number.isFinite(num)) parsedCO2 = num;
        }

        // Robust approval parsing
        const rawApproval = data.approval;
        const parsedApproval = rawApproval === true || rawApproval === 'true' || rawApproval === 1 || rawApproval === '1';

        // Robust pump parsing
        const rawPump = data.pump;
        const parsedPump = rawPump === true || rawPump === 'true' || rawPump === 1 || rawPump === '1' || String(rawPump).toUpperCase() === 'ON';

        // Robust emergencyStop parsing
        const rawEStop = data.emergencyStop ?? data.emergency_stop ?? data.estop;
        const parsedEStop = rawEStop === true || rawEStop === 'true' || rawEStop === 1 || rawEStop === '1';

        // Robust status parsing
        let parsedStatus = 'OFFLINE';
        if (data.status !== undefined && data.status !== null && String(data.status).trim() !== '') {
          parsedStatus = String(data.status).toUpperCase();
        } else if (parsedEStop) {
          parsedStatus = 'E-STOP';
        } else if (parsedPump) {
          parsedStatus = 'RUNNING';
        } else if (parsedCO2 !== null) {
          parsedStatus = 'STANDBY';
        }

        callback({
          co2_ppm: parsedCO2,
          approval: parsedApproval,
          pump: parsedPump,
          emergencyStop: parsedEStop,
          status: parsedStatus,
        });
      } else {
        callback({
          co2_ppm: null,
          approval: false,
          pump: false,
          emergencyStop: false,
          status: 'NO_DATA',
        });
      }
    },
    (error) => {
      console.error('Firebase IoT subscription error:', error);
      callback({
        co2_ppm: null,
        approval: false,
        pump: false,
        emergencyStop: false,
        status: 'ERROR',
        error: error.message || 'Firebase subscription error',
      });
    }
  );
}

function toNumericSensorMap(raw: unknown): Record<string, number> {
  if (!raw || typeof raw !== 'object') return {};
  const out: Record<string, number> = {};
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (value === null || value === undefined || value === '') continue;
    if (typeof value === 'object') {
      // Accept nested { value, unit, timestamp } sensor envelopes.
      const nested = (value as { value?: unknown }).value;
      const num = Number(nested);
      if (Number.isFinite(num)) out[key] = num;
      continue;
    }
    const num = Number(value);
    if (Number.isFinite(num)) out[key] = num;
    else if (value === true) out[key] = 1;
    else if (value === false) out[key] = 0;
  }
  return out;
}

/**
 * Subscribe to a per-industry IoT sensor branch such as /iot/steel.
 * Returns only numeric readings so scenes can bind gauges directly.
 */
export function subscribeToIndustrySensors(
  industry: string,
  callback: (data: Record<string, number>) => void
): Unsubscribe {
  return subscribeTo<Record<string, unknown>>(`iot/${industry}`, (data) => {
    callback(toNumericSensorMap(data));
  });
}

/**
 * Subscribe to IoT devices list.
 */
export function subscribeToDevices(
  callback: FirebaseCallback<Record<string, unknown>>
): Unsubscribe {
  return subscribeTo('iot/devices', callback);
}

/**
 * Subscribe to waste streams for a company.
 */
export function subscribeToWasteStreams(
  companyId: string,
  callback: FirebaseCallback<Record<string, unknown>>
): Unsubscribe {
  return subscribeTo(`industrialData/${companyId}/wasteStreams`, callback);
}

/**
 * Subscribe to conversion records for a company.
 */
export function subscribeToConversions(
  companyId: string,
  callback: FirebaseCallback<Record<string, unknown>>
): Unsubscribe {
  return subscribeTo(`conversions/${companyId}`, callback);
}

/**
 * Subscribe to revenue records for a company.
 */
export function subscribeToRevenue(
  companyId: string,
  callback: FirebaseCallback<Record<string, unknown>>
): Unsubscribe {
  return subscribeTo(`revenue/${companyId}`, callback);
}

/**
 * Write a value to a Firebase path.
 */
export async function writeTo(path: string, value: unknown): Promise<void> {
  const db = getFirebaseDatabase();
  const dataRef = ref(db, path);
  await set(dataRef, value);
}

/**
 * Write a command to the IoT system (pump, approval, etc.)
 * Safety: Commands go through Firebase → ESP32, not directly to hardware.
 */
export async function writeCommand(
  path: string,
  value: unknown
): Promise<void> {
  await writeTo(`iot/${path}`, value);
}

/**
 * Emergency Stop — highest priority command.
 * Can be triggered by any authenticated user.
 */
export async function writeEmergencyStop(active: boolean): Promise<void> {
  await writeTo('iot/emergencyStop', active);
}

/**
 * Push a new record to a Firebase list.
 * Returns the generated key.
 */
export async function pushTo(
  path: string,
  value: unknown
): Promise<string> {
  const db = getFirebaseDatabase();
  const listRef = ref(db, path);
  const newRef = push(listRef);
  await set(newRef, value);
  return newRef.key!;
}

/**
 * Update specific fields at a Firebase path.
 */
export async function updateAt(
  path: string,
  updates: Record<string, unknown>
): Promise<void> {
  const db = getFirebaseDatabase();
  const dataRef = ref(db, path);
  await update(dataRef, updates);
}

/**
 * Get recent records from a list, ordered by a child key.
 */
export function subscribeToRecent<T>(
  path: string,
  orderBy: string,
  limit: number,
  callback: FirebaseCallback<T[]>
): Unsubscribe {
  const db = getFirebaseDatabase();
  const dataRef = query(
    ref(db, path),
    orderByChild(orderBy),
    limitToLast(limit)
  );
  
  return onValue(
    dataRef,
    (snapshot) => {
      if (snapshot.exists()) {
        const items: T[] = [];
        snapshot.forEach((child) => {
          items.push({ id: child.key, ...child.val() } as T);
        });
        callback(items.reverse());
      } else {
        callback([]);
      }
    },
    () => callback(null)
  );
}
