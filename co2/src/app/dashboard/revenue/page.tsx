'use client';

import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useIndustryStore } from '@/stores/industryStore';
import { useAppStore } from '@/stores/appStore';
import { formatCurrency, getExchangeRateDisclaimer } from '@/data/currencies';
import { generateDemoKPIs, generateDemoRevenueData } from '@/lib/demo/demoData';
import { DollarSign, TrendingUp, AlertTriangle } from 'lucide-react';

export default function RevenuePage() {
  const { selectedIndustry, industryConfig } = useIndustryStore();
  const { currency, demoMode } = useAppStore();
  const demoKPIs = useMemo(() => selectedIndustry ? generateDemoKPIs(selectedIndustry) : null, [selectedIndustry]);
  const revenueData = useMemo(() => generateDemoRevenueData(), []);

  if (!industryConfig || !demoKPIs) return null;

  const disposalCost = demoKPIs.estimatedRevenue * 0.3;
  const processingCost = demoKPIs.estimatedRevenue * 0.15;
  const productValue = demoKPIs.estimatedRevenue;
  const netBenefit = productValue - processingCost + disposalCost;
  const roi = ((netBenefit / (processingCost + 50000)) * 100);
  const paybackMonths = Math.round((processingCost + 50000) / (netBenefit / 12));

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
            Financial analysis for {industryConfig.name} waste valorization
          </p>
        </div>
        {demoMode && <span className="status-badge status-badge--demo"><AlertTriangle size={10} /> DEMO DATA</span>}
      </div>

      <div className="grid-kpis" style={{ marginBottom: 'var(--space-6)' }}>
        {[
          { label: 'Current Disposal Cost', value: formatCurrency(disposalCost, currency), trend: 'Avoided', isEstimated: true },
          { label: 'Processing Cost', value: formatCurrency(processingCost, currency), trend: '', isEstimated: true },
          { label: 'Product Output Value', value: formatCurrency(productValue, currency), trend: '+8.4%', isEstimated: true },
          { label: 'Estimated Savings', value: formatCurrency(disposalCost, currency), trend: '', isEstimated: true },
          { label: 'Net Economic Benefit', value: formatCurrency(netBenefit, currency), trend: '+12.1%', isEstimated: true },
          { label: 'ROI', value: `${roi.toFixed(1)}%`, trend: '', isEstimated: true },
          { label: 'Payback Period', value: `${paybackMonths} months`, trend: '', isEstimated: true },
        ].map((kpi, i) => (
          <div key={i} className="kpi-card" style={{ '--kpi-accent': 'var(--color-accent-warning)' } as React.CSSProperties}>
            <div className="kpi-card__label"><DollarSign size={12} /> {kpi.label}</div>
            <div className="kpi-card__value" style={{ fontSize: 'var(--text-xl)' }}>{kpi.value}</div>
            {kpi.trend && <div className="kpi-card__trend kpi-card__trend--up"><TrendingUp size={10} /> {kpi.trend}</div>}
            {kpi.isEstimated && <span className="kpi-card__estimated">Estimated</span>}
          </div>
        ))}
      </div>

      <div className="grid-charts">
        <div className="chart-container">
          <div className="chart-container__header">
            <span className="chart-container__title">Monthly Revenue Trend</span>
            <span className="text-xs text-tertiary">Estimated</span>
          </div>
          <div className="chart-container__body">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="time" stroke="var(--color-text-tertiary)" fontSize={11} />
                <YAxis stroke="var(--color-text-tertiary)" fontSize={11} />
                <Tooltip contentStyle={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 6, fontSize: 12 }} />
                <Bar dataKey="value" fill="#EAB308" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-container">
          <div className="chart-container__header">
            <span className="chart-container__title">Economic Breakdown</span>
          </div>
          <div className="chart-container__body">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData.filter(d => d.value > 0)} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name }) => name}>
                  <Cell fill="#22C55E" />
                  <Cell fill="#3B82F6" />
                </Pie>
                <Tooltip contentStyle={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 6, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)', marginTop: 'var(--space-4)', fontStyle: 'italic' }}>
        {getExchangeRateDisclaimer(currency)}
      </p>
    </div>
  );
}
