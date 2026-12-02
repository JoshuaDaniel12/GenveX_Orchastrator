'use client';

import React from 'react';
import { useIndustryStore } from '@/stores/industryStore';
import { useIoTStore } from '@/stores/iotStore';
import RoleGuard from '@/components/auth/RoleGuard';
import { Cpu, Wifi, WifiOff, AlertTriangle, Clock, Settings } from 'lucide-react';

export default function IoTDevicesPage() {
  const { industryConfig } = useIndustryStore();
  const { isConnected } = useIoTStore();

  if (!industryConfig) return null;

  return (
    <RoleGuard
      allowedRoles={['super_admin', 'admin']}
      fallback={
        <div style={{ textAlign: 'center', padding: 'var(--space-12)' }}>
          <AlertTriangle size={32} style={{ color: 'var(--color-accent-warning)' }} />
          <p style={{ marginTop: 'var(--space-3)', color: 'var(--color-text-secondary)' }}>
            Insufficient permissions to manage IoT devices.
          </p>
        </div>
      }
    >
      <div>
        <div className="page-header">
          <div>
            <h1 className="page-header__title">IoT Devices</h1>
            <p className="page-header__subtitle">
              Manage and monitor IoT devices for {industryConfig.name}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            {isConnected ? (
              <span className="status-badge status-badge--online"><Wifi size={10} /> Firebase Connected</span>
            ) : (
              <span className="status-badge status-badge--offline"><WifiOff size={10} /> Offline</span>
            )}
          </div>
        </div>

        {/* Registered equipment as devices */}
        <div className="card" style={{ overflow: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Device ID</th>
                <th>Name</th>
                <th>Type</th>
                <th>Description</th>
                <th>Sensors</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {industryConfig.equipment.map((eq) => (
                <tr key={eq.id}>
                  <td className="font-mono" style={{ fontSize: 'var(--text-xs)' }}>{eq.id}</td>
                  <td style={{ fontWeight: 600 }}>{eq.name}</td>
                  <td>{eq.type}</td>
                  <td style={{ color: 'var(--color-text-secondary)', maxWidth: 240 }}>{eq.description}</td>
                  <td>{eq.sensors?.join(', ') || '—'}</td>
                  <td>
                    <span className={`status-badge ${isConnected ? 'status-badge--online' : 'status-badge--offline'}`}>
                      {isConnected ? 'Online' : 'Offline'}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn--ghost btn--sm"><Settings size={12} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Firebase paths */}
        <div className="card" style={{ marginTop: 'var(--space-5)' }}>
          <h3 className="card-title">Firebase Realtime Database Paths</h3>
          <div style={{ marginTop: 'var(--space-3)' }}>
            {Object.entries(industryConfig.iotPaths).map(([key, path]) => (
              <div key={key} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', padding: '6px 0', borderBottom: '1px solid var(--color-border)' }}>
                <span style={{ color: 'var(--color-text-secondary)' }}>{key}</span>
                <span className="font-mono" style={{ fontSize: 'var(--text-xs)' }}>{path}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RoleGuard>
  );
}
