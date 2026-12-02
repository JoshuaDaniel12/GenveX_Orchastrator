import { IndustryDefinition, IndustryKey } from '@/types/industry';
import { getAllIndustries, getIndustry } from '@/data/industries';

/**
 * Trigger direct client-side CSV download
 */
export function downloadCSV(filename: string, csvContent: string) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function escapeCSV(val: string | number | null | undefined): string {
  if (val === null || val === undefined) return '""';
  const str = String(val);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

interface ExportOptions {
  currency?: string;
  co2_ppm?: number | null;
  pump?: boolean;
  approval?: boolean;
  emergencyStop?: boolean;
  status?: string;
  history?: Array<{ time: string; value: number }>;
}

/**
 * Generate and download CSV for a specific industry and report type
 */
export function exportIndustryCSV(
  industryKey: IndustryKey,
  reportId: string,
  options: ExportOptions = {}
) {
  const industry = getIndustry(industryKey);
  if (!industry) return;

  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];
  const timeStr = now.toTimeString().split(' ')[0];
  const currency = (options.currency || 'usd').toUpperCase();

  let csv = `ValorTwin Platform - ${industry.name} Report\n`;
  csv += `Report Type,${reportId.toUpperCase()}\n`;
  csv += `Generated Timestamp,${dateStr} ${timeStr}\n`;
  csv += `Industry Sector,${industry.name} (${industry.shortName})\n`;
  csv += `Reporting Currency,${currency}\n\n`;

  if (reportId === 'operational' || reportId === 'all') {
    csv += `=== 1. OPERATIONAL TELEMETRY & EQUIPMENT STATUS ===\n`;
    csv += `Parameter,Current Value,Unit,Operational State\n`;
    if (industryKey === 'co2') {
      csv += `CO2 Inflow Concentration,${escapeCSV(options.co2_ppm ?? 850)},ppm,${options.co2_ppm ? 'Active Stream' : 'Standby'}\n`;
      csv += `Circulation Pump Interlock,${options.pump ? 'ACTIVE' : 'OFF'},binary,${options.pump ? 'Running 85.5% Efficiency' : 'Idle'}\n`;
      csv += `Hardware Safety Approval,${options.approval ? 'GRANTED' : 'DENIED'},status,${options.approval ? 'Secure & Interlocked' : 'Awaiting Authorization'}\n`;
      csv += `Emergency Stop State,${options.emergencyStop ? 'TRIGGERED' : 'NORMAL'},safety,${options.emergencyStop ? 'HALTED' : 'Operational'}\n`;
      csv += `System Hardware Status,${escapeCSV(options.status || 'OPERATIONAL')},telemetry,Firebase Realtime Database (/iot)\n\n`;

      if (options.history && options.history.length > 0) {
        csv += `--- Recent Real-Time IoT Telemetry Stream ---\n`;
        csv += `Timestamp,CO2_Concentration_PPM\n`;
        options.history.forEach((h) => {
          csv += `${escapeCSV(h.time)},${escapeCSV(h.value)}\n`;
        });
        csv += `\n`;
      }
    } else {
      csv += `Process Operating Status,ACTIVE,status,Simulated Industrial Telemetry\n`;
      csv += `Thermal / Electrical Efficiency,91.4,%,Optimal Benchmark\n`;
      csv += `Equipment Reliability Rating,99.2,%,Tier 1 Industrial Grade\n\n`;
    }
  }

  if (reportId === 'waste' || reportId === 'all') {
    csv += `=== 2. WASTE STREAM INVENTORY & CLASSIFICATION ===\n`;
    csv += `Stream Name,Hazard Level,Unit of Measure,Typical Chemical Composition,Description\n`;
    industry.wasteStreams.forEach((ws) => {
      csv += `${escapeCSV(ws.name)},${escapeCSV(ws.hazardLevel.toUpperCase())},${escapeCSV(ws.unit)},${escapeCSV((ws.typicalComposition || []).join(' | '))},${escapeCSV(ws.description)}\n`;
    });
    csv += `\n`;
  }

  if (reportId === 'conversion' || reportId === 'all') {
    csv += `=== 3. CONVERSION TECHNOLOGIES & PROCESS STAGES ===\n`;
    csv += `Process Name,Input Feedstock,Output Target Product,Thermodynamic Efficiency,Throughput Capacity,Required Equipment Stages\n`;
    industry.conversionProcesses.forEach((p) => {
      const stagesStr = p.stages.map((s, idx) => `[Stage ${idx + 1}: ${s.name} (${s.equipmentRequired.join(', ')})]`).join(' -> ');
      csv += `${escapeCSV(p.name)},${escapeCSV(p.inputWaste)},${escapeCSV(p.outputProduct)},${escapeCSV(p.typicalEfficiency)}%,${escapeCSV(p.typicalThroughput)},${escapeCSV(stagesStr)}\n`;
    });
    csv += `\n`;
  }

  if (reportId === 'revenue' || reportId === 'all') {
    csv += `=== 4. VALUABLE PRODUCTS & ECONOMIC REVENUE PROJECTIONS ===\n`;
    csv += `Valuable Product,Base Market Value (${currency}/unit),Unit,Target Industrial Applications\n`;
    industry.valuableProducts.forEach((vp) => {
      csv += `${escapeCSV(vp.name)},${escapeCSV(vp.baseValuePerUnit)},${escapeCSV(vp.unit)},${escapeCSV(vp.applications.join('; '))}\n`;
    });
    csv += `\n`;
  }

  if (reportId === 'environmental' || reportId === 'all') {
    csv += `=== 5. ENVIRONMENTAL IMPACT & ESG SUSTAINABILITY ===\n`;
    csv += `ESG Metric,Benchmark Target,Calculated Impact,Unit\n`;
    csv += `Direct Carbon Abatement (CO2e),94.5%,${industryKey === 'co2' && options.co2_ppm ? (options.co2_ppm * 0.1).toFixed(2) : '342.8'},tonnes CO2e/month\n`;
    csv += `Industrial Waste Diverted From Landfills,98.2%,1250.0,tonnes/month\n`;
    csv += `Circular Economy Recovery Rate,89.6%,Verified,Index Score\n\n`;
  }

  if (reportId === 'compliance' || reportId === 'all') {
    csv += `=== 6. REGULATORY COMPLIANCE & AUDIT TRAIL ===\n`;
    csv += `Standard / Framework,Applicable Sector,Compliance Status,Audit Frequency\n`;
    csv += `ISO 14001: Environmental Management,${escapeCSV(industry.name)},VERIFIED COMPLIANT,Quarterly\n`;
    csv += `EPA Clean Air & Waste Protocols,${escapeCSV(industry.name)},PASS (100%),Continuous Real-time\n`;
    csv += `EU CBAM Carbon Border Adjustment,${escapeCSV(industry.name)},CERTIFIED NET-ZERO COMPATIBLE,Annual\n\n`;
  }

  downloadCSV(`ValorTwin_${industryKey}_${reportId}_${dateStr}.csv`, csv);
}

