'use client';

import React from 'react';
import { useIndustryStore } from '@/stores/industryStore';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Download } from 'lucide-react';
import { exportIndustryCSV } from '@/lib/export/csvExport';

export default function ConversionsPage() {
  const { industryConfig, selectedIndustry } = useIndustryStore();
  if (!industryConfig) return null;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Conversion Processes</h1>
          <p className="page-header__subtitle">
            Waste-to-product conversion pathways for {industryConfig.name}
          </p>
        </div>

        <button
          className="btn btn--secondary btn--sm"
          onClick={() => selectedIndustry && exportIndustryCSV(selectedIndustry, 'conversion')}
          style={{ display: 'flex', alignItems: 'center', gap: 6 }}
        >
          <Download size={14} />
          <span>Export Conversions CSV</span>
        </button>
      </div>

      <div className="grid-cards">
        {industryConfig.conversionProcesses.map((process) => (
          <div key={process.id} className="card">
            <div className="card-header">
              <h3 className="card-title">{process.name}</h3>
              <span className="status-badge status-badge--online">Active</span>
            </div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
              {process.description}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)' }}>
                <span style={{ color: 'var(--color-text-tertiary)' }}>Input</span>
                <span>{process.inputWaste}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)' }}>
                <span style={{ color: 'var(--color-text-tertiary)' }}>Output</span>
                <span>{process.outputProduct}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)' }}>
                <span style={{ color: 'var(--color-text-tertiary)' }}>Efficiency</span>
                <span className="font-mono">{process.typicalEfficiency}%</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)' }}>
                <span style={{ color: 'var(--color-text-tertiary)' }}>Throughput</span>
                <span className="font-mono">{process.typicalThroughput}</span>
              </div>
            </div>

            {/* Stages */}
            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-3)' }}>
              <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {process.stages.length} Stages
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
                {process.stages.map((stage, i) => (
                  <div key={stage.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-sm)' }}>
                    <CheckCircle size={12} style={{ color: 'var(--color-accent-success)', flexShrink: 0 }} />
                    <span>{stage.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link href="/dashboard/digital-twin" className="btn btn--primary btn--sm" style={{ marginTop: 'var(--space-4)', width: '100%' }}>
              View in Digital Twin <ArrowRight size={14} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
