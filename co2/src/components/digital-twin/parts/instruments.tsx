'use client';

import React, { useMemo, useRef } from 'react';
import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { BenchmarkInstrument } from '@/data/industrialBenchmarks';
import { COLORS, MAT, clamp01 } from './materials';

type Vec3 = [number, number, number];

export function EquipmentTag({
  position,
  tag,
  name,
  status,
  active = false,
  alarm = false,
  selected = false,
  compact = false,
  accent = '#43D18B',
}: {
  position: Vec3;
  tag: string;
  name?: string;
  status?: string;
  active?: boolean;
  alarm?: boolean;
  selected?: boolean;
  compact?: boolean;
  accent?: string;
}) {
  const border = selected ? '#F0F5F7' : alarm ? COLORS.safetyRed : active ? accent : '#3A454D';
  const statusColor = alarm ? '#FF6B61' : active ? accent : '#8B98A2';
  return (
    <Html position={position} center distanceFactor={14} zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
      <div
        style={{
          background: 'rgba(10,14,17,0.92)',
          border: `1px solid ${border}`,
          borderRadius: 3,
          padding: compact ? '2px 6px' : '4px 8px',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          whiteSpace: 'nowrap',
          boxShadow: '0 4px 14px rgba(0,0,0,0.5)',
          lineHeight: 1.25,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: compact ? 8 : 9, color: '#75838D', letterSpacing: '0.08em' }}>{tag}</span>
          <span style={{ width: 4, height: 4, borderRadius: 999, background: statusColor }} />
          {status && (
            <span style={{ fontSize: compact ? 8 : 9, color: statusColor, letterSpacing: '0.05em' }}>{status}</span>
          )}
        </div>
        {name && <div style={{ fontSize: compact ? 9 : 10, color: '#E5EBEF', fontWeight: 600 }}>{name}</div>}
      </div>
    </Html>
  );
}

/**
 * Panel-mount analogue gauge with 270° scale, normal operating band,
 * needle, glass cover and a live engineering-unit readout.
 */
