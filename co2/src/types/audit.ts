/* ---- Audit Log Types ---- */

export type AuditAction =
  | 'LOGIN'
  | 'LOGOUT'
  | 'USER_CREATE'
  | 'USER_DELETE'
  | 'ROLE_CHANGE'
  | 'DATA_IMPORT'
  | 'DEVICE_REGISTER'
  | 'DEVICE_REMOVE'
  | 'APPROVAL'
  | 'PUMP_COMMAND'
  | 'VALVE_COMMAND'
  | 'EMERGENCY_EVENT'
  | 'SETTINGS_CHANGE'
  | 'REPORT_GENERATE'
  | 'CONVERSION_START'
  | 'CONVERSION_STOP'
  | 'COMPLIANCE_UPDATE'
  | 'COMPANY_UPDATE';

export interface AuditLogEntry {
  id: string;
  userId: string;
  userEmail: string;
  action: AuditAction;
  details: string;
  companyId?: string;
  deviceId?: string;
  result: 'success' | 'failure' | 'warning';
  metadata?: Record<string, unknown>;
  timestamp: number;
  ipAddress?: string;
}
