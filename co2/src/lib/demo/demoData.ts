/* ---- Demo Data Generator ---- */

import { IndustryKey } from '@/types/industry';

interface DemoIoTData {
  co2_ppm: number;
  approval: boolean;
  pump: boolean;
  emergencyStop: boolean;
  status: string;
}

interface DemoKPIData {
  wasteInput: number;
  wasteInputUnit: string;
  conversionRate: number;
  productGenerated: number;
  productUnit: string;
  estimatedRevenue: number;
  wasteDiverted: number;
  environmentalImpact: number;
  devicesOnline: number;
  devicesTotal: number;
}

interface DemoChartPoint {
  time: string;
  value: number;
  label?: string;
}

export function generateDemoIoTData(): DemoIoTData {
  return {
    co2_ppm: 750 + Math.floor(Math.random() * 200),
    approval: true,
    pump: Math.random() > 0.3,
    emergencyStop: false,
    status: 'CONVERSION RUNNING',
  };
}

export function generateDemoKPIs(industry: IndustryKey): DemoKPIData {
  const configs: Record<IndustryKey, DemoKPIData> = {
    co2: {
      wasteInput: 842,
      wasteInputUnit: 'ppm',
      conversionRate: 87.3,
      productGenerated: 12.4,
      productUnit: 'tonnes',
      estimatedRevenue: 1860,
      wasteDiverted: 14.6,
      environmentalImpact: 14.6,
      devicesOnline: 3,
      devicesTotal: 4,
    },
    steel_iron: {
      wasteInput: 285,
      wasteInputUnit: 'tonnes/hr',
      conversionRate: 91.2,
      productGenerated: 260,
      productUnit: 'tonnes',
      estimatedRevenue: 6500,
      wasteDiverted: 260,
      environmentalImpact: 42.5,
      devicesOnline: 8,
      devicesTotal: 10,
    },
    energy_thermal: {
      wasteInput: 145,
      wasteInputUnit: 'tonnes/hr',
      conversionRate: 78.6,
      productGenerated: 114,
      productUnit: 'tonnes',
      estimatedRevenue: 9120,
      wasteDiverted: 114,
      environmentalImpact: 31.2,
      devicesOnline: 6,
      devicesTotal: 7,
    },
    aluminum: {
      wasteInput: 95,
      wasteInputUnit: 'tonnes/hr',
      conversionRate: 72.4,
      productGenerated: 68.8,
      productUnit: 'tonnes',
      estimatedRevenue: 8256,
      wasteDiverted: 68.8,
      environmentalImpact: 22.1,
      devicesOnline: 5,
      devicesTotal: 6,
    },
  };

  return configs[industry];
}

export function generateDemoTrendData(points: number = 24): DemoChartPoint[] {
  const data: DemoChartPoint[] = [];
  let value = 500 + Math.random() * 400;

  for (let i = 0; i < points; i++) {
    value += (Math.random() - 0.45) * 50;
    value = Math.max(200, Math.min(1200, value));
    data.push({
      time: `${String(i).padStart(2, '0')}:00`,
      value: Math.round(value * 10) / 10,
    });
  }

  return data;
}

export function generateDemoRevenueData(): DemoChartPoint[] {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
  return months.map((month) => ({
    time: month,
    value: Math.round((3000 + Math.random() * 7000) * 100) / 100,
    label: month,
  }));
}

export function generateDemoConversionData(): DemoChartPoint[] {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return days.map((day) => ({
    time: day,
    value: Math.round((60 + Math.random() * 35) * 10) / 10,
    label: day,
  }));
}
