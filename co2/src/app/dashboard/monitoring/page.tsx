'use client';

import React, { useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { useIoTStore } from '@/stores/iotStore';
import { useIndustryStore } from '@/stores/industryStore';
import { Activity, Wifi, WifiOff, Clock, Radio } from 'lucide-react';

export default function MonitoringPage() {
  const {
    co2_ppm, pump, approval, emergencyStop, status, isConnected, lastUpdated, history, wasteStreams
  } = useIoTStore();
  const { industryConfig, selectedIndustry } = useIndustryStore();

  const wasteRecords = useMemo(() => Object.values(wasteStreams || {}), [wasteStreams]);

  if (!industryConfig) return null;

  const isCO2 = selectedIndustry === 'co2';

  const sensorCards = isCO2
    ? [
        { label: 'CO₂ Concentration', value: isConnected && co2_ppm !== null ? `${co2_ppm}` : 'Awaiting Data', unit: 'ppm', isLive: isConnected && co2_ppm !== null, color: '#00FF50' },
        { label: 'Pump Actuator', value: pump ? 'RUNNING' : 'STOPPED', unit: '', isLive: isConnected, color: pump ? '#3B82F6' : undefined },
        { label: 'Hardware Approval', value: approval ? 'GRANTED' : 'REVOKED', unit: '', isLive: isConnected, color: approval ? '#22C55E' : '#EAB308' },
        { label: 'Emergency Interlock', value: emergencyStop ? 'ACTIVE' : 'NORMAL', unit: '', isLive: isConnected, isEmergency: emergencyStop, color: emergencyStop ? '#EF4444' : '#22C55E' },
        { label: 'Firmware Telemetry', value: status || (isConnected ? 'ONLINE' : 'OFFLINE'), unit: '', isLive: isConnected },
      ]
    : industryConfig.kpis.map((kpi, idx) => {
        const rec = wasteRecords[idx];
        const rawVal = rec ? (rec.value ?? rec.quantity ?? null) : null;
        return {
          label: kpi.label,
          value: rawVal !== null ? String(rawVal) : '—',
          unit: kpi.unit,
          isLive: isConnected && rawVal !== null,
          color: undefined,
          isEmergency: false,
        };
      });

  const chartData = isCO2
    ? history.length > 0
      ? history.map((h) => ({ time: h.time, value: h.value }))
      : co2_ppm !== null
      ? [{ time: 'Now', value: co2_ppm }]
      : []
    : wasteRecords.slice(-30).map((r, idx) => ({
        time: String(r.timestamp ?? r.time ?? `#${idx + 1}`),
        value: Number(r.value ?? r.quantity ?? 0) || 0,
      }));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Live Monitoring</h1>
          <p className="page-header__subtitle">
            Real-time telemetry stream from {industryConfig.shortName} ESP32 & IoT sensors
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
          {isConnected ? (
            <span className="status-badge status-badge--online">
              <Wifi size={10} /> Firebase Stream Active
            </span>
          ) : (
            <span className="status-badge status-badge--offline">
              <WifiOff size={10} /> Firebase Disconnected
            </span>
          )}
          {lastUpdated && (
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Clock size={10} />
              Last Packet: {new Date(lastUpdated).toLocaleTimeString()}
            </span>
          )}
        </div>
      </div>

      {/* Hardware Telemetry Summary */}
      {isCO2 && (
        <div
          className="card"
          style={{
            marginBottom: 'var(--space-6)',
            padding: 'var(--space-4) var(--space-6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 'var(--space-4)',
            background: 'var(--color-bg-secondary)',
            border: '1px solid var(--color-border)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(59, 130, 246, 0.15)',
                color: '#3B82F6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Radio size={18} />
            </div>
            <div>
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>ESP32 Node / Sensor Gateway</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)' }}>
                Target: <span className="font-mono">/iot</span> &bull; Protocol: WebSocket &bull; Sync: Immediate on change
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)' }}>Packets Captured</div>
              <div className="font-mono" style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-accent-primary)' }}>
                {history.length}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)' }}>Relay Status</div>
              <div className="font-mono" style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: approval ? '#22C55E' : '#EAB308' }}>
                {approval ? 'CLOSED (ON)' : 'OPEN (OFF)'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sensor cards */}
      <div className="grid-kpis" style={{ marginBottom: 'var(--space-6)' }}>
        {sensorCards.map((sensor, i) => (
          <div
            key={i}
            className={`kpi-card ${sensor.isEmergency ? 'emergency-active' : ''}`}
            style={sensor.isEmergency ? { borderColor: 'rgba(239,68,68,0.5)' } : undefined}
          >
            <div className="kpi-card__label">
              <Activity size={12} />
              {sensor.label}
              {sensor.isLive && <span className="status-dot status-dot--online" style={{ marginLeft: 4 }} />}
            </div>
            <div
              className="kpi-card__value"
              style={sensor.color ? { color: sensor.color } : sensor.isEmergency ? { color: 'var(--color-accent-error)' } : undefined}
            >
              {sensor.value ?? '—'}
              {sensor.unit && <span className="kpi-card__unit">{sensor.unit}</span>}
            </div>
            {!sensor.isLive && (
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)' }}>
                Awaiting IoT packet
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Trend chart */}
      <div className="chart-container">
        <div className="chart-container__header">
          <span className="chart-container__title">
            {isCO2 ? 'Live CO₂ Stream — Real-time Readings' : 'Sensor Trend'}
          </span>
          <span className="text-xs text-tertiary">
            {isCO2 ? `${history.length} readings received` : `${chartData.length} Firebase readings`}
          </span>
        </div>
        <div className="chart-container__body">
          {isCO2 && chartData.length === 0 ? (
            <div style={{ height: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-tertiary)', gap: 8 }}>
              <Activity size={28} style={{ opacity: 0.4 }} />
              <span>Awaiting stream packets from ESP32...</span>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="time" stroke="var(--color-text-tertiary)" fontSize={11} />
                <YAxis stroke="var(--color-text-tertiary)" fontSize={11} domain={['auto', 'auto']} />
                <Tooltip
                  contentStyle={{
                    background: 'var(--color-bg-elevated)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#00FF50"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#00FF50' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}

