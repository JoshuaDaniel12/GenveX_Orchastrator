'use client';

import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useIndustryStore } from '@/stores/industryStore';
import { useAppStore } from '@/stores/appStore';
import { useIoTStore } from '@/stores/iotStore';
import { formatCurrency, getExchangeRateDisclaimer } from '@/data/currencies';
import { DollarSign, TrendingUp } from 'lucide-react';

export default function RevenuePage() {
  const { selectedIndustry, industryConfig } = useIndustryStore();
  const { currency } = useAppStore();
  const { co2_ppm, pump, history, revenue } = useIoTStore();

  const revenueRecords = useMemo(() => Object.values(revenue || {}), [revenue]);

  const revenueData = useMemo(() => {
    if (revenueRecords.length > 0) {
      return revenueRecords.slice(-12).map((rec, idx) => ({
        time: String(rec.month ?? rec.date ?? `#${idx + 1}`),
        value: Number(rec.amount ?? rec.value ?? rec.total ?? 0) || 0,
      }));
    }
    if (selectedIndustry === 'co2' && history.length > 0) {
      return history.slice(-12).map((h) => ({
        time: h.time,
        value: Math.round((pump ? h.value * 0.05 * 45 : 0) * 100) / 100,
      }));
    }
    return [];
  }, [revenueRecords, selectedIndustry, history, pump]);

  if (!industryConfig) return null;

  const isCO2 = selectedIndustry === 'co2';
  const liveProductValue = isCO2 && pump && co2_ppm ? co2_ppm * 0.05 * 45 : 0;
  const firebaseRevenueTotal = revenueRecords.reduce(
    (sum, rec) => sum + (Number(rec.amount ?? rec.value ?? rec.total ?? 0) || 0),
    0
  );

  const productValue = revenueRecords.length > 0 ? firebaseRevenueTotal : liveProductValue;
  const disposalCost = productValue * 0.3;
  const processingCost = productValue * 0.15;
  const netBenefit = productValue - processingCost + disposalCost;
  const roi = productValue > 0 ? (netBenefit / (processingCost + 50000)) * 100 : 0;
  const paybackMonths = netBenefit > 0 ? Math.round((processingCost + 50000) / (netBenefit / 12)) : 0;

  const pieData = [
    { name: 'Product Revenue', value: productValue },
    { name: 'Avoided Disposal', value: disposalCost },
    { name: 'Processing Cost', value: -processingCost },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Revenue & Economics</h1>
          <p className="page-header__subtitle">
            Financial analysis for {industryConfig.name} waste valorization (Firebase RTDB)
          </p>
        </div>
      </div>

      <div className="grid-kpis" style={{ marginBottom: 'var(--space-6)' }}>
        {[
          { label: 'Current Disposal Cost', value: formatCurrency(disposalCost, currency), trend: disposalCost > 0 ? 'Avoided' : '', isEstimated: true },
          { label: 'Processing Cost', value: formatCurrency(processingCost, currency), trend: '', isEstimated: true },
          { label: 'Product Output Value', value: formatCurrency(productValue, currency), trend: '', isEstimated: true },
          { label: 'Estimated Savings', value: formatCurrency(disposalCost, currency), trend: '', isEstimated: true },
          { label: 'Net Economic Benefit', value: formatCurrency(netBenefit, currency), trend: '', isEstimated: true },
          { label: 'ROI', value: `${roi.toFixed(1)}%`, trend: '', isEstimated: true },
          { label: 'Payback Period', value: paybackMonths > 0 ? `${paybackMonths} months` : '—', trend: '', isEstimated: true },
        ].map((kpi, i) => (
          <div key={i} className="kpi-card" style={{ '--kpi-accent': 'var(--color-accent-warning)' } as React.CSSProperties}>
            <div className="kpi-card__label"><DollarSign size={12} /> {kpi.label}</div>
            <div className="kpi-card__value" style={{ fontSize: 'var(--text-xl)' }}>{kpi.value}</div>
            {kpi.trend && <div className="kpi-card__trend kpi-card__trend--up"><TrendingUp size={10} /> {kpi.trend}</div>}
            {kpi.isEstimated && <span className="kpi-card__estimated">Live Derived</span>}
          </div>
        ))}
      </div>

      <div className="grid-charts">
        <div className="chart-container">
          <div className="chart-container__header">
            <span className="chart-container__title">Revenue Stream</span>
            <span className="text-xs text-tertiary">Firebase RTDB</span>
          </div>
          <div className="chart-container__body">
            {revenueData.length === 0 ? (
              <div style={{ height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-tertiary)', fontSize: 'var(--text-sm)' }}>
                Awaiting live revenue records from Firebase...
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="time" stroke="var(--color-text-tertiary)" fontSize={11} />
                  <YAxis stroke="var(--color-text-tertiary)" fontSize={11} />
                  <Tooltip contentStyle={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 6, fontSize: 12 }} />
                  <Bar dataKey="value" fill="#C4F45D" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="chart-container">
          <div className="chart-container__header">
            <span className="chart-container__title">Economic Breakdown</span>
          </div>
          <div className="chart-container__body">
            {productValue <= 0 ? (
              <div style={{ height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-tertiary)', fontSize: 'var(--text-sm)' }}>
                Awaiting active conversion telemetry...
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={pieData.filter(d => d.value > 0)} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name }) => name}>
                    <Cell fill="#35D6A0" />
                    <Cell fill="#C4F45D" />
                  </Pie>
                  <Tooltip contentStyle={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 6, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)', marginTop: 'var(--space-4)', fontStyle: 'italic' }}>
        {getExchangeRateDisclaimer(currency)}
      </p>
    </div>
  );
}
