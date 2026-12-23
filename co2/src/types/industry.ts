/* ---- Industry Types ---- */

export type IndustryKey = 'co2' | 'steel_iron' | 'energy_thermal' | 'aluminum' | 'thermoelectric';

export interface WasteStream {
  id: string;
  name: string;
  description: string;
  unit: string;
  typicalComposition?: string[];
  hazardLevel: 'low' | 'medium' | 'high';
}

export interface Product {
  id: string;
  name: string;
  description: string;
  unit: string;
  baseValuePerUnit: number; // in USD
  applications: string[];
}

export interface ConversionStage {
  id: string;
  name: string;
  description: string;
  equipmentRequired: string[];
  duration?: string;
  energyInput?: string;
}

export interface ConversionProcess {
  id: string;
  name: string;
  description: string;
  inputWaste: string;
  outputProduct: string;
  stages: ConversionStage[];
  typicalEfficiency: number; // percentage
  typicalThroughput: string;
}

export interface KPIDefinition {
  id: string;
  label: string;
  unit: string;
  icon: string;
  accentColor?: string;
  isEstimated?: boolean;
  source?: 'iot' | 'calculated' | 'imported';
}

export interface EquipmentDefinition {
  id: string;
  name: string;
  type: string;
  description: string;
  sensors?: string[];
  position?: [number, number, number];
}

export interface StandardReference {
  id: string;
  name: string;
  authority: string;
  jurisdiction: string;
  description: string;
  sourceUrl?: string;
  effectiveDate?: string;
  lastVerified?: string;
}

export interface IndustryDefinition {
  key: IndustryKey;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  accentColor: string;
  accentColorDim: string;
  wasteStreams: WasteStream[];
  valuableProducts: Product[];
  conversionProcesses: ConversionProcess[];
  kpis: KPIDefinition[];
  equipment: EquipmentDefinition[];
  standards: StandardReference[];
  iotPaths: Record<string, string>;
}

export interface IndustryConfig {
  industries: Record<IndustryKey, IndustryDefinition>;
}
