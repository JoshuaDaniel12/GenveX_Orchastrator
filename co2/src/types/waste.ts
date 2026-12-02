/* ---- Waste Stream Types ---- */

export interface WasteStreamRecord {
  id: string;
  companyId: string;
  industry: string;
  wasteType: string;
  quantity: number;
  unit: string;
  sourceProcess: string;
  currentTreatment: string;
  currentDisposalCost: number;
  disposalCostCurrency: string;
  potentialConversion: string;
  potentialProduct: string;
  status: 'active' | 'pending' | 'disposed' | 'processing';
  composition?: Record<string, number>;
  createdAt: number;
  updatedAt: number;
}

/* ---- Conversion Types ---- */

export interface ConversionRecord {
  id: string;
  companyId: string;
  industry: string;
  processId: string;
  processName: string;
  inputWaste: string;
  inputQuantity: number;
  inputUnit: string;
  outputProduct: string;
  outputQuantity: number;
  outputUnit: string;
  stages: ConversionStageRecord[];
  status: 'idle' | 'pre-processing' | 'running' | 'completed' | 'error' | 'emergency_stop';
  efficiency: number;
  throughput: number;
  throughputUnit: string;
  estimatedValue: number;
  valueCurrency: string;
  startedAt?: number;
  completedAt?: number;
  createdAt: number;
  updatedAt: number;
}

export interface ConversionStageRecord {
  id: string;
  name: string;
  status: 'pending' | 'active' | 'completed' | 'error';
  progress: number; // 0-100
  startedAt?: number;
  completedAt?: number;
}
