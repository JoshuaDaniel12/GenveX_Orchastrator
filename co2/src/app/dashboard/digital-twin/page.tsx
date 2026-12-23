'use client';

import React, { Suspense, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { useIndustryStore } from '@/stores/industryStore';
import { useDigitalTwinStore } from '@/stores/digitalTwinStore';
import { useIoTStore } from '@/stores/iotStore';
import { useIndustrialTelemetry } from '@/hooks/useIndustrialTelemetry';
import {
  Play, Pause, RotateCcw, AlertOctagon,
  Gem, Flame, Zap, Building2, Sprout,
} from 'lucide-react';
import styles from './digital-twin.module.css';

// Dynamic imports for distinct 3D scenes for each individual process
const CO2Scene = dynamic(() => import('@/components/digital-twin/scenes/CO2Scene'), { ssr: false });
const SyntheticMethaneScene = dynamic(() => import('@/components/digital-twin/scenes/SyntheticMethaneScene'), { ssr: false });
const EMethaneScene = dynamic(() => import('@/components/digital-twin/scenes/EMethaneScene'), { ssr: false });
const CarbonCuredConcreteScene = dynamic(() => import('@/components/digital-twin/scenes/CarbonCuredConcreteScene'), { ssr: false });
const MicroalgaeBiomassScene = dynamic(() => import('@/components/digital-twin/scenes/MicroalgaeBiomassScene'), { ssr: false });
const ThermoElectricScene = dynamic(() => import('@/components/digital-twin/scenes/ThermoelectricScene'), { ssr: false });

const SteelScene = dynamic(() => import('@/components/digital-twin/scenes/SteelScene'), { ssr: false });
const EnergyScene = dynamic(() => import('@/components/digital-twin/scenes/EnergyScene'), { ssr: false });
const AluminumScene = dynamic(() => import('@/components/digital-twin/scenes/AluminumScene'), { ssr: false });

const SPEED_OPTIONS = [0.5, 1, 2, 4];

const CO2_SUBTABS = [
  { id: 'mineral_carbonation', name: 'Mineral Carbonation', icon: <Gem size={15} /> },
  { id: 'synthetic_methane', name: 'Synthetic Methane', icon: <Flame size={15} /> },
  { id: 'e_methane', name: 'E-Methane', icon: <Zap size={15} /> },
  { id: 'carbon_cured_concrete', name: 'Carbon-Cured Concrete', icon: <Building2 size={15} /> },
  { id: 'microalgae_biomass', name: 'Microalgae Biomass', icon: <Sprout size={15} /> },
];

export default function DigitalTwinPage() {
  const { selectedIndustry, industryConfig } = useIndustryStore();
  const [selectedCO2Process, setSelectedCO2Process] = useState<string>('mineral_carbonation');

  const {
    isRunning, isPaused, speed, selectedEquipment,
    conversionProgress, outputScenario,
    start, pause, resume, reset, setSpeed, selectEquipment, setOutputScenario,
  } = useDigitalTwinStore();
  const { co2_ppm, pump, emergencyStop, approval, isConnected } = useIoTStore();

  const isCO2 = selectedIndustry === 'co2';

  // Active conversion process definition
  const activeProcess = useMemo(() => {
    if (!industryConfig) return null;
    if (isCO2) {
      return (
        industryConfig.conversionProcesses.find((p) => p.id === selectedCO2Process) ||
        industryConfig.conversionProcesses[0]
      );
    }
    return industryConfig.conversionProcesses[0];
  }, [industryConfig, isCO2, selectedCO2Process]);

  // Live benchmark telemetry — the same engine powers the 3D gauges.
  const telemetry = useIndustrialTelemetry(activeProcess?.id ?? '');

  // Select 3D Scene Component dynamically per subtab
  const SceneComponent = useMemo(() => {
    if (isCO2) {
      switch (selectedCO2Process) {
        case 'mineral_carbonation':
          return CO2Scene;
        case 'synthetic_methane':
          return SyntheticMethaneScene;
        case 'e_methane':
          return EMethaneScene;
        case 'carbon_cured_concrete':
          return CarbonCuredConcreteScene;
        case 'microalgae_biomass':
          return MicroalgaeBiomassScene;
        default:
          return CO2Scene;
      }
    }
    switch (selectedIndustry) {
      case 'steel_iron':
        return SteelScene;
      case 'energy_thermal':
        return EnergyScene;
      case 'aluminum':
        return AluminumScene;
      case 'thermoelectric':
        return ThermoElectricScene;
      default:
        return null;
    }
  }, [selectedIndustry, isCO2, selectedCO2Process]);

  const equipmentInfo = useMemo(() => {
    if (!selectedEquipment || !industryConfig) return null;
    return industryConfig.equipment.find((e) => e.id === selectedEquipment);
  }, [selectedEquipment, industryConfig]);

  if (!industryConfig || !SceneComponent) return null;

  // Output scenario options for Energy and Aluminum
  const hasOutputScenarios = selectedIndustry === 'energy_thermal' || selectedIndustry === 'aluminum';
  const outputOptions =
    selectedIndustry === 'energy_thermal'
      ? [
          { id: 'concrete', label: 'Low-Carbon Concrete' },
          { id: 'bricks', label: 'Geopolymer Bricks' },
          { id: 'stabilizer', label: 'Soil Stabilizer' },
        ]
      : selectedIndustry === 'aluminum'
      ? [
          { id: 'bricks', label: 'Construction Bricks' },
          { id: 'pigments', label: 'Paint Pigments' },
          { id: 'ceramic', label: 'Ceramic Fillers' },
        ]
      : [];

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-header__title">
            {industryConfig.shortName} Digital Twin
          </h1>
          <p className="page-header__subtitle">
            Interactive 3D simulation — {activeProcess?.name || industryConfig.conversionProcesses[0]?.name}
          </p>
        </div>
        {emergencyStop && (
          <div className="status-badge status-badge--error emergency-active">
            <AlertOctagon size={10} />
            EMERGENCY STOP ACTIVE
          </div>
        )}
      </div>

      {/* CO2 Process Subtabs */}
      {isCO2 && (
        <div className={styles.subtabGroup}>
          {CO2_SUBTABS.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.subtabBtn} ${selectedCO2Process === tab.id ? styles.subtabBtnActive : ''}`}
              onClick={() => {
                setSelectedCO2Process(tab.id);
                selectEquipment(null);
              }}
            >
              {tab.icon}
              <span>{tab.name}</span>
            </button>
          ))}
        </div>
      )}

      {/* Output scenario selector for Energy/Aluminum */}
      {hasOutputScenarios && (
        <div className={styles.scenarioSelector}>
          <span className={styles.scenarioLabel}>Output Product:</span>
          {outputOptions.map((opt) => (
            <button
              key={opt.id}
              className={`btn btn--sm ${outputScenario === opt.id ? 'btn--primary' : 'btn--secondary'}`}
              onClick={() => setOutputScenario(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      <div className={styles.twinLayout}>
        {/* 3D Viewport */}
        <div className={styles.viewportWrapper}>
          <div className="viewport-container" style={{ height: 520 }}>
            <Suspense
              fallback={
                <div className={styles.loadingScene}>
                  <div className={styles.spinner} />
                  <p>Loading {activeProcess?.name || industryConfig.shortName} 3D simulation...</p>
                </div>
              }
            >
              <SceneComponent />
            </Suspense>

            {/* Sensor values overlay (left) */}
            <div className="viewport-sensor-panel">
              <div className={styles.sensorTitle}>
                {isCO2 ? `${activeProcess?.name} Feed` : 'Live Sensors'}
              </div>
              {isCO2 && (
                <>
                  <div className={styles.sensorRow}>
                    <span>CO₂ Feed</span>
                    <span className={styles.sensorValue}>
                      {isConnected && co2_ppm !== null ? `${co2_ppm} ppm` : '—'}
                    </span>
                  </div>
                  <div className={styles.sensorRow}>
                    <span>Process Loop</span>
                    <span className={`status-badge ${pump ? 'status-badge--online' : 'status-badge--offline'}`}>
                      {pump ? 'RUNNING' : 'STOPPED'}
                    </span>
                  </div>
                  <div className={styles.sensorRow}>
                    <span>Approval</span>
                    <span className={`status-badge ${approval ? 'status-badge--online' : 'status-badge--warning'}`}>
                      {approval ? 'GRANTED' : 'DENIED'}
                    </span>
                  </div>
                </>
              )}
              {!isCO2 && (
                <div className={styles.sensorRow}>
                  <span>Process Status</span>
                  <span className={`status-badge ${isRunning && !emergencyStop ? 'status-badge--online' : 'status-badge--offline'}`}>
                    {emergencyStop ? 'E-STOP' : isRunning ? 'RUNNING' : 'STANDBY'}
                  </span>
                </div>
              )}

              {/* Live industrial benchmark readings shared with the 3D gauges */}
              {telemetry.benchmark && (
                <>
                  <div className={styles.sensorRow} style={{ borderTop: '1px solid var(--color-border)', paddingTop: 6 }}>
                    <span>Benchmark</span>
                    <span className="font-mono text-xs text-tertiary" style={{ textAlign: 'right', maxWidth: 150 }}>
                      {telemetry.benchmark.capacity}
                    </span>
                  </div>
                  {telemetry.benchmark.instruments.map((inst) => {
                    const v = telemetry.values[inst.id];
                    const level = telemetry.alarms[inst.id] ?? 'normal';
                    const color =
                      level === 'critical'
                        ? '#FF6B61'
                        : level === 'high'
                          ? '#E5A83A'
                          : level === 'low'
                            ? '#5B9FD6'
                            : inst.color;
                    return (
                      <div className={styles.sensorRow} key={inst.id}>
                        <span>{inst.label}</span>
                        <span className="font-mono text-xs" style={{ color }}>
                          {v === undefined ? '—' : `${v.toFixed(inst.decimals ?? 1)} ${inst.unit}`}
                        </span>
                      </div>
                    );
                  })}
                  {telemetry.anyAlarm && !emergencyStop && (
                    <div className={styles.sensorRow}>
                      <span className="status-badge status-badge--warning">OUT OF RANGE</span>
                      <span className="text-xs text-tertiary">Check process</span>
                    </div>
                  )}
                </>
              )}

              <div className={styles.sensorRow}>
                <span>Efficiency</span>
                <span className="font-mono text-xs" style={{ color: '#00FF50' }}>
                  {activeProcess?.typicalEfficiency ?? 85}%
                </span>
              </div>
              <div className={styles.sensorRow}>
                <span>Output Target</span>
                <span className="text-xs" style={{ color: 'var(--color-text-secondary)', maxWidth: 100, textAlign: 'right' }}>
                  {activeProcess?.outputProduct}
                </span>
              </div>
              {!isConnected && (
                <div className={styles.sensorRow} style={{ marginTop: 8 }}>
                  <span className="status-dot status-dot--offline" />
                  <span className="text-xs text-tertiary">Firebase Syncing</span>
                </div>
              )}
            </div>

            {/* Controls overlay (bottom) */}
            <div className="viewport-controls">
              {!isRunning ? (
                <button className="btn btn--success btn--sm" onClick={start} disabled={emergencyStop}>
                  <Play size={14} />
                  Start
                </button>
              ) : isPaused ? (
                <button className="btn btn--primary btn--sm" onClick={resume} disabled={emergencyStop}>
                  <Play size={14} />
                  Resume
                </button>
              ) : (
                <button className="btn btn--secondary btn--sm" onClick={pause}>
                  <Pause size={14} />
                  Pause
                </button>
              )}
              <button className="btn btn--secondary btn--sm" onClick={reset}>
                <RotateCcw size={14} />
              </button>

              <div className={styles.speedGroup}>
                {SPEED_OPTIONS.map((s) => (
                  <button
                    key={s}
                    className={`${styles.speedBtn} ${speed === s ? styles.speedBtnActive : ''}`}
                    onClick={() => setSpeed(s)}
                  >
                    {s}x
                  </button>
                ))}
              </div>

              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{
                    width: `${conversionProgress}%`,
                    backgroundColor: emergencyStop ? 'var(--color-accent-error)' : 'var(--color-accent-success)',
                  }}
                />
              </div>
              <span className="text-xs font-mono" style={{ minWidth: 36, textAlign: 'right' }}>
                {Math.round(conversionProgress)}%
              </span>
            </div>
          </div>
        </div>

        {/* Process & Equipment info panel (right side) */}
        <div className={styles.infoPanel}>
          <h3 className={styles.infoPanelTitle}>Process Overview</h3>
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <div style={{ fontWeight: 700, fontSize: 'var(--text-md)', color: 'var(--color-text-primary)' }}>
              {activeProcess?.name}
            </div>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginTop: 4, lineHeight: 1.5 }}>
              {activeProcess?.description}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginTop: 'var(--space-3)', padding: 'var(--space-2) 0', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)' }}>
                <span style={{ color: 'var(--color-text-tertiary)' }}>Input Feed</span>
                <span style={{ fontWeight: 600 }}>{activeProcess?.inputWaste}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)' }}>
                <span style={{ color: 'var(--color-text-tertiary)' }}>Target Product</span>
                <span style={{ fontWeight: 600, color: 'var(--color-accent-primary)' }}>{activeProcess?.outputProduct}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)' }}>
                <span style={{ color: 'var(--color-text-tertiary)' }}>Typical Efficiency</span>
                <span className="font-mono">{activeProcess?.typicalEfficiency}%</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)' }}>
                <span style={{ color: 'var(--color-text-tertiary)' }}>Capacity</span>
                <span className="font-mono">{activeProcess?.typicalThroughput}</span>
              </div>
            </div>
          </div>

          {/* Equipment Details when clicked in 3D */}
          {equipmentInfo && (
            <div className={styles.equipmentDetails} style={{ marginBottom: 'var(--space-4)' }}>
              <h4 className={styles.infoPanelTitle}>Inspected Equipment</h4>
              <div className={styles.equipmentName}>{equipmentInfo.name}</div>
              <div className={styles.equipmentType}>{equipmentInfo.type}</div>
              <p className={styles.equipmentDesc}>{equipmentInfo.description}</p>
            </div>
          )}

          {/* Process stages for the selected subtab */}
          <div>
            <h4 className={styles.infoPanelTitle}>Process Flow Stages</h4>
            <div className={styles.stageList}>
              {activeProcess?.stages.map((stage, i) => (
                <div key={stage.id} className={styles.stageItem}>
                  <div className={styles.stageNumber}>{i + 1}</div>
                  <div>
                    <div className={styles.stageName}>{stage.name}</div>
                    <div className={styles.stageDesc}>{stage.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
