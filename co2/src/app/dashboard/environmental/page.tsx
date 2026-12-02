'use client';

import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useIndustryStore } from '@/stores/industryStore';
import { useAppStore } from '@/stores/appStore';
import { generateDemoKPIs, generateDemoTrendData } from '@/lib/demo/demoData';
import { Leaf, Recycle, Factory, Zap, TrendingUp, AlertTriangle, Download } from 'lucide-react';
import { exportIndustryCSV } from '@/lib/export/csvExport';

export default function EnvironmentalPage() {
  const { selectedIndustry, industryConfig } = useIndustryStore();
  const { demoMode, currency } = useAppStore();
  const demoKPIs = useMemo(() => selectedIndustry ? generateDemoKPIs(selectedIndustry) : null, [selectedIndustry]);
  const trendData = useMemo(() => generateDemoTrendData(), []);

  if (!industryConfig || !demoKPIs) return null;

  const metrics = [
    { label: 'Waste Diverted', value: `${demoKPIs.wasteDiverted}`, unit: 'tonnes', icon: <Recycle size={14} />, accent: 'var(--color-accent-success)' },
    { label: 'CO₂ Avoided', value: `${demoKPIs.environmentalImpact}`, unit: 'tonnes', icon: <Leaf size={14} />, accent: 'var(--color-industry-co2)' },
    { label: 'Material Recovered', value: `${(demoKPIs.wasteDiverted * 0.85).toFixed(1)}`, unit: 'tonnes', icon: <Factory size={14} />, accent: 'var(--color-accent-info)' },
    { label: 'Landfill Diversion', value: '78.4', unit: '%', icon: <TrendingUp size={14} />, accent: 'var(--color-accent-warning)' },
    { label: 'Energy Impact', value: `${(demoKPIs.wasteDiverted * 0.12).toFixed(1)}`, unit: 'MWh', icon: <Zap size={14} />, accent: 'var(--color-industry-energy)' },
    { label: 'Circularity Rate', value: '64.2', unit: '%', icon: <Recycle size={14} />, accent: 'var(--color-accent-purple)' },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Environmental Impact</h1>
          <p className="page-header__subtitle">Sustainability metrics for {industryConfig.name} valorization</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          {demoMode && <span className="status-badge status-badge--demo"><AlertTriangle size={10} /> DEMO DATA</span>}
          <button
            className="btn btn--secondary btn--sm"
            onClick={() => selectedIndustry && exportIndustryCSV(selectedIndustry, 'environmental', { currency })}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <Download size={14} />
            <span>Export ESG CSV</span>
          </button>
        </div>
      </div>

      <div className="grid-kpis" style={{ marginBottom: 'var(--space-6)' }}>
        {metrics.map((m, i) => (
          <div key={i} className="kpi-card" style={{ '--kpi-accent': m.accent } as React.CSSProperties}>
            <div className="kpi-card__label">{m.icon} {m.label}</div>
            <div className="kpi-card__value">{m.value}<span className="kpi-card__unit">{m.unit}</span></div>
            <span className="kpi-card__estimated">Estimated</span>
          </div>
        ))}
      </div>

      <div className="chart-container">
        <div className="chart-container__header">
          <span className="chart-container__title">Waste Diversion Trend</span>
          <span className="text-xs text-tertiary">Last 24 hours</span>
        </div>
        <div className="chart-container__body">
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="envGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22C55E" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="time" stroke="var(--color-text-tertiary)" fontSize={11} />
              <YAxis stroke="var(--color-text-tertiary)" fontSize={11} />
              <Tooltip contentStyle={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 6, fontSize: 12 }} />
              <Area type="monotone" dataKey="value" stroke="#22C55E" fill="url(#envGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
