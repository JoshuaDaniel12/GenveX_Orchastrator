/* ---- Compliance Types ---- */

export type ComplianceStatus = 'compliant' | 'at_risk' | 'non_compliant' | 'unknown';

export interface ComplianceRecord {
  id: string;
  jurisdiction: string;
  authority: string;
  regulation: string;
  requirementSummary: string;
  potentialPenalty?: string;
  penaltyCurrency?: string;
  effectiveDate?: string;
  lastVerified?: string;
  sourceUrl?: string;
  industryApplicable: string[];
  wasteTypeApplicable?: string[];
  status: ComplianceStatus;
  notes?: string;
}

export interface CompanyComplianceStatus {
  companyId: string;
  overallStatus: ComplianceStatus;
  records: ComplianceAssessment[];
  lastAssessed: number;
}

export interface ComplianceAssessment {
  regulationId: string;
  status: ComplianceStatus;
  notes: string;
  evidence?: string;
  assessedBy: string;
  assessedAt: number;
}

export interface ComplianceFilter {
  country?: string;
  region?: string;
  industry?: string;
  wasteType?: string;
  regulationType?: string;
  status?: ComplianceStatus;
}
