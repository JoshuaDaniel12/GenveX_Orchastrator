'use client';

import React from 'react';
import { useIndustryStore } from '@/stores/industryStore';
import { useAppStore } from '@/stores/appStore';
import { formatCurrency } from '@/data/currencies';
import { Download } from 'lucide-react';
import { exportIndustryCSV } from '@/lib/export/csvExport';

export default function ProductsPage() {
  const { industryConfig, selectedIndustry } = useIndustryStore();
  const { currency } = useAppStore();
  if (!industryConfig) return null;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Valuable Products</h1>
          <p className="page-header__subtitle">
            Products generated from {industryConfig.shortName} waste valorization
          </p>
        </div>

        <button
          className="btn btn--secondary btn--sm"
          onClick={() => selectedIndustry && exportIndustryCSV(selectedIndustry, 'revenue', { currency })}
          style={{ display: 'flex', alignItems: 'center', gap: 6 }}
        >
          <Download size={14} />
          <span>Export Products CSV</span>
        </button>
      </div>

      <div className="grid-cards">
        {industryConfig.valuableProducts.map((product) => (
          <div key={product.id} className="card">
            <h3 className="card-title">{product.name}</h3>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
              {product.description}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', padding: '4px 0', borderBottom: '1px solid var(--color-border)' }}>
                <span style={{ color: 'var(--color-text-tertiary)' }}>Unit</span>
                <span className="font-mono">{product.unit}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', padding: '4px 0', borderBottom: '1px solid var(--color-border)' }}>
                <span style={{ color: 'var(--color-text-tertiary)' }}>Value per {product.unit}</span>
                <span className="font-mono">{formatCurrency(product.baseValuePerUnit, currency)}</span>
              </div>
            </div>

            <div>
              <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Applications
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
                {product.applications.map((app, i) => (
                  <span key={i} style={{ fontSize: 'var(--text-xs)', padding: '3px 8px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', color: 'var(--color-text-secondary)' }}>
                    {app}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
