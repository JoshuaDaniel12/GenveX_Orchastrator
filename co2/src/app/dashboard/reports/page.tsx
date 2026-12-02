'use client';

import React, { useState } from 'react';
import { useIndustryStore } from '@/stores/industryStore';
import { useIoTStore } from '@/stores/iotStore';
import { useAppStore } from '@/stores/appStore';
import { getAllIndustries } from '@/data/industries';
import { IndustryKey } from '@/types/industry';
import { exportIndustryCSV, exportMasterAllIndustriesCSV } from '@/lib/export/csvExport';
import {
  FileText, Download, Check, Clock, Globe,
  Wind, Anvil, Flame, Gem, Sparkles, Layers, FileSpreadsheet,
} from 'lucide-react';
import BorderGlow from '@/components/ui/BorderGlow/BorderGlow';

const INDUSTRY_TABS: Array<{ id: IndustryKey | 'all'; name: string; icon: React.ReactNode; color: string }> = [
  { id: 'all', name: 'All 4 Industries (Master)', icon: <Globe size={15} />, color: '#00F0FF' },
  { id: 'co2', name: 'CO₂ / Carbon Management', icon: <Wind size={15} />, color: '#00FF50' },
  { id: 'steel_iron', name: 'Steel & Iron Manufacturing', icon: <Anvil size={15} />, color: '#94A3B8' },
  { id: 'energy_thermal', name: 'Energy & Thermal Power', icon: <Flame size={15} />, color: '#EAB308' },
  { id: 'aluminum', name: 'Aluminum Smelting', icon: <Gem size={15} />, color: '#F97316' },
];

const REPORT_CATEGORIES = [
  {
    id: 'all',
    name: 'Complete Sector Audit & Technical Bundle',
    desc: 'Unified CSV combining operational telemetry, waste streams, conversion chemistry, products, revenue, and environmental metrics in one file.',
    badge: 'FULL AUDIT',
    color: '#00FF50',
  },
  {
    id: 'operational',
    name: 'Operational & Sensor Telemetry Report',
    desc: 'Live IoT sensor time-series, equipment interlock status, circulation loops, throughput capacities, and historical telemetry data.',
    badge: 'TELEMETRY',
    color: '#38BDF8',
  },
  {
    id: 'waste',
    name: 'Waste Stream Inventory & Hazard Classification',
    desc: 'Detailed breakdown of generated waste feeds, chemical composition, hazard ratings, and treatment methodologies.',
    badge: 'INVENTORY',
    color: '#F59E0B',
  },
  {
    id: 'conversion',
    name: 'Conversion Technologies & Stage Breakdown',
    desc: 'Step-by-step technological conversion stages, catalyst specifications, thermodynamic efficiencies, and reactor parameters.',
    badge: 'PROCESSES',
    color: '#A855F7',
  },
  {
    id: 'revenue',
    name: 'Financial Yield & Product Monetization',
    desc: 'Economic valuation, product unit prices, monthly gross yield, OPEX estimates, and ROI projections.',
    badge: 'FINANCIAL',
    color: '#10B981',
  },
  {
    id: 'environmental',
    name: 'Environmental Impact & ESG Abatement',
    desc: 'Direct carbon abatement (tonnes CO₂e), landfill diversion metrics, circularity recovery scores, and sustainability points.',
    badge: 'ESG REPORT',
    color: '#00FF50',
  },
  {
    id: 'compliance',
    name: 'Regulatory Compliance & ISO Verification',
    desc: 'Status across ISO 14001, EPA Clean Air, OSHA industrial standards, and European CBAM carbon border adjustment mechanism.',
    badge: 'COMPLIANCE',
    color: '#EC4899',
  },
];

