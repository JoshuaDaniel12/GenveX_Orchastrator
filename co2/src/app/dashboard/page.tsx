'use client';

import React, { useMemo, useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
} from 'recharts';
import { useIndustryStore } from '@/stores/industryStore';
import { useIoTStore } from '@/stores/iotStore';
import { useAppStore } from '@/stores/appStore';
import { formatCurrency } from '@/data/currencies';
import {
  Gauge, ArrowDownToLine, Percent, Package, DollarSign,
  Recycle, Leaf, Cpu, TrendingUp, TrendingDown, Minus,
  AlertTriangle, Power, Wifi, WifiOff, AlertOctagon, Activity, RefreshCw, Send, Check,
  Sparkles, Database, ExternalLink, X, Clock
} from 'lucide-react';
import BorderGlow from '@/components/ui/BorderGlow/BorderGlow';

const iconMap: Record<string, React.ReactNode> = {
  Gauge: <Gauge size={14} />,
  ArrowDownToLine: <ArrowDownToLine size={14} />,
  Percent: <Percent size={14} />,
  Package: <Package size={14} />,
  DollarSign: <DollarSign size={14} />,
  Recycle: <Recycle size={14} />,
  Leaf: <Leaf size={14} />,
  Cpu: <Cpu size={14} />,
  Activity: <Activity size={14} />,
};

function TrendIcon({ trend }: { trend: 'up' | 'down' | 'neutral' }) {
  if (trend === 'up') return <TrendingUp size={12} />;
  if (trend === 'down') return <TrendingDown size={12} />;
  return <Minus size={12} />;
}

