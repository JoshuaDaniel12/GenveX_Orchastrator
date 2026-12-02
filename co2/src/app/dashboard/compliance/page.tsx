'use client';

import React from 'react';
import { useIndustryStore } from '@/stores/industryStore';
import { ExternalLink, ShieldCheck, AlertTriangle } from 'lucide-react';

export default function CompliancePage() {
  const { industryConfig } = useIndustryStore();
  if (!industryConfig) return null;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Standards & Compliance</h1>
          <p className="page-header__subtitle">
            Regulatory information for {industryConfig.name}
          </p>
        </div>
      </div>

      <div style={{ background: 'rgba(234,179,8,0.06)', border: '1px solid rgba(234,179,8,0.15)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)', marginBottom: 'var(--space-6)', display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
        <AlertTriangle size={16} style={{ color: 'var(--color-accent-warning)', flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: 'var(--color-accent-warning)' }}>Compliance Disclaimer:</strong> Information shown here is sourced from publicly available regulatory databases. This platform does not make legal compliance determinations. Always consult with qualified regulatory counsel for compliance decisions.
        </div>
      </div>

      <div className="card" style={{ overflow: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Regulation</th>
              <th>Authority</th>
              <th>Jurisdiction</th>
              <th>Requirement</th>
              <th>Effective Date</th>
              <th>Last Verified</th>
              <th>Source</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {industryConfig.standards.map((std) => (
              <tr key={std.id}>
                <td style={{ fontWeight: 600 }}>{std.name}</td>
                <td style={{ color: 'var(--color-text-secondary)' }}>{std.authority}</td>
                <td>{std.jurisdiction}</td>
                <td style={{ maxWidth: 300, color: 'var(--color-text-secondary)' }}>{std.description}</td>
                <td className="mono">{std.effectiveDate || '—'}</td>
                <td className="mono">{std.lastVerified || '—'}</td>
                <td>
                  {std.sourceUrl ? (
                    <a href={std.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <ExternalLink size={12} /> Source
                    </a>
                  ) : '—'}
                </td>
                <td>
                  <span className="status-badge status-badge--warning">
                    <ShieldCheck size={10} />
                    Potential Risk
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 'var(--space-6)' }}>
        <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Compliance Overview</h2>
        <div className="grid-3col">
          {['Compliant', 'At Risk', 'Unknown'].map((status) => (
            <div key={status} className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 'var(--text-3xl)', fontWeight: 700, fontFamily: 'var(--font-mono)', color: status === 'At Risk' ? 'var(--color-accent-warning)' : status === 'Unknown' ? 'var(--color-text-tertiary)' : 'var(--color-accent-success)' }}>
                {status === 'At Risk' ? '1' : status === 'Unknown' ? '—' : '0'}
              </div>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>{status}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
