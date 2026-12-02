'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/stores/appStore';
import { useAuthStore } from '@/stores/authStore';
import { useIoTStore } from '@/stores/iotStore';
import { useIndustryStore } from '@/stores/industryStore';
import { getSupportedCurrencies } from '@/data/currencies';
import { CurrencyKey } from '@/types/user';
import {
  AlertOctagon,
  LogOut,
  User,
  ChevronDown,
  Layers,
} from 'lucide-react';

export default function TopBar() {
  const router = useRouter();
  const { currency, setCurrency, sidebarCollapsed, demoMode, toggleDemoMode } = useAppStore();
  const { profile, logout } = useAuthStore();
  const { emergencyStop } = useIoTStore();
  const { industryConfig } = useIndustryStore();
  const currencies = getSupportedCurrencies();

  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };

  return (
    <div className={`topbar ${sidebarCollapsed ? 'topbar--sidebar-collapsed' : ''}`}>
      {/* Left: Breadcrumb / Industry info */}
      <div
        className="topbar__breadcrumb"
        style={{ cursor: 'pointer' }}
        onClick={() => router.push('/select-industry')}
        title="Click to switch industrial sector"
      >
        {industryConfig && (
          <>
            <Layers size={14} style={{ color: industryConfig.accentColor }} />
            <span style={{ color: industryConfig.accentColor, fontWeight: 600 }}>
              {industryConfig.shortName}
            </span>
            <span className="topbar__breadcrumb-separator">/</span>
            <span>Command Center</span>
          </>
        )}
      </div>

      {/* Right: Actions */}
      <div className="topbar__actions">
        {/* Emergency Stop Indicator */}
        {emergencyStop && (
          <div
            className="status-badge status-badge--error emergency-active"
            style={{ cursor: 'default' }}
          >
            <AlertOctagon size={12} />
            EMERGENCY STOP
          </div>
        )}

        {/* Demo mode toggle */}
        <button
          className={`btn btn--sm ${demoMode ? 'btn--danger' : 'btn--ghost'}`}
          onClick={toggleDemoMode}
          title={demoMode ? 'Switch to Production' : 'Enable Demo Mode'}
          style={{ fontSize: 'var(--text-xs)' }}
        >
          {demoMode ? 'DEMO' : 'Live'}
        </button>

        {/* Currency selector */}
        <div style={{ position: 'relative' }}>
          <select
            className="form-input form-select"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyKey)}
            style={{
              padding: '4px 28px 4px 8px',
              fontSize: 'var(--text-xs)',
              height: 28,
              minWidth: 70,
              fontFamily: 'var(--font-mono)',
              fontWeight: 600,
            }}
          >
            {currencies.map((c) => (
              <option key={c.key} value={c.key}>
                {c.symbol} {c.code}
              </option>
            ))}
          </select>
        </div>

        {/* User menu */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            padding: '4px 8px',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: 'var(--radius-full)',
              background: 'var(--color-bg-elevated)',
              border: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <User size={12} />
          </div>
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
            {profile?.displayName || profile?.email || 'User'}
          </span>
          <button
            className="btn btn--ghost btn--sm"
            onClick={handleLogout}
            title="Sign out"
            style={{ marginLeft: 4 }}
          >
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