export function AnalogGauge({
  position,
  rotation = [0, 0, 0],
  label,
  value,
  unit,
  ratio,
  min = 0,
  max = 1,
  normalMin,
  normalMax,
  color = '#5CB896',
  size = 1,
  status,
  showValue = true,
}: {
  position: Vec3;
  rotation?: Vec3;
  label: string;
  value: string | number;
  unit: string;
  ratio?: number;
  min?: number;
  max?: number;
  normalMin?: number;
  normalMax?: number;
  color?: string;
  size?: number;
  status?: 'normal' | 'high' | 'low' | 'critical';
  showValue?: boolean;
}) {
  const computed =
    ratio !== undefined
      ? ratio
      : max > min
        ? ((typeof value === 'number' ? value : Number(value)) - min) / (max - min)
        : 0.5;
  const clamped = clamp01(Number.isFinite(computed) ? computed : 0);
  const needleAngle = Math.PI * 0.75 - clamped * Math.PI * 1.5;
  const statusColor =
    status === 'critical' ? '#FF5D52' : status === 'high' ? '#E5A83A' : status === 'low' ? '#5B9FD6' : color;

  const ticks = useMemo(
    () =>
      Array.from({ length: 13 }, (_, i) => {
        const t = i / 12;
        const angle = Math.PI * 0.75 - t * Math.PI * 1.5;
        const inNormal =
          normalMin !== undefined && normalMax !== undefined
            ? t >= (normalMin - min) / (max - min) && t <= (normalMax - min) / (max - min)
            : true;
        return { angle, t, inNormal, major: i % 3 === 0 };
      }),
    [min, max, normalMin, normalMax]
  );

  return (
    <group position={position} rotation={rotation} scale={size}>
      {/* Casing and bezel */}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.08, 28]} />
        <meshStandardMaterial color="#242C32" metalness={0.72} roughness={0.38} />
      </mesh>
      <mesh position={[0, 0, 0.045]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.275, 0.022, 8, 32]} />
        <meshStandardMaterial {...MAT.stainlessDark} />
      </mesh>
      <mesh position={[0, 0, 0.043]}>
        <circleGeometry args={[0.258, 32]} />
        <meshStandardMaterial color="#E8ECEE" roughness={0.72} metalness={0.05} />
      </mesh>

      {/* Scale ticks and normal band */}
      {ticks.map(({ angle, inNormal, major, t }) => (
        <group key={t} position={[0, 0, 0.05]} rotation={[0, 0, angle]}>
          <mesh position={[0, 0.205, 0]}>
            <boxGeometry args={[major ? 0.012 : 0.007, major ? 0.055 : 0.03, 0.006]} />
            <meshBasicMaterial color={inNormal ? '#2C3237' : '#B5453F'} toneMapped={false} />
          </mesh>
        </group>
      ))}
      {/* Green / amber normal operating arc */}
      {normalMin !== undefined && normalMax !== undefined && (
        <mesh position={[0, 0, 0.049]} rotation={[0, 0, 0]}>
          <ringGeometry
            args={[
              0.225,
              0.243,
              32,
              1,
              Math.PI * 0.75 -
                ((normalMax - min) / (max - min)) * Math.PI * 1.5 -
                Math.PI / 2,
              ((normalMax - normalMin) / (max - min)) * Math.PI * 1.5,
            ]}
          />
          <meshBasicMaterial color="#2E9D68" transparent opacity={0.5} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* Needle */}
      <group position={[0, 0, 0.072]} rotation={[0, 0, needleAngle]}>
        <mesh position={[0, 0.105, 0]}>
          <boxGeometry args={[0.016, 0.2, 0.008]} />
          <meshStandardMaterial color={statusColor} emissive={statusColor} emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[0, -0.035, 0]}>
          <boxGeometry args={[0.024, 0.07, 0.008]} />
          <meshStandardMaterial color="#3C444A" />
        </mesh>
      </group>
      <mesh position={[0, 0, 0.08]}>
        <cylinderGeometry args={[0.026, 0.026, 0.02, 12]} />
        <meshStandardMaterial {...MAT.stainless} />
      </mesh>

      {/* Glass */}
      <mesh position={[0, 0, 0.085]}>
        <circleGeometry args={[0.265, 28]} />
        <meshStandardMaterial color="#BBD3DE" transparent opacity={0.12} roughness={0.08} metalness={0.1} depthWrite={false} />
      </mesh>

      {/* Mounting stem */}
      <mesh position={[0, -0.36, -0.02]}>
        <cylinderGeometry args={[0.035, 0.035, 0.24, 10]} />
        <meshStandardMaterial {...MAT.carbonSteelDark} />
      </mesh>

      {status === 'critical' && (
        <mesh position={[0.22, 0.24, 0.09]}>
          <sphereGeometry args={[0.032, 10, 8]} />
          <meshStandardMaterial color="#FF5D52" emissive="#FF5D52" emissiveIntensity={2.2} toneMapped={false} />
        </mesh>
      )}

      {showValue && (
        <Html position={[0, 0.46, 0.05]} center distanceFactor={12} style={{ pointerEvents: 'none' }}>
          <div
            style={{
              background: 'rgba(10,14,17,0.93)',
              border: `1px solid ${statusColor}66`,
              borderRadius: 3,
              padding: '2px 6px',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              whiteSpace: 'nowrap',
              lineHeight: 1.2,
            }}
          >
            <div style={{ fontSize: 8, color: '#7E8C96', letterSpacing: '0.1em' }}>{label}</div>
            <div style={{ fontSize: 10, color: statusColor, fontWeight: 700 }}>
              {typeof value === 'number' ? value.toFixed(1) : value} <span style={{ fontSize: 8, color: '#8B98A2' }}>{unit}</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

/** Vertical magnetic level gauge / sight glass for tanks and silos. */
export function LevelGauge({
  position,
  height = 2,
  ratio = 0.6,
  color = '#43D18B',
  rotation = [0, 0, 0],
}: {
  position: Vec3;
  height?: number;
  ratio?: number;
  color?: string;
  rotation?: Vec3;
}) {
  const level = clamp01(ratio);
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[0.1, height + 0.2, 0.08]} />
        <meshStandardMaterial {...MAT.carbonSteelDark} />
      </mesh>
      <mesh position={[0, height / 2, 0.05]}>
        <boxGeometry args={[0.055, height, 0.03]} />
        <meshStandardMaterial color="#DCE4E8" transparent opacity={0.28} roughness={0.1} metalness={0.1} />
      </mesh>
      <mesh position={[0, (height * level) / 2 + 0.025, 0.052]}>
        <boxGeometry args={[0.045, Math.max(0.01, height * level), 0.014]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} toneMapped={false} />
      </mesh>
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={i} position={[0.075, (height / 5) * i, 0.04]}>
          <boxGeometry args={[0.035, 0.008, 0.02]} />
          <meshBasicMaterial color="#7C8A94" toneMapped={false} />
        </mesh>
      ))}
      <mesh position={[0, height + 0.14, 0]}>
        <cylinderGeometry args={[0.075, 0.075, 0.08, 12]} />
        <meshStandardMaterial {...MAT.carbonSteel} />
      </mesh>
    </group>
  );
}

