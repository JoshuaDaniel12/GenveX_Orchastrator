'use client';

import React from 'react';
import { useIndustryStore } from '@/stores/industryStore';
import { useAppStore } from '@/stores/appStore';
import { formatCurrency } from '@/data/currencies';
import { ArrowRight, Download } from 'lucide-react';
import Link from 'next/link';
import { exportIndustryCSV } from '@/lib/export/csvExport';

export default function WasteStreamsPage() {
  const { industryConfig, selectedIndustry } = useIndustryStore();
  const { currency } = useAppStore();

  if (!industryConfig) return null;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Waste Streams</h1>
          <p className="page-header__subtitle">
            Active waste streams for {industryConfig.name}
          </p>
        </div>

        <button
          className="btn btn--secondary btn--sm"
          onClick={() => selectedIndustry && exportIndustryCSV(selectedIndustry, 'waste', { currency })}
          style={{ display: 'flex', alignItems: 'center', gap: 6 }}
        >
          <Download size={14} />
          <span>Export Waste Streams CSV</span>
        </button>
      </div>

      <div className="card" style={{ overflow: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Waste Type</th>
              <th>Description</th>
              <th>Unit</th>
              <th>Hazard Level</th>
              <th>Potential Conversion</th>
              <th>Potential Product</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {industryConfig.wasteStreams.map((ws) => {
              const process = industryConfig.conversionProcesses.find(
                (p) => p.inputWaste === ws.name
              );
              const product = industryConfig.valuableProducts[0];
              return (
                <tr key={ws.id}>
                  <td style={{ fontWeight: 600 }}>{ws.name}</td>
                  <td style={{ color: 'var(--color-text-secondary)', maxWidth: 260 }}>{ws.description}</td>
                  <td className="mono">{ws.unit}</td>
                  <td>
                    <span className={`status-badge status-badge--${ws.hazardLevel === 'high' ? 'error' : ws.hazardLevel === 'medium' ? 'warning' : 'online'}`}>
                      {ws.hazardLevel}
                    </span>
                  </td>
                  <td>{process?.name || '—'}</td>
                  <td>{product?.name || '—'}</td>
                  <td><span className="status-badge status-badge--online">Active</span></td>
                  <td>
                    <Link href="/dashboard/digital-twin" className="btn btn--ghost btn--sm">
                      <ArrowRight size={14} />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Composition section */}
      <div style={{ marginTop: 'var(--space-6)' }}>
        <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
          Typical Composition
        </h2>
        <div className="grid-cards">
          {industryConfig.wasteStreams.map((ws) => (
            <div key={ws.id} className="card">
              <h3 className="card-title">{ws.name}</h3>
              {ws.typicalComposition && (
                <div style={{ marginTop: 'var(--space-3)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  {ws.typicalComposition.map((comp, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', padding: '4px 0', borderBottom: '1px solid var(--color-border)' }}>
                      <span>{comp.split(' ')[0]}</span>
                      <span className="font-mono">{comp.split(' ')[1]}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