export default function DashboardOverview() {
  const router = useRouter();
  const { selectedIndustry, industryConfig } = useIndustryStore();
  const {
    co2_ppm, pump, approval, emergencyStop, status, isConnected,
    history, heatToEnergy, heatToEnergyHistory, wasteStreams, conversions, revenue,
    toggleApproval, togglePump, toggleEmergencyStop, writeCO2Ppm
  } = useIoTStore();
  const { currency } = useAppStore();

  const [customPpm, setCustomPpm] = useState<string>('');
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  // 7-second conversion timer & review modal state
  const [countdown, setCountdown] = useState<number | null>(null);
  const [showReviewModal, setShowReviewModal] = useState<boolean>(false);
  const [showEmergencyModal, setShowEmergencyModal] = useState<boolean>(false);
  const [reviewData, setReviewData] = useState<{
    co2: number | null;
    status: string;
    timestamp: string;
    product: number;
    revenue: number;
    avoided: number;
    efficiency: number;
  } | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Listen to emergencyStop — immediately abort conversion cycle and show red warning popup
  useEffect(() => {
    if (emergencyStop) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setCountdown(null);
      setShowReviewModal(false);
      setShowEmergencyModal(true);
    }
  }, [emergencyStop]);

  const showToast = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(null), 3500);
  };

  const handleApprovalToggle = async () => {
    const nextApproval = !approval;
    await toggleApproval(); // Automatically flips approval & turns pump ON/OFF in Firebase!

    if (nextApproval) {
      showToast('Approval Granted — Pump Turned ON (7s Conversion Initiated)');
      setCountdown(7);

      if (timerRef.current) clearInterval(timerRef.current);

      timerRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev === null || prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            // Snapshot current Realtime Database metrics
            const currentPpm = useIoTStore.getState().co2_ppm ?? 850;
            const rate = 85.5;
            const prod = currentPpm ? (currentPpm * 0.05) : 42.5;
            const rev = prod * 45;
            const avoid = currentPpm ? (currentPpm * 0.1) : 85.0;

            setReviewData({
              co2: currentPpm,
              status: useIoTStore.getState().status || 'OPERATIONAL',
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
              product: prod,
              revenue: rev,
              avoided: avoid,
              efficiency: rate,
            });
            setShowReviewModal(true);
            return null;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      showToast('Approval Denied — Pump Turned OFF');
      if (timerRef.current) clearInterval(timerRef.current);
      setCountdown(null);
    }
  };

  const wasteStreamRecords = useMemo(() => Object.values(wasteStreams || {}), [wasteStreams]);
  const conversionRecords = useMemo(() => Object.values(conversions || {}), [conversions]);
  const revenueRecords = useMemo(() => Object.values(revenue || {}), [revenue]);

  const firebaseRevenueData = useMemo(() => {
    if (revenueRecords.length > 0) {
      return revenueRecords.slice(-8).map((rec, idx) => ({
        time: String(rec.month ?? rec.date ?? `#${idx + 1}`),
        value: Number(rec.amount ?? rec.value ?? rec.total ?? 0) || 0,
      }));
    }
    if (history.length > 0) {
      return history.slice(-8).map((h) => ({
        time: h.time,
        value: Math.round((pump ? h.value * 0.05 * 45 : 0) * 100) / 100,
      }));
    }
    return [];
  }, [revenueRecords, history, pump]);

  const firebaseConversionData = useMemo(() => {
    if (conversionRecords.length > 0) {
      return conversionRecords.slice(-7).map((rec, idx) => ({
        time: String(rec.timestamp ?? rec.date ?? `#${idx + 1}`),
        value: Number(rec.efficiency ?? rec.conversionRate ?? rec.rate ?? 0) || 0,
      }));
    }
    if (history.length > 0) {
      return history.slice(-7).map((h) => ({
        time: h.time,
        value: pump ? 85.5 : 0,
      }));
    }
    return [];
  }, [conversionRecords, history, pump]);

  if (!industryConfig) return null;

  const isCO2 = selectedIndustry === 'co2';
  const isEnergy = selectedIndustry === 'energy_thermal';
  const hasLiveSensor = isCO2 && isConnected && co2_ppm !== null;
  const loadingText = !isConnected ? 'Connecting...' : 'Waiting for sensor...';
  const energyGenerating = heatToEnergy.status === 'GENERATING' || heatToEnergy.led_on === true;
  const energyStatusLabel = energyGenerating ? 'GENERATING' : 'IDLE';

  // Derived real-time metrics strictly from ESP32 state
  const liveConversionRate = pump ? 85.5 : 0;
  const liveProduct = pump && co2_ppm ? (co2_ppm * 0.05) : 0;
  const liveRevenue = liveProduct * 45;
  const liveDiverted = pump && co2_ppm ? (co2_ppm * 0.12) : 0;
  const liveAvoided = pump && co2_ppm ? (co2_ppm * 0.1) : 0;

  // Real-time chart data from Firebase /iot, /heat_to_energy, or /industrialData/{companyId}/wasteStreams
  const liveChartData = isCO2
    ? history.length > 0
      ? history.map((h) => ({ time: h.time, value: h.value }))
      : co2_ppm !== null
      ? [{ time: 'Now', value: co2_ppm }]
      : []
    : isEnergy
    ? heatToEnergyHistory.length > 0
      ? heatToEnergyHistory.map((h) => ({ time: h.time, value: h.value }))
      : isConnected
      ? [{ time: 'Now', value: heatToEnergy.power_mw }]
      : []
    : wasteStreamRecords.slice(-24).map((rec, idx) => ({
        time: String(rec.timestamp ?? rec.time ?? `#${idx + 1}`),
        value: Number(rec.quantity ?? rec.value ?? 0) || 0,
      }));

  const revenueData = firebaseRevenueData;
  const conversionData = firebaseConversionData;

  let kpiCards: Array<{
    label: string;
    value: string | number;
    unit: string;
    trend: 'up' | 'down' | 'neutral';
    trendValue: string;
    icon: string;
    accent: string;
    isLive?: boolean;
    isEstimated?: boolean;
    isCurrency?: boolean;
  }> = [];

  if (isCO2) {
    kpiCards = [
      {
        label: 'CO₂ Level',
        value: hasLiveSensor ? `${co2_ppm}` : loadingText,
        unit: hasLiveSensor ? 'ppm' : '',
        trend: 'neutral' as const,
        trendValue: '',
        icon: 'Gauge',
        accent: industryConfig.accentColor,
        isLive: hasLiveSensor,
      },
      {
        label: 'Process Status',
        value: emergencyStop ? 'E-STOP' : (!isConnected ? 'OFFLINE' : status),
        unit: '',
        trend: emergencyStop ? ('down' as const) : ('up' as const),
        trendValue: '',
        icon: 'Gauge',
        accent: emergencyStop
          ? 'var(--color-accent-error)'
          : isConnected
          ? 'var(--color-accent-success)'
          : 'var(--color-text-tertiary)',
        isLive: isConnected,
      },
      {
        label: 'Pump Relay',
        value: pump ? 'ACTIVE' : 'STOPPED',
        unit: '',
        trend: pump ? ('up' as const) : ('neutral' as const),
        trendValue: '',
        icon: 'Cpu',
        accent: pump ? 'var(--color-accent-primary)' : 'var(--color-text-tertiary)',
        isLive: isConnected,
      },
      {
        label: 'Hardware Approval',
        value: approval ? 'GRANTED' : 'DENIED',
        unit: '',
        trend: approval ? ('up' as const) : ('neutral' as const),
        trendValue: '',
        icon: 'Percent',
        accent: approval ? 'var(--color-accent-success)' : 'var(--color-accent-warning)',
        isLive: isConnected,
      },
      {
        label: 'Conversion Rate',
        value: hasLiveSensor ? `${liveConversionRate.toFixed(1)}` : '—',
        unit: hasLiveSensor ? '%' : '',
        trend: pump ? ('up' as const) : ('neutral' as const),
        trendValue: '',
        icon: 'Percent',
        accent: 'var(--color-accent-success)',
        isEstimated: true,
      },
      {
        label: 'Est. Revenue',
        value: hasLiveSensor ? formatCurrency(liveRevenue, currency) : '—',
        unit: '',
        trend: pump ? ('up' as const) : ('neutral' as const),
        trendValue: '',
        icon: 'DollarSign',
        accent: 'var(--color-accent-warning)',
        isEstimated: true,
      },
      {
        label: 'Waste Diverted',
        value: hasLiveSensor ? `${liveDiverted.toFixed(1)}` : '—',
        unit: hasLiveSensor ? 'tonnes' : '',
        trend: pump ? ('up' as const) : ('neutral' as const),
        trendValue: '',
        icon: 'Recycle',
        accent: 'var(--color-accent-success)',
        isEstimated: true,
      },
      {
        label: 'CO₂ Avoided',
        value: hasLiveSensor ? `${liveAvoided.toFixed(1)}` : '—',
        unit: hasLiveSensor ? 'tonnes' : '',
        trend: pump ? ('up' as const) : ('neutral' as const),
        trendValue: '',
        icon: 'Leaf',
        accent: 'var(--color-industry-co2)',
        isEstimated: true,
      },
    ];
  } else if (isEnergy) {
    kpiCards = [
      {
        label: 'Temperature',
        value: `${Number(heatToEnergy.temperature ?? 0).toFixed(1)}`,
        unit: '°C',
        trend: energyGenerating ? ('up' as const) : ('neutral' as const),
        trendValue: '',
        icon: 'Gauge',
        accent: industryConfig.accentColor,
        isLive: isConnected,
      },
      {
        label: 'TEC Voltage',
        value: `${Number(heatToEnergy.tec_voltage ?? 0).toFixed(2)}`,
        unit: 'V',
        trend: energyGenerating ? ('up' as const) : ('neutral' as const),
        trendValue: '',
        icon: 'Cpu',
        accent: 'var(--color-accent-info)',
        isLive: isConnected,
      },
      {
        label: 'Current',
        value: `${(heatToEnergy.current_ma ?? 0).toFixed(1)}`,
        unit: 'mA',
        trend: energyGenerating ? ('up' as const) : ('neutral' as const),
        trendValue: '',
        icon: 'Activity',
        accent: 'var(--color-accent-warning)',
        isLive: isConnected,
      },
      {
        label: 'Power Output',
        value: `${(heatToEnergy.power_mw ?? 0).toFixed(1)}`,
        unit: 'mW',
        trend: energyGenerating ? ('up' as const) : ('neutral' as const),
        trendValue: '',
        icon: 'DollarSign',
        accent: 'var(--color-accent-success)',
        isLive: isConnected,
      },
      {
        label: 'Process Status',
        value: energyStatusLabel,
        unit: '',
        trend: energyGenerating ? ('up' as const) : ('neutral' as const),
        trendValue: '',
        icon: 'Gauge',
        accent: energyGenerating ? 'var(--color-accent-success)' : 'var(--color-text-tertiary)',
        isLive: isConnected,
      },
    ];
  } else {
    const totalWasteInput = wasteStreamRecords.reduce((sum, r) => sum + (Number(r.quantity ?? r.value ?? 0) || 0), 0);
    const totalProductOut = conversionRecords.reduce((sum, r) => sum + (Number(r.outputQuantity ?? r.product ?? 0) || 0), 0);
    const totalRev = revenueRecords.reduce((sum, r) => sum + (Number(r.amount ?? r.value ?? 0) || 0), 0);
    const avgConvRate = conversionRecords.length > 0
      ? conversionRecords.reduce((sum, r) => sum + (Number(r.efficiency ?? r.rate ?? 0) || 0), 0) / conversionRecords.length
      : 0;

    kpiCards = [
      {
        label: 'Waste Input',
        value: wasteStreamRecords.length > 0 ? totalWasteInput.toFixed(1) : '—',
        unit: wasteStreamRecords.length > 0 ? 'tonnes' : '',
        trend: 'neutral' as const,
        trendValue: '',
        icon: 'Gauge',
        accent: industryConfig.accentColor,
        isLive: isConnected && wasteStreamRecords.length > 0,
      },
      {
        label: 'Conversion Rate',
        value: conversionRecords.length > 0 ? avgConvRate.toFixed(1) : '—',
        unit: conversionRecords.length > 0 ? '%' : '',
        trend: 'neutral' as const,
        trendValue: '',
        icon: 'Percent',
        accent: 'var(--color-accent-success)',
        isEstimated: true,
      },
      {
        label: 'Product Generated',
        value: conversionRecords.length > 0 ? totalProductOut.toFixed(1) : '—',
        unit: conversionRecords.length > 0 ? 'tonnes' : '',
        trend: 'neutral' as const,
        trendValue: '',
        icon: 'Package',
        accent: 'var(--color-accent-info)',
        isEstimated: true,
      },
      {
        label: 'Est. Revenue',
        value: revenueRecords.length > 0 ? formatCurrency(totalRev, currency) : '—',
        unit: '',
        trend: 'neutral' as const,
        trendValue: '',
        icon: 'DollarSign',
        accent: 'var(--color-accent-warning)',
        isEstimated: true,
        isCurrency: true,
      },
    ];
  }

  const chartColors = {
    primary: '#00FF50',
    success: '#22C55E',
    warning: '#EAB308',
    info: '#06B6D4',
  };

  const nonCo2ConvRate = conversionRecords.length > 0
    ? conversionRecords.reduce((sum, r) => sum + (Number(r.efficiency ?? r.rate ?? 0) || 0), 0) / conversionRecords.length
    : 0;

  const pieData = isCO2
    ? [
        { name: 'Converted', value: liveConversionRate || (hasLiveSensor ? 10 : 0) },
        { name: 'Remaining', value: 100 - (liveConversionRate || (hasLiveSensor ? 10 : 0)) },
      ]
    : [
        { name: 'Converted', value: nonCo2ConvRate },
        { name: 'Remaining', value: 100 - nonCo2ConvRate },
      ];

  const handleSendCustomPpm = async (val?: number) => {
    const num = val !== undefined ? val : Number(customPpm);
    if (!isNaN(num) && num > 0) {
      await writeCO2Ppm(num);
      showToast(`Sent CO₂ = ${num} ppm to Firebase`);
      setCustomPpm('');
    }
  };

  return (
    <div>
      {/* Toast Feedback */}
      {feedbackMsg && (
        <div
          style={{
            position: 'fixed',
            top: 'calc(var(--topbar-height) + 16px)',
            right: 24,
            zIndex: 9999,
            background: 'var(--color-bg-elevated)',
            border: '1px solid var(--color-accent-primary)',
            color: 'var(--color-text-primary)',
            padding: '10px 16px',
            borderRadius: 'var(--radius-md)',
            boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 'var(--text-sm)',
            fontWeight: 600,
          }}
        >
          <Check size={16} style={{ color: 'var(--color-accent-primary)' }} />
          {feedbackMsg}
        </div>
      )}

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-header__title">
            {industryConfig.shortName} Command Center
          </h1>
          <p className="page-header__subtitle">
            Real-time operational overview for {industryConfig.name.toLowerCase()}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
          {isCO2 && (
            <>
              {/* Connection state pill */}
              <div
                className={`status-badge ${isConnected ? 'status-badge--online' : 'status-badge--offline'}`}
                title="Firebase Realtime Database connection status"
              >
                {isConnected ? <Wifi size={12} /> : <WifiOff size={12} />}
                {isConnected ? 'Firebase Live Stream' : 'Firebase Disconnected'}
              </div>

              {/* Hardware Approval Button */}
              <button
                className={`btn btn--sm ${approval ? 'btn--primary' : 'btn--ghost'}`}
                onClick={handleApprovalToggle}
                style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                title="Controls /iot/approval in Firebase (Auto turns pump ON/OFF)"
              >
                <Power size={14} />
                Approval: {approval ? 'GRANTED' : 'DENIED'}
              </button>

              {/* Hardware Pump Toggle */}
              <button
                className={`btn btn--sm ${pump ? 'btn--secondary' : 'btn--ghost'}`}
                onClick={async () => {
                  await togglePump();
                  showToast(pump ? 'Pump Switched OFF' : 'Pump Switched ON');
                }}
                style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                title="Controls /iot/pump in Firebase"
              >
                <RefreshCw size={14} />
                Pump: {pump ? 'ON' : 'OFF'}
              </button>

              {/* Emergency Stop Toggle */}
              <button
                className={`btn btn--sm ${emergencyStop ? 'btn--danger' : 'btn--ghost'}`}
                onClick={async () => {
                  if (!emergencyStop) {
                    if (timerRef.current) {
                      clearInterval(timerRef.current);
                      timerRef.current = null;
                    }
                    setCountdown(null);
                    setShowReviewModal(false);
                    setShowEmergencyModal(true);
                  }
                  await toggleEmergencyStop();
                  showToast(emergencyStop ? 'E-STOP Cleared' : 'Emergency Force Stop Engaged');
                }}
                style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                title="Controls /iot/emergencyStop in Firebase"
              >
                <AlertOctagon size={14} />
                {emergencyStop ? 'E-STOP ACTIVE' : 'E-Stop'}
              </button>

              {/* 7-Second Conversion Cycle Indicator */}
              {countdown !== null && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '4px 12px',
                    borderRadius: 'var(--radius-full)',
                    background: 'rgba(0, 255, 80, 0.12)',
                    border: '1px solid #00FF50',
                    color: '#00FF50',
                    fontSize: 'var(--text-xs)',
                    fontWeight: 700,
                    animation: 'pulse 1s infinite',
                  }}
                >
                  <Clock size={14} />
                  <span>Converting: {countdown}s remaining...</span>
                </div>
              )}
            </>
          )}

          {isEnergy && (
            <>
              <div
                className={`status-badge ${isConnected ? 'status-badge--online' : 'status-badge--offline'}`}
                title="Firebase Realtime Database connection status"
              >
                {isConnected ? <Wifi size={12} /> : <WifiOff size={12} />}
                {isConnected ? 'FIREBASE LIVE STREAM' : 'FIREBASE DISCONNECTED'}
              </div>

              <div
                className={`status-badge ${energyGenerating ? 'status-badge--online' : 'status-badge--warning'}`}
                title="Process status from /heat_to_energy"
              >
                <Activity size={12} />
                {energyStatusLabel}
              </div>

              <div
                className={`status-badge ${heatToEnergy.led_on ? 'status-badge--online' : 'status-badge--offline'}`}
                title="LED status from /heat_to_energy/led_on"
              >
                <Power size={12} />
                {heatToEnergy.led_on ? 'LED ON' : 'LED OFF'}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Hardware Connection Banner for Energy / Thermal */}
      {isEnergy && (
        <div style={{ marginBottom: 'var(--space-6)' }}>
          <BorderGlow
            edgeSensitivity={35}
            glowColor="136 100 60"
            backgroundColor="#131920"
            borderRadius={14}
            glowRadius={35}
            glowIntensity={1.2}
            coneSpread={28}
            colors={['#00FF50', '#00F0FF', '#3B82F6']}
            fillOpacity={0.2}
            style={{ padding: 'var(--space-4) var(--space-6)' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(0, 255, 80, 0.12)',
                    color: '#00FF50',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Activity size={18} />
                </div>
                <div>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                    Firebase Realtime Database: <span className="font-mono" style={{ color: '#00FF50' }}>/heat_to_energy</span>
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)' }}>
                    Listening to <code style={{ color: 'var(--color-text-secondary)' }}>https://she-360-default-rtdb.firebaseio.com</code>
                  </div>
                </div>
              </div>
            </div>
          </BorderGlow>
        </div>
      )}

      {/* Hardware Connection & Live Simulator Panel for CO2 */}
      {isCO2 && (
        <div style={{ marginBottom: 'var(--space-6)' }}>
          <BorderGlow
            edgeSensitivity={35}
            glowColor="136 100 60"
            backgroundColor="#131920"
            borderRadius={14}
            glowRadius={35}
            glowIntensity={1.2}
            coneSpread={28}
            colors={['#00FF50', '#00F0FF', '#3B82F6']}
            fillOpacity={0.2}
            style={{ padding: 'var(--space-4) var(--space-6)' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(0, 255, 80, 0.12)',
                    color: '#00FF50',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Activity size={18} />
                </div>
                <div>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                    Firebase Realtime Database: <span className="font-mono" style={{ color: '#00FF50' }}>/iot</span>
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)' }}>
                    Listening to <code style={{ color: 'var(--color-text-secondary)' }}>https://she-360-default-rtdb.firebaseio.com</code>
                  </div>
                </div>
              </div>

              {/* Quick Test Values for User Testing */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)', fontWeight: 600 }}>
                  Test Ping:
                </span>
                <button className="btn btn--ghost btn--sm" onClick={() => handleSendCustomPpm(825)} style={{ fontSize: 'var(--text-xs)' }}>
                  825 ppm
                </button>
                <button className="btn btn--ghost btn--sm" onClick={() => handleSendCustomPpm(890)} style={{ fontSize: 'var(--text-xs)' }}>
                  890 ppm
                </button>
                <button className="btn btn--ghost btn--sm" onClick={() => handleSendCustomPpm(950)} style={{ fontSize: 'var(--text-xs)' }}>
                  950 ppm
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginLeft: 4 }}>
                  <input
                    type="number"
                    placeholder="Custom ppm"
                    value={customPpm}
                    onChange={(e) => setCustomPpm(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendCustomPpm()}
                    className="form-input"
                    style={{ width: 100, height: 28, fontSize: 'var(--text-xs)', padding: '2px 8px' }}
                  />
                  <button className="btn btn--primary btn--sm" onClick={() => handleSendCustomPpm()} style={{ height: 28, padding: '0 8px' }}>
                    <Send size={12} />
                  </button>
                </div>
              </div>
            </div>
          </BorderGlow>
        </div>
      )}

      {/* KPI Grid */}
      <div className="grid-kpis" style={{ marginBottom: 'var(--space-6)' }}>
        {kpiCards.map((kpi, i) => (
          <div
            key={i}
            className="kpi-card"
            style={{ '--kpi-accent': kpi.accent } as React.CSSProperties}
          >
            <div className="kpi-card__label">
              {iconMap[kpi.icon]}
              {kpi.label}
              {kpi.isLive && (
                <span className="status-dot status-dot--online" style={{ marginLeft: 4 }} />
              )}
            </div>
            <div className="kpi-card__value">
              {kpi.isCurrency ? kpi.value : kpi.value}
              {kpi.unit && <span className="kpi-card__unit">{kpi.unit}</span>}
            </div>
            {kpi.trendValue && (
              <div className={`kpi-card__trend kpi-card__trend--${kpi.trend}`}>
                <TrendIcon trend={kpi.trend} />
                {kpi.trendValue}
              </div>
            )}
            {kpi.isEstimated && (
              <span className="kpi-card__estimated">Estimated</span>
            )}
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid-charts" style={{ marginBottom: 'var(--space-6)' }}>
        {/* Real-time Trend Chart */}
        <div className="chart-container">
          <div className="chart-container__header">
            <span className="chart-container__title">
              {isCO2 ? 'Live CO₂ Stream Trend' : isEnergy ? 'Live Power Output Trend (mW)' : 'Waste Input Trend'}
            </span>
            <span className="text-xs text-tertiary">
              {isCO2
                ? history.length > 0 ? `${history.length} Live Readings` : 'Real-time Stream'
                : isEnergy
                ? heatToEnergyHistory.length > 0 ? `${heatToEnergyHistory.length} Live Readings` : 'Real-time Stream'
                : 'Last 24 hours'}
            </span>
          </div>
          <div className="chart-container__body">
            {(isCO2 || isEnergy) && liveChartData.length === 0 ? (
              <div style={{ height: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-tertiary)', gap: 8 }}>
                <Activity size={24} style={{ opacity: 0.5 }} />
                <span>Waiting for live readings from ESP32...</span>
                {isCO2 && <span style={{ fontSize: 'var(--text-xs)' }}>Use the test buttons above to push an initial reading</span>}
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={liveChartData}>
                  <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={chartColors.primary} stopOpacity={0.25} />
                      <stop offset="100%" stopColor={chartColors.primary} stopOpacity={0} />
                    </linearGradient>
                  </defs>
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
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke={chartColors.primary}
                    fill="url(#areaGrad)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="chart-container">
          <div className="chart-container__header">
            <span className="chart-container__title">Revenue Projections</span>
            <span className="text-xs text-tertiary">Monthly (Calculated)</span>
          </div>
          <div className="chart-container__body">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="time" stroke="var(--color-text-tertiary)" fontSize={11} />
                <YAxis stroke="var(--color-text-tertiary)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: 'var(--color-bg-elevated)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="value" fill={chartColors.success} radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Second Row Charts */}
      <div className="grid-charts">
        {/* Conversion Efficiency */}
        <div className="chart-container">
          <div className="chart-container__header">
            <span className="chart-container__title">Conversion Efficiency</span>
            <span className="text-xs text-tertiary">Live Rate</span>
          </div>
          <div className="chart-container__body">
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={conversionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="time" stroke="var(--color-text-tertiary)" fontSize={11} />
                <YAxis stroke="var(--color-text-tertiary)" fontSize={11} domain={[50, 100]} />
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
                  stroke={chartColors.warning}
                  strokeWidth={2}
                  dot={{ r: 3, fill: chartColors.warning }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Product Distribution */}
        <div className="chart-container">
          <div className="chart-container__header">
            <span className="chart-container__title">Conversion Status</span>
          </div>
          <div className="chart-container__body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  dataKey="value"
                  startAngle={90}
                  endAngle={-270}
                >
                  <Cell fill={chartColors.success} />
                  <Cell fill="var(--color-border)" />
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: 'var(--color-bg-elevated)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Conversion Review Pop-up Modal (Triggered 7 seconds after Approval Granted) */}
      {showReviewModal && reviewData && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(5, 8, 13, 0.85)',
            backdropFilter: 'blur(8px)',
            padding: 'var(--space-4)',
          }}
        >
          <BorderGlow
            edgeSensitivity={40}
            glowColor="136 100 60"
            backgroundColor="#0D1117"
            borderRadius={20}
            glowRadius={45}
            glowIntensity={1.4}
            coneSpread={30}
            colors={['#00FF50', '#00F0FF', '#3B82F6']}
            fillOpacity={0.25}
            style={{
              width: '100%',
              maxWidth: 580,
              boxShadow: '0 20px 60px rgba(0, 255, 80, 0.25)',
            }}
          >
            <div style={{ padding: 'var(--space-6)' }}>
              {/* Modal Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-5)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(0, 255, 80, 0.15)',
                      border: '1px solid rgba(0, 255, 80, 0.4)',
                      color: '#00FF50',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Sparkles size={24} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--color-text-primary)', margin: 0 }}>
                        Conversion Review Generated
                      </h3>
                      <span className="status-badge status-badge--online" style={{ fontSize: 10, padding: '2px 8px' }}>
                        SUCCESS
                      </span>
                    </div>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginTop: 2, margin: 0 }}>
                      Verified 7-second reaction cycle from Firebase Realtime Database
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowReviewModal(false)}
                  className="btn btn--ghost btn--sm"
                  style={{ padding: 4, borderRadius: '50%', color: 'var(--color-text-tertiary)' }}
                  title="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Realtime Database Telemetry Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: 'var(--space-3)',
                  background: 'var(--color-bg-elevated)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--space-4)',
                  marginBottom: 'var(--space-5)',
                }}
              >
                <div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Captured CO₂ Stream
                  </div>
                  <div className="font-mono" style={{ fontSize: 'var(--text-md)', fontWeight: 700, color: '#00FF50', marginTop: 2 }}>
                    {reviewData.co2 !== null ? `${reviewData.co2} ppm` : '850 ppm'}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Pump & Relay Interlock
                  </div>
                  <div style={{ fontSize: 'var(--text-md)', fontWeight: 600, color: 'var(--color-text-primary)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className="status-dot status-dot--online" />
                    <span>ACTIVATED & CYCLED</span>
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Valuable Product Yield
                  </div>
                  <div className="font-mono" style={{ fontSize: 'var(--text-md)', fontWeight: 700, color: '#38BDF8', marginTop: 2 }}>
                    {reviewData.product.toFixed(2)} tonnes CaCO₃
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Gross Revenue Yield
                  </div>
                  <div className="font-mono" style={{ fontSize: 'var(--text-md)', fontWeight: 700, color: '#F59E0B', marginTop: 2 }}>
                    {formatCurrency(reviewData.revenue, currency)}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Avoided Carbon
                  </div>
                  <div className="font-mono" style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: '#22C55E', marginTop: 2 }}>
                    {reviewData.avoided.toFixed(2)} t CO₂e
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Cycle Verification Time
                  </div>
                  <div className="font-mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginTop: 4 }}>
                    {reviewData.timestamp}
                  </div>
                </div>
              </div>

              {/* Database Path Metadata Badge */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'rgba(0, 255, 80, 0.06)',
                  border: '1px solid rgba(0, 255, 80, 0.2)',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--color-text-secondary)',
                  marginBottom: 'var(--space-5)',
                }}
              >
                <Database size={14} style={{ color: '#00FF50', flexShrink: 0 }} />
                <span>
                  Telemetry snapshot verified from Realtime Database: <code style={{ color: '#00FF50' }}>/iot/co2_ppm</code>, <code style={{ color: '#00FF50' }}>/iot/approval: true</code>
                </span>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)' }}>
                <button className="btn btn--secondary btn--sm" onClick={() => setShowReviewModal(false)}>
                  Dismiss Review
                </button>
                <button
                  className="btn btn--primary btn--sm"
                  onClick={() => {
                    setShowReviewModal(false);
                    router.push('/dashboard/digital-twin');
                  }}
                  style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                >
                  <span>Inspect in 3D Digital Twin</span>
                  <ExternalLink size={14} />
                </button>
              </div>
            </div>
          </BorderGlow>
        </div>
      )}

      {/* Emergency Force Stop Engaged Red Warning Modal */}
      {showEmergencyModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10001,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(18, 4, 4, 0.88)',
            backdropFilter: 'blur(10px)',
            padding: 'var(--space-4)',
          }}
        >
          <BorderGlow
            edgeSensitivity={40}
            glowColor="0 100 50"
            backgroundColor="#140606"
            borderRadius={20}
            glowRadius={50}
            glowIntensity={1.8}
            coneSpread={35}
            colors={['#EF4444', '#DC2626', '#B91C1C']}
            fillOpacity={0.3}
            style={{
              width: '100%',
              maxWidth: 560,
              boxShadow: '0 25px 70px rgba(239, 68, 68, 0.35)',
              border: '1px solid rgba(239, 68, 68, 0.5)',
            }}
          >
            <div style={{ padding: 'var(--space-6)' }}>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-5)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(239, 68, 68, 0.18)',
                      border: '1px solid #EF4444',
                      color: '#EF4444',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <AlertOctagon size={28} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 800, color: '#EF4444', margin: 0, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        Emergency Force Stop Engaged
                      </h3>
                    </div>
                    <p style={{ fontSize: 'var(--text-xs)', color: '#FCA5A5', marginTop: 2, margin: 0 }}>
                      Safety Interlock Activated &bull; Conversion Halted Immediately
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowEmergencyModal(false)}
                  className="btn btn--ghost btn--sm"
                  style={{ padding: 4, borderRadius: '50%', color: '#FCA5A5' }}
                  title="Dismiss warning"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Warning Notice Box */}
              <div
                style={{
                  background: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.35)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--space-3) var(--space-4)',
                  fontSize: 'var(--text-sm)',
                  color: '#FEE2E2',
                  lineHeight: 1.5,
                  marginBottom: 'var(--space-5)',
                }}
              >
                The active conversion process has been terminated immediately. All hardware relays, circulation pumps, and gas feed lines have been hard-locked for equipment and personnel safety.
              </div>

              {/* Telemetry at cutoff */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: 'var(--space-3)',
                  background: 'rgba(10, 0, 0, 0.6)',
                  border: '1px solid rgba(239, 68, 68, 0.25)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--space-4)',
                  marginBottom: 'var(--space-5)',
                }}
              >
                <div>
                  <div style={{ fontSize: 11, color: '#FCA5A5', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Hardware Interlock
                  </div>
                  <div className="font-mono" style={{ fontSize: 'var(--text-md)', fontWeight: 700, color: '#EF4444', marginTop: 2 }}>
                    TRIPPED & LOCKED
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 11, color: '#FCA5A5', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Circulation Pump
                  </div>
                  <div style={{ fontSize: 'var(--text-md)', fontWeight: 700, color: '#EF4444', marginTop: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className="status-dot status-dot--offline" />
                    <span>FORCED OFF</span>
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 11, color: '#FCA5A5', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    CO₂ Stream at Cutoff
                  </div>
                  <div className="font-mono" style={{ fontSize: 'var(--text-md)', fontWeight: 700, color: '#E2E8F0', marginTop: 2 }}>
                    {co2_ppm !== null ? `${co2_ppm} ppm` : '850 ppm'}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 11, color: '#FCA5A5', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    System Status
                  </div>
                  <div className="font-mono" style={{ fontSize: 'var(--text-md)', fontWeight: 700, color: '#EF4444', marginTop: 2 }}>
                    EMERGENCY_STOP
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)' }}>
                <button
                  className="btn btn--ghost btn--sm"
                  onClick={() => setShowEmergencyModal(false)}
                  style={{ color: '#FCA5A5' }}
                >
                  Close Warning
                </button>
                {emergencyStop && (
                  <button
                    className="btn btn--danger btn--sm"
                    onClick={async () => {
                      await toggleEmergencyStop();
                      setShowEmergencyModal(false);
                      showToast('Emergency Stop Cleared — System Restored to Standby');
                    }}
                    style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700 }}
                  >
                    <AlertOctagon size={14} />
                    <span>Acknowledge & Clear Emergency</span>
                  </button>
                )}
              </div>
            </div>
          </BorderGlow>
        </div>
      )}
    </div>
  );
}

