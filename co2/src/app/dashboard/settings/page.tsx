'use client';

import React from 'react';
import { useAppStore } from '@/stores/appStore';
import { useAuthStore } from '@/stores/authStore';
import { useIndustryStore } from '@/stores/industryStore';
import { getSupportedCurrencies } from '@/data/currencies';
import { CurrencyKey } from '@/types/user';
import { useRouter } from 'next/navigation';
import { Settings, DollarSign, Shield, Layers, Eye, LogOut } from 'lucide-react';

export default function SettingsPage() {
  const { currency, setCurrency, demoMode, toggleDemoMode, sidebarCollapsed, toggleSidebar } = useAppStore();
  const { profile, role, logout } = useAuthStore();
  const { industryConfig, selectedIndustry } = useIndustryStore();
  const currencies = getSupportedCurrencies();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Settings</h1>
          <p className="page-header__subtitle">Configure platform preferences</p>
        </div>
      </div>

      <div className="grid-cards" style={{ maxWidth: 720 }}>
        {/* Account */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title"><Shield size={16} /> Account</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginTop: 'var(--space-3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', padding: '6px 0', borderBottom: '1px solid var(--color-border)' }}>
              <span style={{ color: 'var(--color-text-tertiary)' }}>Email</span>
              <span className="font-mono">{profile?.email || '—'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', padding: '6px 0', borderBottom: '1px solid var(--color-border)' }}>
              <span style={{ color: 'var(--color-text-tertiary)' }}>Display Name</span>
              <span>{profile?.displayName || '—'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', padding: '6px 0', borderBottom: '1px solid var(--color-border)' }}>
              <span style={{ color: 'var(--color-text-tertiary)' }}>Role</span>
              <span className="status-badge status-badge--online">{role || '—'}</span>
            </div>
          </div>
          <button className="btn btn--danger btn--sm" style={{ marginTop: 'var(--space-4)' }} onClick={handleLogout}>
            <LogOut size={14} /> Sign Out
          </button>
        </div>

        {/* Currency */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title"><DollarSign size={16} /> Currency</h3>
          </div>
          <div style={{ marginTop: 'var(--space-3)' }}>
            <label className="form-label" htmlFor="currency-select">Display Currency</label>
            <select
              id="currency-select"
              className="form-input form-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyKey)}
            >
              {currencies.map((c) => (
                <option key={c.key} value={c.key}>{c.symbol} {c.name} ({c.code})</option>
              ))}
            </select>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)', marginTop: 'var(--space-2)' }}>
              All internal values are stored in USD and converted at display time.
            </p>
          </div>
        </div>

        {/* Industry */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title"><Layers size={16} /> Industry</h3>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', padding: '8px 0', marginTop: 'var(--space-2)' }}>
            <span style={{ color: 'var(--color-text-tertiary)' }}>Current</span>
            <span style={{ color: industryConfig?.accentColor, fontWeight: 600 }}>{industryConfig?.name || '—'}</span>
          </div>
          <button className="btn btn--secondary btn--sm" style={{ width: '100%', marginTop: 'var(--space-3)' }} onClick={() => router.push('/select-industry')}>
            Switch Industry
          </button>
        </div>

        {/* Display */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title"><Eye size={16} /> Display</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginTop: 'var(--space-3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 'var(--text-sm)' }}>
              <span>Sidebar Collapsed</span>
              <button className={`btn btn--sm ${sidebarCollapsed ? 'btn--primary' : 'btn--secondary'}`} onClick={toggleSidebar}>
                {sidebarCollapsed ? 'Yes' : 'No'}
              </button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 'var(--text-sm)' }}>
              <span>Demo Mode</span>
              <button className={`btn btn--sm ${demoMode ? 'btn--danger' : 'btn--secondary'}`} onClick={toggleDemoMode}>
                {demoMode ? 'Enabled' : 'Disabled'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
