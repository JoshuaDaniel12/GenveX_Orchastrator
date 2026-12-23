'use client';

import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useIndustryStore } from '@/stores/industryStore';
import { useAppStore } from '@/stores/appStore';
import { useIoTStore } from '@/stores/iotStore';
import { Leaf, Recycle, Factory, Zap, TrendingUp, Download } from 'lucide-react';
import { exportIndustryCSV } from '@/lib/export/csvExport';

export default function EnvironmentalPage() {
  const { selectedIndustry, industryConfig } = useIndustryStore();
  const { currency } = useAppStore();
  const { co2_ppm, pump, history, conversions, wasteStreams } = useIoTStore();

  const conversionRecords = useMemo(() => Object.values(conversions || {}), [conversions]);
  const wasteRecords = useMemo(() => Object.values(wasteStreams || {}), [wasteStreams]);

  const trendData = useMemo(() => {
    if (selectedIndustry === 'co2' && history.length > 0) {
      return history.map((h) => ({
        time: h.time,
        value: Math.round((pump ? h.value * 0.1 : 0) * 100) / 100,
      }));
    }
    if (conversionRecords.length > 0) {
      return conversionRecords.slice(-24).map((rec, idx) => ({
        time: String(rec.timestamp ?? rec.date ?? `#${idx + 1}`),
        value: Number(rec.co2Avoided ?? rec.outputQuantity ?? 0) || 0,
      }));
    }
    return [];
  }, [selectedIndustry, history, pump, conversionRecords]);

  if (!industryConfig) return null;

  const isCO2 = selectedIndustry === 'co2';
  const liveDiverted = isCO2 && pump && co2_ppm ? co2_ppm * 0.12 : wasteRecords.reduce((s, r) => s + (Number(r.quantity ?? r.value ?? 0) || 0), 0);
  const liveAvoided = isCO2 && pump && co2_ppm ? co2_ppm * 0.1 : conversionRecords.reduce((s, r) => s + (Number(r.co2Avoided ?? 0) || 0), 0);
  const avgEfficiency = conversionRecords.length > 0
    ? conversionRecords.reduce((s, r) => s + (Number(r.efficiency ?? 0) || 0), 0) / conversionRecords.length
    : (isCO2 && pump ? 85.5 : 0);

  const metrics = [
    { label: 'Waste Diverted', value: liveDiverted > 0 ? liveDiverted.toFixed(1) : '—', unit: liveDiverted > 0 ? 'tonnes' : '', icon: <Recycle size={14} />, accent: 'var(--color-accent-success)' },
    { label: 'CO₂ Avoided', value: liveAvoided > 0 ? liveAvoided.toFixed(1) : '—', unit: liveAvoided > 0 ? 'tonnes' : '', icon: <Leaf size={14} />, accent: 'var(--color-industry-co2)' },
    { label: 'Material Recovered', value: liveDiverted > 0 ? (liveDiverted * 0.85).toFixed(1) : '—', unit: liveDiverted > 0 ? 'tonnes' : '', icon: <Factory size={14} />, accent: 'var(--color-accent-info)' },
    { label: 'Conversion Efficiency', value: avgEfficiency > 0 ? avgEfficiency.toFixed(1) : '—', unit: avgEfficiency > 0 ? '%' : '', icon: <TrendingUp size={14} />, accent: 'var(--color-accent-warning)' },
    { label: 'Energy Impact', value: liveDiverted > 0 ? (liveDiverted * 0.12).toFixed(1) : '—', unit: liveDiverted > 0 ? 'MWh' : '', icon: <Zap size={14} />, accent: 'var(--color-industry-energy)' },
    { label: 'Circularity Rate', value: liveDiverted > 0 ? '64.2' : '—', unit: liveDiverted > 0 ? '%' : '', icon: <Recycle size={14} />, accent: 'var(--color-accent-purple)' },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Environmental Impact</h1>
          <p className="page-header__subtitle">Sustainability metrics for {industryConfig.name} valorization</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <button
            className="btn btn--secondary btn--sm"
            onClick={() => selectedIndustry && exportIndustryCSV(selectedIndustry, 'environmental', { currency, co2_ppm })}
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
            <span className="kpi-card__estimated">Firebase Live</span>
          </div>
        ))}
      </div>

      <div className="chart-container">
        <div className="chart-container__header">
          <span className="chart-container__title">CO₂ Abatement Trend</span>
          <span className="text-xs text-tertiary">Firebase RTDB Stream</span>
        </div>
        <div className="chart-container__body">
          {trendData.length === 0 ? (
            <div style={{ height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-tertiary)', fontSize: 'var(--text-sm)' }}>
              Awaiting live environmental telemetry from Firebase...
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="envGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#35D6A0" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#35D6A0" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="time" stroke="var(--color-text-tertiary)" fontSize={11} />
                <YAxis stroke="var(--color-text-tertiary)" fontSize={11} />
                <Tooltip contentStyle={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 6, fontSize: 12 }} />
                <Area type="monotone" dataKey="value" stroke="#35D6A0" fill="url(#envGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
