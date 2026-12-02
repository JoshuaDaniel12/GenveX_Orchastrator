/* ---- User Types ---- */

export type UserRole = 'super_admin' | 'admin' | 'manager';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  companyId: string | null;
  industry: string | null;
  permissions: string[];
  createdAt: number;
  lastLogin: number;
  photoURL?: string;
}

export interface CompanyProfile {
  id: string;
  name: string;
  logo?: string;
  industry: string;
  plantLocations: PlantLocation[];
  country: string;
  region: string;
  currency: CurrencyKey;
  contactEmail: string;
  contactPhone?: string;
  productionCapacity?: string;
  createdAt: number;
  updatedAt: number;
}

export interface PlantLocation {
  id: string;
  name: string;
  address: string;
  country: string;
  region: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export type CurrencyKey = 'USD' | 'EUR' | 'INR';

/* ---- Permission definitions ---- */
export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  super_admin: [
    'manage_all_companies',
    'manage_all_users',
    'create_delete_organizations',
    'manage_industries',
    'manage_iot_devices',
    'view_all_dashboards',
    'configure_conversions',
    'manage_compliance',
    'manage_currency',
    'manage_ai_config',
    'view_global_analytics',
    'manage_system_settings',
    'generate_reports',
    'import_data',
    'manage_audit_log',
  ],
  admin: [
    'manage_company',
    'manage_company_users',
    'manage_managers',
    'import_data',
    'view_company_dashboard',
    'manage_iot_devices',
    'configure_conversions',
    'view_revenue',
    'view_compliance',
    'generate_reports',
  ],
  manager: [
    'view_operational_dashboard',
    'monitor_iot_data',
    'interact_digital_twin',
    'view_waste_streams',
    'view_conversion_status',
    'view_revenue',
    'view_sustainability',
    'use_ai_companion',
    'generate_reports',
  ],
};

export function hasPermission(role: UserRole, permission: string): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}