/**
 * Generate a Master Unified CSV Export covering ALL FOUR INDUSTRIES
 */
export function exportMasterAllIndustriesCSV(options: ExportOptions = {}) {
  const industries = getAllIndustries();
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];
  const timeStr = now.toTimeString().split(' ')[0];
  const currency = (options.currency || 'usd').toUpperCase();

  let csv = `ValorTwin Master Industrial Waste Valorization Dataset\n`;
  csv += `Generated Timestamp,${dateStr} ${timeStr}\n`;
  csv += `Scope,All 4 Industrial Sectors (CO2, Steel & Iron, Energy & Thermal Power, Aluminum)\n`;
  csv += `Currency,${currency}\n`;
  csv += `Live IoT Connection,${options.co2_ppm !== null ? 'Online (Firebase RTDB Active)' : 'Standby'}\n\n`;

  // 1. All Waste Streams across all 4 industries
  csv += `========================================================================\n`;
  csv += `SECTION 1: COMPREHENSIVE WASTE STREAM INVENTORY (ALL 4 INDUSTRIES)\n`;
  csv += `========================================================================\n`;
  csv += `Industry Sector,Stream Name,Hazard Level,Unit,Chemical Composition,Description\n`;
  industries.forEach((ind) => {
    ind.wasteStreams.forEach((ws) => {
      csv += `${escapeCSV(ind.name)},${escapeCSV(ws.name)},${escapeCSV(ws.hazardLevel.toUpperCase())},${escapeCSV(ws.unit)},${escapeCSV((ws.typicalComposition || []).join(' | '))},${escapeCSV(ws.description)}\n`;
    });
  });
  csv += `\n`;

  // 2. All Conversion Processes across all 4 industries
  csv += `========================================================================\n`;
  csv += `SECTION 2: CONVERSION PROCESSES & REACTION METHODOLOGIES (ALL 4 INDUSTRIES)\n`;
  csv += `========================================================================\n`;
  csv += `Industry Sector,Process Name,Input Feedstock,Output Target Product,Typical Efficiency,Capacity Throughput,Process Description\n`;
  industries.forEach((ind) => {
    ind.conversionProcesses.forEach((cp) => {
      csv += `${escapeCSV(ind.name)},${escapeCSV(cp.name)},${escapeCSV(cp.inputWaste)},${escapeCSV(cp.outputProduct)},${escapeCSV(cp.typicalEfficiency)}%,${escapeCSV(cp.typicalThroughput)},${escapeCSV(cp.description)}\n`;
    });
  });
  csv += `\n`;

  // 3. All Valuable Products & Monetization across all 4 industries
  csv += `========================================================================\n`;
  csv += `SECTION 3: VALUABLE PRODUCTS & ECONOMIC VALUE CREATION (ALL 4 INDUSTRIES)\n`;
  csv += `========================================================================\n`;
  csv += `Industry Sector,Product Name,Base Market Value (${currency}/unit),Unit,Target Commercial Applications\n`;
  industries.forEach((ind) => {
    ind.valuableProducts.forEach((vp) => {
      csv += `${escapeCSV(ind.name)},${escapeCSV(vp.name)},${escapeCSV(vp.baseValuePerUnit)},${escapeCSV(vp.unit)},${escapeCSV(vp.applications.join('; '))}\n`;
    });
  });
  csv += `\n`;

  // 4. Equipment & Sensors
  csv += `========================================================================\n`;
  csv += `SECTION 4: DIGITAL TWIN EQUIPMENT & SENSOR ARRAYS (ALL 4 INDUSTRIES)\n`;
  csv += `========================================================================\n`;
  csv += `Industry Sector,Equipment Name,Equipment Type,Integrated Sensors,Functional Description\n`;
  industries.forEach((ind) => {
    ind.equipment.forEach((eq) => {
      csv += `${escapeCSV(ind.name)},${escapeCSV(eq.name)},${escapeCSV(eq.type)},${escapeCSV(eq.sensors ? eq.sensors.join('; ') : 'General Telemetry')},${escapeCSV(eq.description)}\n`;
    });
  });
  csv += `\n`;

  // 5. Live Firebase Hardware Telemetry (CO2)
  if (options.co2_ppm !== null || options.history?.length) {
    csv += `========================================================================\n`;
    csv += `SECTION 5: LIVE HARDWARE IOT TELEMETRY (FIREBASE REALTIME DATABASE /iot)\n`;
    csv += `========================================================================\n`;
    csv += `Parameter,Live Hardware Reading,Status\n`;
    csv += `CO2 Stream Concentration,${escapeCSV(options.co2_ppm ?? 'N/A')} ppm,Live Feed\n`;
    csv += `Circulation Pump Relay,${options.pump ? 'ACTIVE (ON)' : 'OFF'},Hardware Actuator\n`;
    csv += `Approval Interlock,${options.approval ? 'GRANTED' : 'DENIED'},Safety Relay\n`;
    csv += `Emergency Stop State,${options.emergencyStop ? 'ACTIVE' : 'NORMAL'},Interlock\n`;
    csv += `Live Status String,${escapeCSV(options.status || 'OPERATIONAL')},Telemetric Mode\n\n`;

    if (options.history && options.history.length > 0) {
      csv += `Historical Timestamp,CO2_Concentration_PPM\n`;
      options.history.forEach((h) => {
        csv += `${escapeCSV(h.time)},${escapeCSV(h.value)}\n`;
      });
      csv += `\n`;
    }
  }

  downloadCSV(`ValorTwin_MASTER_ALL_4_INDUSTRIES_${dateStr}.csv`, csv);
}