/**
 * Field instrument panel / local operator station. Gauges are mounted on an
 * angled 316 stainless board rather than floating in space.
 */
export function InstrumentPanel({
  position,
  rotation = [0, 0, 0],
  title,
  code,
  instruments,
  values,
  accent = '#43D18B',
  emergency = false,
}: {
  position: Vec3;
  rotation?: Vec3;
  title: string;
  code?: string;
  instruments: BenchmarkInstrument[];
  values: Record<string, number>;
  accent?: string;
  emergency?: boolean;
}) {
  const shown = instruments.slice(0, 4);
  const width = Math.max(2.7, shown.length * 0.82 + 0.65);
  const alert = shown.some((inst) => {
    const v = values[inst.id];
    if (v === undefined) return false;
    return v > inst.normalMax || v < inst.normalMin;
  });

  return (
    <group position={position} rotation={rotation}>
      {/* Pedestal cabinet */}
      <mesh position={[0, 0.55, -0.08]} castShadow>
        <boxGeometry args={[width * 0.82, 1.1, 0.42]} />
        <meshStandardMaterial color="#3C464E" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.96, 0.14]}>
        <boxGeometry args={[width * 0.78, 0.36, 0.03]} />
        <meshStandardMaterial color="#2A3238" metalness={0.55} roughness={0.45} />
      </mesh>
      {[0.64, 0.7, 0.76].map((y) => (
        <mesh key={y} position={[0, y, 0.155]}>
          <boxGeometry args={[width * 0.5, 0.015, 0.012]} />
          <meshStandardMaterial color="#151A1E" />
        </mesh>
      ))}
      {[-width * 0.32, width * 0.32].map((x) => (
        <mesh key={x} position={[x, 0.05, 0]}>
          <boxGeometry args={[0.22, 0.1, 0.62]} />
          <meshStandardMaterial {...MAT.carbonSteelDark} />
        </mesh>
      ))}

      {/* Angled stainless instrument board */}
      <group position={[0, 1.86, 0.02]} rotation={[-0.22, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[width, 1.12, 0.07]} />
          <meshStandardMaterial color="#5B6872" metalness={0.72} roughness={0.34} />
        </mesh>
        <mesh position={[0, 0.62, 0]}>
          <boxGeometry args={[width, 0.12, 0.11]} />
          <meshStandardMaterial color="#2A3238" metalness={0.6} roughness={0.4} />
        </mesh>
        {shown.map((inst, i) => {
          const v = values[inst.id] ?? (inst.normalMin + inst.normalMax) / 2;
          const ratio = (v - inst.min) / (inst.max - inst.min);
          const status =
            v > inst.normalMax * 1.05
              ? 'high'
              : v < inst.normalMin * 0.95
                ? 'low'
                : 'normal';
          return (
            <AnalogGauge
              key={inst.id}
              position={[-((shown.length - 1) * 0.82) / 2 + i * 0.82, -0.02, 0.09]}
              label={inst.label}
              value={v.toFixed(inst.decimals ?? 1)}
              unit={inst.unit}
              ratio={ratio}
              min={inst.min}
              max={inst.max}
              normalMin={inst.normalMin}
              normalMax={inst.normalMax}
              color={inst.color}
              size={0.98}
              status={status}
            />
          );
        })}
        <Html position={[0, 0.88, 0.06]} center distanceFactor={13} style={{ pointerEvents: 'none' }}>
          <div
            style={{
              background: 'rgba(9,13,16,0.94)',
              border: `1px solid ${alert ? '#B5453F' : accent}80`,
              borderRadius: 3,
              padding: '3px 10px',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{ fontSize: 9, color: '#8A98A2', letterSpacing: '0.12em' }}>{code ?? 'LOCAL'}</span>
            <span style={{ fontSize: 10, color: alert ? '#FF6B61' : '#E5EBEF', fontWeight: 700, marginLeft: 8 }}>
              {title.toUpperCase()}
            </span>
          </div>
        </Html>
      </group>

      <StatusBeaconLocal position={[width / 2 - 0.18, 2.52, 0.02]} active={!emergency} alarm={emergency || alert} color={accent} />

      {/* Field cable gland / conduit down the back */}
      <mesh position={[-width / 2 + 0.18, 1.15, -0.3]}>
        <cylinderGeometry args={[0.05, 0.05, 1.6, 8]} />
        <meshStandardMaterial {...MAT.carbonSteelDark} />
      </mesh>
    </group>
  );
}

