/* ---- Revenue Types ---- */

export interface RevenueRecord {
  id: string;
  companyId: string;
  industry: string;
  period: string; // e.g. '2026-Q1', '2026-08'
  wasteDisposalCost: number;
  processingCost: number;
  productOutputValue: number;
  estimatedSavings: number;
  netEconomicBenefit: number;
  roi: number; // percentage
  paybackPeriodMonths: number;
  currency: string;
  isEstimated: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface RevenueCalculation {
  wasteInput: {
    quantity: number;
    unit: string;
    disposalCostPerUnit: number;
    totalDisposalCost: number;
  };
  processing: {
    costPerUnit: number;
    totalCost: number;
  };
  product: {
    outputQuantity: number;
    unit: string;
    valuePerUnit: number;
    totalValue: number;
  };
  economics: {
    potentialRevenue: number;
    avoidedDisposalCost: number;
    totalEconomicBenefit: number;
    netBenefit: number; // after processing cost
    roi: number;
    paybackPeriodMonths: number;
    currency: string;
    isEstimated: boolean;
  };
}

export interface EnvironmentalMetrics {
  wasteDivertedTonnes: number;
  co2AvoidedTonnes: number;
  materialRecoveredTonnes: number;
  productGeneratedTonnes: number;
  energyImpactMWh: number;
  landfillDiversionPercent: number;
  circularityRatePercent: number;
  isEstimated: boolean;
  period: string;
}
