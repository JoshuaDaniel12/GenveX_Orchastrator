'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useDigitalTwinStore } from '@/stores/digitalTwinStore';
import { useIoTStore } from '@/stores/iotStore';
import {
  alarmFor,
  computeProcessTelemetry,
  getProcessBenchmark,
  type AlarmLevel,
  type BenchmarkInstrument,
  type ProcessBenchmark,
} from '@/data/industrialBenchmarks';

interface TelemetryResult {
  benchmark: ProcessBenchmark | null;
  values: Record<string, number>;
  active: boolean;
  alarms: Record<string, AlarmLevel>;
  anyAlarm: boolean;
  value: (id: string, fallback?: number) => number;
  instrument: (id: string) => BenchmarkInstrument | undefined;
}

/**
 * Single telemetry engine shared by the 3D scene and the page HUD.
 *
 * Real Firebase readings win when they exist (per-industry branches such as
 * /iot/steel/crusher_load, plus the legacy /iot/co2_ppm feed). When the plant
 * is running without sensors the function falls back to a deterministic
 * design-envelope simulation so gauges never sit frozen.
 */
export function useIndustrialTelemetry(processId: string): TelemetryResult {
  const benchmark = useMemo(() => getProcessBenchmark(processId), [processId]);

  const isRunning = useDigitalTwinStore((s) => s.isRunning);
  const isPaused = useDigitalTwinStore((s) => s.isPaused);
  const speed = useDigitalTwinStore((s) => s.speed);
  const setTelemetry = useDigitalTwinStore((s) => s.setTelemetry);
  const setConversionProgress = useDigitalTwinStore((s) => s.setConversionProgress);

  const co2Ppm = useIoTStore((s) => s.co2_ppm);
  const pump = useIoTStore((s) => s.pump);
  const emergencyStop = useIoTStore((s) => s.emergencyStop);
  const industrySensors = useIoTStore((s) => s.industrySensors);

  const isCO2Process = benchmark?.industry === 'co2';
  const active =
    !!benchmark &&
    (isCO2Process ? pump || isRunning : isRunning) &&
    !isPaused &&
    !emergencyStop;

  const [values, setValues] = useState<Record<string, number>>(() => {
    if (!benchmark) return {};
    return computeProcessTelemetry(benchmark, {
      active: false,
      co2Ppm: null,
      industrySensors: {},
      seconds: 0,
      speed: 1,
    });
  });

  // Mutable context keeps a single stable interval while still seeing the
  // latest Firebase values and run state.
  const contextRef = useRef({ active, co2Ppm, industrySensors, speed });
  contextRef.current = { active, co2Ppm, industrySensors, speed };
  const elapsedRef = useRef(0);

  useEffect(() => {
    if (!benchmark) return;

    const tick = () => {
      const ctx = contextRef.current;
      elapsedRef.current += 1.2 * Math.max(0.25, ctx.speed);
      const next = computeProcessTelemetry(benchmark, {
        active: ctx.active,
        co2Ppm: ctx.co2Ppm,
        industrySensors: ctx.industrySensors,
        seconds: elapsedRef.current,
        speed: ctx.speed,
      });

      setValues(next);
      setTelemetry(next);

      const conversion = benchmark.instruments.find((i) => i.kind === 'conversion');
      if (conversion) {
        setConversionProgress(
          ctx.active ? Math.max(0, Math.min(100, Math.round(next[conversion.id]))) : 0
        );
      }

      const temp = benchmark.instruments.find((i) => i.kind === 'temperature');
      const press = benchmark.instruments.find((i) => i.kind === 'pressure');
      const flow = benchmark.instruments.find((i) => i.kind === 'flow');
      useDigitalTwinStore.setState({
        temperatureC: temp ? next[temp.id] : 24.5,
        pressureBar: press ? next[press.id] : 1.0,
        flowRateLpm: flow ? next[flow.id] : 0,
      });
    };

    tick();
    const interval = window.setInterval(tick, 1200);
    return () => window.clearInterval(interval);
  }, [benchmark, setConversionProgress, setTelemetry]);

  // Treat an operator start/stop as an immediate event rather than waiting
  // for the next scheduled sample.
  const wasActiveRef = useRef(active);
  useEffect(() => {
    if (wasActiveRef.current === active) return;
    wasActiveRef.current = active;
    if (!benchmark) return;
    const next = computeProcessTelemetry(benchmark, {
      active,
      co2Ppm,
      industrySensors,
      seconds: elapsedRef.current,
      speed,
    });
    setValues(next);
    setTelemetry(next);
    if (!active) setConversionProgress(0);
  }, [active, benchmark, co2Ppm, industrySensors, setConversionProgress, setTelemetry, speed]);

  const alarms = useMemo(() => {
    const result: Record<string, AlarmLevel> = {};
    if (!benchmark) return result;
    for (const inst of benchmark.instruments) {
      result[inst.id] = active ? alarmFor(inst, values[inst.id]) : 'normal';
    }
    return result;
  }, [active, benchmark, values]);

  const instrument = (id: string) => benchmark?.instruments.find((i) => i.id === id);

  return {
    benchmark,
    values,
    active,
    alarms,
    anyAlarm: Object.values(alarms).some((level) => level === 'critical' || level === 'high'),
    value: (id, fallback = 0) => values[id] ?? fallback,
    instrument,
  };
}