function StatusBeaconLocal({ position, active, alarm, color }: { position: Vec3; active: boolean; alarm: boolean; color: string }) {
  const material = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(({ clock }) => {
    if (!material.current) return;
    const t = clock.elapsedTime;
    material.current.emissiveIntensity = alarm
      ? Math.sin(t * 9) > 0
        ? 2.5
        : 0.15
      : active
        ? 1.4
        : 0.2;
  });
  const tone = alarm ? COLORS.safetyRed : active ? color : '#66737C';
  return (
    <group position={position}>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.045, 0.055, 0.2, 8]} />
        <meshStandardMaterial {...MAT.carbonSteelDark} />
      </mesh>
      <mesh position={[0, 0.24, 0]}>
        <sphereGeometry args={[0.07, 12, 10, 0, Math.PI * 2, 0, Math.PI / 1.8]} />
        <meshStandardMaterial ref={material} color={tone} emissive={tone} emissiveIntensity={0.2} transparent opacity={0.9} />
      </mesh>
    </group>
  );
}

/** Compact 3D HMI screen with live process bars (for PBR plants without HTML). */
export function HmiScreen({
  position,
  rotation = [0, 0, 0],
  width = 0.7,
  height = 0.46,
  values,
  accent = '#43D18B',
}: {
  position: Vec3;
  rotation?: Vec3;
  width?: number;
  height?: number;
  values: number[];
  accent?: string;
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[width + 0.06, height + 0.06, 0.035]} />
        <meshStandardMaterial color="#1A2025" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.021]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial color="#07161A" toneMapped={false} />
      </mesh>
      {values.map((v, i) => (
        <mesh key={i} position={[-width / 2 + 0.06, height / 2 - 0.1 - i * 0.1, 0.023]}>
          <planeGeometry args={[Math.max(0.03, clamp01(v) * (width - 0.12)), 0.035]} />
          <meshBasicMaterial color={i === 0 ? accent : i === 1 ? '#3E9ED6' : '#D9A521'} toneMapped={false} />
        </mesh>
      ))}
      <mesh position={[0, 0, 0.024]}>
        <planeGeometry args={[width, 0.008]} />
        <meshBasicMaterial color="#2A4A52" toneMapped={false} />
      </mesh>
    </group>
  );
}