export default function ReportsPage() {
  const { selectedIndustry, setIndustry, industryConfig } = useIndustryStore();
  const { co2_ppm, pump, approval, emergencyStop, status, history } = useIoTStore();
  const { currency } = useAppStore();

  const [activeTab, setActiveTab] = useState<IndustryKey | 'all'>((selectedIndustry as IndustryKey) || 'all');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const allIndustries = getAllIndustries();

  const handleExport = (reportId: string) => {
    setDownloadingId(reportId);

    setTimeout(() => {
      const options = {
        currency,
        co2_ppm,
        pump,
        approval,
        emergencyStop,
        status,
        history,
      };

      if (activeTab === 'all') {
        exportMasterAllIndustriesCSV(options);
      } else {
        exportIndustryCSV(activeTab, reportId, options);
      }

      setDownloadingId(null);
      setDownloadSuccess(reportId);
      setTimeout(() => setDownloadSuccess(null), 3000);
    }, 350);
  };

  const handleExportMasterBundle = () => {
    setDownloadingId('master_bundle');
    setTimeout(() => {
      exportMasterAllIndustriesCSV({
        currency,
        co2_ppm,
        pump,
        approval,
        emergencyStop,
        status,
        history,
      });
      setDownloadingId(null);
      setDownloadSuccess('master_bundle');
      setTimeout(() => setDownloadSuccess(null), 3000);
    }, 400);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Reports & Data Exports</h1>
          <p className="page-header__subtitle">
            Export structured, industry-standard CSV datasets for all four industrial sectors or download unified cross-industry audit packages.
          </p>
        </div>

        {/* Master Quick Export Button */}
        <button
          className="btn btn--primary btn--md"
          onClick={handleExportMasterBundle}
          disabled={downloadingId === 'master_bundle'}
          style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}
        >
          {downloadingId === 'master_bundle' ? (
            <span>Generating Master CSV...</span>
          ) : downloadSuccess === 'master_bundle' ? (
            <>
              <Check size={16} />
              <span>Master CSV Downloaded!</span>
            </>
          ) : (
            <>
              <FileSpreadsheet size={16} />
              <span>Export All 4 Industries (Master CSV)</span>
            </>
          )}
        </button>
      </div>

      {/* Industry Selector Tabs */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-2)',
          marginBottom: 'var(--space-6)',
          padding: 'var(--space-2)',
          background: 'var(--color-bg-card)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)',
          overflowX: 'auto',
        }}
      >
        {INDUSTRY_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 16px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid',
                borderColor: isActive ? tab.color : 'transparent',
                background: isActive ? `rgba(255,255,255, 0.05)` : 'transparent',
                color: isActive ? tab.color : 'var(--color-text-secondary)',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                boxShadow: isActive ? `0 0 12px ${tab.color}33` : 'none',
              }}
            >
              {tab.icon}
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Scope Banner Card with BorderGlow */}
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <BorderGlow
          edgeSensitivity={35}
          glowColor="180 80 70"
          backgroundColor="#11161F"
          borderRadius={16}
          glowRadius={35}
          glowIntensity={1.2}
          coneSpread={28}
          colors={['#00FF50', '#00F0FF', '#3B82F6']}
          fillOpacity={0.15}
          style={{ padding: 'var(--space-5) var(--space-6)' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(0, 240, 255, 0.12)',
                  color: '#00F0FF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Layers size={22} />
              </div>
              <div>
                <div style={{ fontSize: 'var(--text-md)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                  Active Export Scope: <span style={{ color: '#00F0FF' }}>{INDUSTRY_TABS.find((t) => t.id === activeTab)?.name}</span>
                </div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginTop: 2 }}>
                  {activeTab === 'all'
                    ? 'Exports encompass all 4 sectors (CO₂, Steel, Energy, Aluminum) across 15+ conversion pathways and live Firebase telemetry.'
                    : `Dedicated sector dataset formatted with RFC 4180 CSV specifications and verified with current platform metrics.`}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <button
                className="btn btn--secondary btn--sm"
                onClick={() => handleExport('all')}
                disabled={downloadingId === 'all'}
                style={{ display: 'flex', alignItems: 'center', gap: 6 }}
              >
                <Download size={14} />
                <span>Export Full {activeTab === 'all' ? 'Multi-Industry' : activeTab.toUpperCase()} CSV</span>
              </button>
            </div>
          </div>
        </BorderGlow>
      </div>

      {/* Grid of Specialized CSV Reports */}
      <div className="grid-cards">
        {REPORT_CATEGORIES.map((report) => (
          <div key={report.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                <h3 className="card-title" style={{ fontSize: 'var(--text-base)', fontWeight: 700 }}>
                  {report.name}
                </h3>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: report.color,
                    background: `${report.color}15`,
                    border: `1px solid ${report.color}40`,
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-full)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {report.badge}
                </span>
              </div>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                {report.desc}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2)', marginTop: 'var(--space-4)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--color-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)' }}>
                <FileText size={13} />
                <span>RFC 4180 CSV</span>
              </div>

              <button
                className="btn btn--primary btn--sm"
                onClick={() => handleExport(report.id)}
                disabled={downloadingId === report.id}
                style={{ minWidth: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
              >
                {downloadingId === report.id ? (
                  <span>Generating...</span>
                ) : downloadSuccess === report.id ? (
                  <>
                    <Check size={14} />
                    <span>Exported!</span>
                  </>
                ) : (
                  <>
                    <Download size={14} />
                    <span>Download CSV</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
