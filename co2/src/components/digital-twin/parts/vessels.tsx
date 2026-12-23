'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS, MAT } from './materials';
import { EquipmentTag, LevelGauge } from './instruments';
import { Ladder, Platform } from './core';

type Vec3 = [number, number, number];

function BoltedManway({ radius, z, y, accent = COLORS.stainlessDark }: { radius: number; z: number; y: number; accent?: string }) {
  return (
    <group position={[0, y, z]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.055, 8, 24]} />
        <meshStandardMaterial color={accent} metalness={0.8} roughness={0.32} />
      </mesh>
      <mesh position={[0, 0, 0.02]}>
        <circleGeometry args={[radius * 0.9, 24]} />
        <meshStandardMaterial color="#333C43" metalness={0.6} roughness={0.5} />
      </mesh>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * (radius + 0.09), Math.sin(a) * (radius + 0.09), 0.005]}>
            <cylinderGeometry args={[0.022, 0.022, 0.05, 5]} />
            <meshStandardMaterial {...MAT.stainless} />
          </mesh>
        );
      })}
      <mesh position={[0, 0, 0.05]}>
        <cylinderGeometry args={[0.07, 0.07, 0.06, 10]} />
        <meshStandardMaterial {...MAT.carbonSteel} />
      </mesh>
    </group>
  );
}

/** Vertical pressure vessel with dished heads, skirt, manway and level gauge. */
export function PressureVessel({
  position,
  radius = 0.9,
  height = 2.5,
  color = COLORS.carbonSteel,
  accentColor = '#43D18B',
  label,
  sublabel,
  active = false,
  selected = false,
  onClick,
  level = 0.62,
  rotation = [0, 0, 0],
  topNozzle = true,
}: {
  position: Vec3;
  radius?: number;
  height?: number;
  color?: string;
  accentColor?: string;
  label?: string;
  sublabel?: string;
  active?: boolean;
  selected?: boolean;
  onClick?: () => void;
  level?: number;
  rotation?: Vec3;
  topNozzle?: boolean;
}) {
  const baseY = 0.55;
  const topY = baseY + height;
  return (
    <group position={position} rotation={rotation} onClick={onClick}>
      {/* Skirt / support */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <cylinderGeometry args={[radius * 1.02, radius * 1.12, 0.56, 24]} />
        <meshStandardMaterial color={COLORS.carbonSteelDark} metalness={0.75} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[radius * 1.25, radius * 1.32, 0.08, 24]} />
        <meshStandardMaterial {...MAT.concreteEdge} />
      </mesh>

      {/* Dished bottom head */}
      <mesh position={[0, baseY, 0]} rotation={[Math.PI, 0, 0]}>
        <sphereGeometry args={[radius, 26, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={color} metalness={0.78} roughness={0.32} envMapIntensity={1.1} side={THREE.DoubleSide} />
      </mesh>
      {/* Shell */}
      <mesh position={[0, baseY + height / 2, 0]} castShadow>
        <cylinderGeometry args={[radius, radius, height, 30]} />
        <meshStandardMaterial color={color} metalness={0.78} roughness={0.32} envMapIntensity={1.1} />
      </mesh>
      {/* Dished top head */}
      <mesh position={[0, topY, 0]}>
        <sphereGeometry args={[radius, 26, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={color} metalness={0.78} roughness={0.32} envMapIntensity={1.1} side={THREE.DoubleSide} />
      </mesh>

      {/* Head / shell flange rings */}
      {[baseY, topY].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius * 1.01, 0.035, 7, 26]} />
          <meshStandardMaterial {...MAT.carbonSteelDark} />
        </mesh>
      ))}

      {/* Insulation-style bands */}
      {[0.3, 0.7].map((t) => (
        <mesh key={t} position={[0, baseY + height * t, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius + 0.012, 0.018, 6, 26]} />
          <meshStandardMaterial color="#64717A" metalness={0.7} roughness={0.4} />
        </mesh>
      ))}

      {label && (
        <BoltedManway radius={Math.min(0.32, radius * 0.42)} z={radius + 0.01} y={baseY + height * 0.52} />
      )}

      {/* Side nozzles */}
      <mesh position={[radius + 0.15, baseY + height * 0.72, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[Math.min(0.14, radius * 0.18), Math.min(0.14, radius * 0.18), 0.38, 12]} />
        <meshStandardMaterial {...MAT.stainlessDark} />
      </mesh>
      <mesh position={[radius + 0.35, baseY + height * 0.72, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[Math.min(0.2, radius * 0.26), Math.min(0.2, radius * 0.26), 0.05, 14]} />
        <meshStandardMaterial {...MAT.carbonSteelDark} />
      </mesh>

      {topNozzle && (
        <group position={[0, topY + radius * 0.55, 0]}>
          <mesh>
            <cylinderGeometry args={[0.14, 0.14, 0.38, 14]} />
            <meshStandardMaterial {...MAT.stainlessDark} />
          </mesh>
          <mesh position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.21, 0.21, 0.05, 14]} />
            <meshStandardMaterial {...MAT.carbonSteelDark} />
          </mesh>
        </group>
      )}

      <LevelGauge position={[radius + 0.18, baseY + 0.1, radius * 0.62]} height={height * 0.8} ratio={level} color={active ? accentColor : '#6C7A84'} />

      {height > 2.2 && <Ladder position={[-(radius + 0.15), 0, 0.1]} height={Math.min(topY - 0.1, 3.4)} rotation={[0, Math.PI / 2, 0]} />}

      {/* Active process glow / selected ring */}
      {active && (
        <mesh position={[0, baseY + height * 0.5, radius + 0.02]}>
          <boxGeometry args={[radius * 0.32, height * 0.44, 0.02]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.8} transparent opacity={0.32} />
        </mesh>
      )}
      {selected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[radius * 1.35, radius * 1.45, 40]} />
          <meshBasicMaterial color="#E9F0F4" transparent opacity={0.75} toneMapped={false} />
        </mesh>
      )}

      {label && (
        <EquipmentTag
          position={[0, topY + radius * 0.9 + 0.55, 0]}
          tag={label}
          name={sublabel}
          status={active ? 'IN SERVICE' : 'STANDBY'}
          active={active}
          selected={selected}
          accent={accentColor}
        />
      )}
    </group>
  );
}

/** Packed absorption / scrubbing column with platforms, ladder and gas duct. */
export function ScrubberColumn({
  position,
  label,
  sublabel,
  active = false,
  selected = false,
  onClick,
  height = 4.6,
  radius = 0.78,
  accentColor = '#43D18B',
}: {
  position: Vec3;
  label: string;
  sublabel?: string;
  active?: boolean;
  selected?: boolean;
  onClick?: () => void;
  height?: number;
  radius?: number;
  accentColor?: string;
}) {
  const platformHeights = [height * 0.32, height * 0.58, height * 0.82];
  return (
    <group position={position} onClick={onClick}>
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[radius * 3.2, 0.32, radius * 3.2]} />
        <meshStandardMaterial {...MAT.concreteEdge} />
      </mesh>
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[radius * 1.04, radius * 1.16, 0.6, 26]} />
        <meshStandardMaterial {...MAT.carbonSteelDark} />
      </mesh>

      {/* Column shell with bolted section flanges */}
      <mesh position={[0, height * 0.5 + 0.7, 0]} castShadow>
        <cylinderGeometry args={[radius, radius, height, 30]} />
        <meshStandardMaterial color="#46535B" metalness={0.8} roughness={0.3} envMapIntensity={1.15} />
      </mesh>
      {[0.28, 0.56, 0.84].map((t) => (
        <group key={t} position={[0, 0.7 + height * t, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[radius + 0.02, 0.032, 6, 28]} />
            <meshStandardMaterial {...MAT.carbonSteelDark} />
          </mesh>
          {Array.from({ length: 12 }, (_, b) => {
            const a = (b / 12) * Math.PI * 2;
            return (
              <mesh key={b} position={[Math.cos(a) * (radius + 0.06), Math.sin(a) * (radius + 0.06), 0]} rotation={[0, 0, 0]}>
                <cylinderGeometry args={[0.017, 0.017, 0.045, 5]} />
                <meshStandardMaterial {...MAT.stainlessDark} />
              </mesh>
            );
          })}
        </group>
      ))}

      {/* Dished / conical top and exhaust stack */}
      <mesh position={[0, 0.7 + height + 0.3, 0]}>
        <cylinderGeometry args={[0.3, radius, 0.7, 28]} />
        <meshStandardMaterial {...MAT.carbonSteel} />
      </mesh>
      <mesh position={[0, 0.7 + height + 1.06, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.9, 20]} />
        <meshStandardMaterial color="#55636E" metalness={0.82} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.7 + height + 1.55, 0]}>
        <cylinderGeometry args={[0.34, 0.29, 0.12, 20]} />
        <meshStandardMaterial {...MAT.carbonSteelDark} />
      </mesh>

      {/* Packed bed sight bands */}
      {[0.38, 0.66].map((t) => (
        <mesh key={t} position={[0, 0.7 + height * t, radius + 0.012]}>
          <boxGeometry args={[radius * 0.5, 0.34, 0.02]} />
          <meshStandardMaterial
            color={active ? accentColor : '#1A2126'}
            emissive={active ? accentColor : '#000000'}
            emissiveIntensity={active ? 0.75 : 0}
            transparent
            opacity={active ? 0.55 : 0.9}
          />
        </mesh>
      ))}

      {/* Main gas inlet duct */}
      <group position={[-radius - 0.38, 1.02, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.22, 0.22, 0.8, 18]} />
          <meshStandardMaterial {...MAT.carbonSteel} />
        </mesh>
        <mesh position={[-0.32, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.06, 18]} />
          <meshStandardMaterial {...MAT.carbonSteelDark} />
        </mesh>
        <mesh position={[0, 0.15, 0]}>
          <boxGeometry args={[0.3, 0.16, 0.3]} />
          <meshStandardMaterial {...MAT.carbonSteelDark} />
        </mesh>
      </group>

      {/* Top liquid header */}
      <group position={[radius + 0.16, 0.7 + height - 0.25, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.09, 0.09, 0.5, 12]} />
          <meshStandardMaterial {...MAT.stainlessDark} />
        </mesh>
        <mesh position={[0.2, -0.12, 0]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.34, 10]} />
          <meshStandardMaterial {...MAT.stainlessDark} />
        </mesh>
      </group>

      {/* Circular service platforms + railings */}
      {platformHeights.map((h, i) => (
        <group key={h} position={[0, 0.7 + h, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[radius + (i === 1 ? 0.85 : 0.55), radius + (i === 1 ? 0.85 : 0.55), 0.06, 30]} />
            <meshStandardMaterial {...MAT.grating} />
          </mesh>
          {Array.from({ length: 12 }, (_, p) => {
            const a = (p / 12) * Math.PI * 2;
            const r = radius + (i === 1 ? 0.8 : 0.5);
            return (
              <mesh key={p} position={[Math.cos(a) * r, 0.55, Math.sin(a) * r]}>
                <boxGeometry args={[0.04, 1.1, 0.04]} />
                <meshStandardMaterial color={COLORS.yellow} metalness={0.35} roughness={0.5} />
              </mesh>
            );
          })}
          {Array.from({ length: 12 }, (_, p) => {
            const a0 = (p / 12) * Math.PI * 2;
            const a1 = ((p + 1) / 12) * Math.PI * 2;
            const r = radius + (i === 1 ? 0.8 : 0.5);
            const mid = (a0 + a1) / 2;
            const len = 2 * r * Math.sin((a1 - a0) / 2);
            return (
              <group key={`rail-${p}`}>
                {[0.55, 1.02].map((ry) => (
                  <mesh key={ry} position={[Math.cos(mid) * r, ry, Math.sin(mid) * r]} rotation={[0, -mid + Math.PI / 2, 0]}>
                    <boxGeometry args={[len, 0.038, 0.038]} />
                    <meshStandardMaterial color={COLORS.yellow} metalness={0.35} roughness={0.5} />
                  </mesh>
                ))}
              </group>
            );
          })}
        </group>
      ))}

      <Ladder position={[-(radius + 0.52), 0, radius * 0.2]} height={0.7 + height * 0.82} rotation={[0, Math.PI / 2, 0]} />
      <mesh position={[0, 0.7 + height + 0.4, 0]}>
        <sphereGeometry args={[0.06, 10, 8]} />
        <meshStandardMaterial color={active ? accentColor : '#6C7A84'} emissive={active ? accentColor : '#000000'} emissiveIntensity={active ? 2 : 0.1} />
      </mesh>

      {selected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.33, 0]}>
          <ringGeometry args={[radius * 1.7, radius * 1.8, 36]} />
          <meshBasicMaterial color="#E9F0F4" transparent opacity={0.7} toneMapped={false} />
        </mesh>
      )}
      <EquipmentTag position={[0, 0.7 + height + 2.0, 0]} tag={label} name={sublabel} status={active ? 'ABSORBING' : 'STANDBY'} active={active} selected={selected} accent={accentColor} />
    </group>
  );
}

/** Agitated CSTR with cutaway shell, baffles, impeller, jacket and bubbles. */
export function AgitatedReactor({
  position,
  label,
  sublabel,
  active = false,
  selected = false,
  speed = 1,
  onClick,
  radius = 1.05,
  height = 2.5,
  accentColor = '#43D18B',
  jacketColor = '#4A5862',
}: {
  position: Vec3;
  label: string;
  sublabel?: string;
  active?: boolean;
  selected?: boolean;
  speed?: number;
  onClick?: () => void;
  radius?: number;
  height?: number;
  accentColor?: string;
  jacketColor?: string;
}) {
  const impellerRef = useRef<THREE.Group>(null);
  const bubblesRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const bubbleCount = 20;
  const seeds = useMemo(
    () =>
      Array.from({ length: bubbleCount }, (_, i) => ({
        angle: (i / bubbleCount) * Math.PI * 2,
        r: radius * (0.24 + (i % 3) * 0.2),
        offset: i / bubbleCount,
      })),
    [radius]
  );

  useFrame((state, delta) => {
    if (impellerRef.current && active) impellerRef.current.rotation.y += delta * 6 * speed;
    if (bubblesRef.current) {
      const tBase = active ? state.clock.elapsedTime * 0.5 * speed : 0;
      seeds.forEach((s, i) => {
        const y = 0.55 + ((s.offset + tBase) % 1) * height * 0.82;
        dummy.position.set(Math.cos(s.angle) * s.r, y, Math.sin(s.angle) * s.r);
        dummy.scale.setScalar(active ? 1 : 0.001);
        dummy.updateMatrix();
        bubblesRef.current!.setMatrixAt(i, dummy.matrix);
      });
      bubblesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  const baseY = 0.55;
  const topY = baseY + height;
  const shellStart = 0.62;
  const shellLength = Math.PI * 2 - 1.24;

  return (
    <group position={position} onClick={onClick}>
      {/* Legs */}
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((a, i) => (
        <mesh key={i} position={[Math.cos(a) * radius * 0.95, 0.3, Math.sin(a) * radius * 0.95]} castShadow>
          <boxGeometry args={[0.16, 0.6, 0.16]} />
          <meshStandardMaterial {...MAT.carbonSteelDark} />
        </mesh>
      ))}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[radius * 1.18, radius * 1.26, 0.09, 28]} />
        <meshStandardMaterial {...MAT.concreteEdge} />
      </mesh>

      {/* Dished bottom */}
      <mesh position={[0, baseY, 0]} rotation={[Math.PI, 0, 0]}>
        <sphereGeometry args={[radius, 30, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={jacketColor} metalness={0.78} roughness={0.36} side={THREE.DoubleSide} />
      </mesh>

      {/* Cutaway shell (open toward +Z for internal view) */}
      <mesh position={[0, baseY + height / 2, 0]} castShadow>
        <cylinderGeometry args={[radius, radius, height, 40, 1, true, shellStart, shellLength]} />
        <meshStandardMaterial color={jacketColor} metalness={0.78} roughness={0.34} envMapIntensity={1.1} side={THREE.DoubleSide} />
      </mesh>
      {/* Glass window across the cutaway */}
      <mesh position={[0, baseY + height / 2, radius * 0.82]} rotation={[0, 0, 0]}>
        <planeGeometry args={[radius * 1.15, height * 0.82]} />
        <meshStandardMaterial color="#9FBBC7" transparent opacity={0.13} roughness={0.08} metalness={0.2} depthWrite={false} />
      </mesh>
      <mesh position={[0, baseY + height / 2, radius * 0.83]}>
        <boxGeometry args={[radius * 1.18, height * 0.83, 0.02]} />
        <meshStandardMaterial color={active ? accentColor : '#24313A'} transparent opacity={active ? 0.12 : 0.05} emissive={active ? accentColor : '#000000'} emissiveIntensity={active ? 0.4 : 0} />
      </mesh>

      {/* Dished top + flange */}
      <mesh position={[0, topY, 0]}>
        <sphereGeometry args={[radius, 30, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={jacketColor} metalness={0.78} roughness={0.34} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, topY, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 1.01, 0.038, 7, 30]} />
        <meshStandardMaterial {...MAT.carbonSteelDark} />
      </mesh>

      {/* Jacket bands */}
      {[0.24, 0.48, 0.72].map((t) => (
        <mesh key={t} position={[0, baseY + height * t, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius + 0.025, 0.05, 8, 32]} />
          <meshStandardMaterial {...MAT.carbonSteelDark} />
        </mesh>
      ))}

      {/* Internal baffles at the back */}
      {[Math.PI * 0.62, Math.PI * 1.0, Math.PI * 1.38].map((a) => (
        <mesh key={a} position={[Math.cos(a) * radius * 0.6, baseY + height * 0.5, Math.sin(a) * radius * 0.6]} rotation={[0, -a, 0]}>
          <boxGeometry args={[0.05, height * 0.78, radius * 0.9]} />
          <meshStandardMaterial color="#66747D" metalness={0.7} roughness={0.4} />
        </mesh>
      ))}

      {/* Agitator drive */}
      <group position={[0, topY + radius * 0.55, 0]}>
        <mesh>
          <cylinderGeometry args={[0.28, 0.34, 0.58, 18]} />
          <meshStandardMaterial color="#3B474F" metalness={0.75} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.42, 0]}>
          <cylinderGeometry args={[0.18, 0.22, 0.3, 16]} />
          <meshStandardMaterial color="#2F5B7A" metalness={0.55} roughness={0.42} />
        </mesh>
        {[0.16, 0.28, 0.4].map((y) => (
          <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.24, 0.018, 5, 18]} />
            <meshStandardMaterial color="#4C7FA0" metalness={0.55} roughness={0.4} />
          </mesh>
        ))}
        <mesh position={[0.42, 0.42, 0]}>
          <boxGeometry args={[0.22, 0.24, 0.3]} />
          <meshStandardMaterial color="#2B333A" metalness={0.6} roughness={0.45} />
        </mesh>
      </group>

      {/* Shaft + impeller */}
      <group ref={impellerRef} position={[0, baseY + height * 0.52, 0]}>
        <mesh>
          <cylinderGeometry args={[0.055, 0.055, height * 0.9, 10]} />
          <meshStandardMaterial {...MAT.stainless} />
        </mesh>
        {[-height * 0.22, height * 0.16].map((y) => (
          <group key={y} position={[0, y, 0]}>
            {[0, Math.PI / 2].map((a) => (
              <mesh key={a} rotation={[0, a, 0.3]}>
                <boxGeometry args={[radius * 1.45, 0.05, radius * 0.28]} />
                <meshStandardMaterial color={active ? '#71D9AA' : COLORS.stainlessDark} metalness={0.8} roughness={0.3} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Rising gas bubbles inside the glass window */}
      <instancedMesh ref={bubblesRef} args={[undefined, undefined, bubbleCount]}>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.4} transparent opacity={0.75} toneMapped={false} />
      </instancedMesh>

      {/* Slurry surface */}
      <mesh position={[0, baseY + height * 0.53, 0]}>
        <cylinderGeometry args={[radius * 0.97, radius * 0.97, 0.03, 28]} />
        <meshStandardMaterial color={active ? '#2F8A68' : '#26373A'} emissive={active ? '#2F8A68' : '#000000'} emissiveIntensity={active ? 0.3 : 0} transparent opacity={0.55} />
      </mesh>

      {/* Instrument nozzle and probe */}
      <group position={[radius * 0.7, topY + 0.12, radius * 0.4]}>
        <mesh>
          <cylinderGeometry args={[0.08, 0.08, 0.3, 10]} />
          <meshStandardMaterial {...MAT.stainlessDark} />
        </mesh>
        <mesh position={[0, 0.2, 0]}>
          <boxGeometry args={[0.16, 0.12, 0.16]} />
          <meshStandardMaterial color="#3B474F" metalness={0.6} roughness={0.45} />
        </mesh>
      </group>

      {selected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[radius * 1.3, radius * 1.4, 40]} />
          <meshBasicMaterial color="#E9F0F4" transparent opacity={0.75} toneMapped={false} />
        </mesh>
      )}
      <EquipmentTag position={[0, topY + radius * 0.55 + 1.05, 0]} tag={label} name={sublabel} status={active ? 'REACTING' : 'STANDBY'} active={active} selected={selected} accent={accentColor} />
    </group>
  );
}

/** Hydrocyclone with tangential inlet, vortex finder, support frame and airlock. */
export function CycloneSeparator({
  position,
  label,
  sublabel,
  active = false,
  selected = false,
  onClick,
  radius = 0.72,
  accentColor = '#43D18B',
}: {
  position: Vec3;
  label: string;
  sublabel?: string;
  active?: boolean;
  selected?: boolean;
  onClick?: () => void;
  radius?: number;
  accentColor?: string;
}) {
  const legH = 1.55;
  return (
    <group position={position} onClick={onClick}>
      {/* Support frame */}
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => (
          <mesh key={`${sx}-${sz}`} position={[sx * radius * 0.95, legH / 2 + 0.2, sz * radius * 0.95]}>
            <boxGeometry args={[0.1, legH, 0.1]} />
            <meshStandardMaterial {...MAT.carbonSteel} />
          </mesh>
        ))
      )}
      {[0.3, 1.15].map((y) => (
        <group key={y} position={[0, y, 0]}>
          {[-1, 1].map((s) => (
            <mesh key={`bx-${s}`} position={[s * radius * 0.95, 0, 0]}>
              <boxGeometry args={[0.07, 0.07, radius * 1.9]} />
              <meshStandardMaterial {...MAT.carbonSteelDark} />
            </mesh>
          ))}
          {[-1, 1].map((s) => (
            <mesh key={`bz-${s}`} position={[0, 0, s * radius * 0.95]}>
              <boxGeometry args={[radius * 1.9, 0.07, 0.07]} />
              <meshStandardMaterial {...MAT.carbonSteelDark} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Conical body */}
      <mesh position={[0, legH + 0.35, 0]} castShadow>
        <cylinderGeometry args={[radius, radius * 0.2, 1.2, 28]} />
        <meshStandardMaterial color="#46535B" metalness={0.8} roughness={0.32} />
      </mesh>
      {/* Barrel */}
      <mesh position={[0, legH + 1.28, 0]} castShadow>
        <cylinderGeometry args={[radius, radius, 0.72, 28]} />
        <meshStandardMaterial color="#4A5862" metalness={0.82} roughness={0.3} />
      </mesh>
      {/* Top plate + vortex finder */}
      <mesh position={[0, legH + 1.66, 0]}>
        <cylinderGeometry args={[radius * 1.08, radius * 1.08, 0.08, 28]} />
        <meshStandardMaterial {...MAT.carbonSteelDark} />
      </mesh>
      <mesh position={[0, legH + 1.95, 0]}>
        <cylinderGeometry args={[radius * 0.36, radius * 0.36, 0.6, 18]} />
        <meshStandardMaterial {...MAT.carbonSteel} />
      </mesh>

      {/* Tangential inlet duct */}
      <group position={[radius + 0.3, legH + 1.28, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.18, 0.18, 0.62, 16]} />
          <meshStandardMaterial {...MAT.carbonSteel} />
        </mesh>
        <mesh position={[0.3, 0, 0]}>
          <boxGeometry args={[0.06, 0.42, 0.42]} />
          <meshStandardMaterial {...MAT.carbonSteelDark} />
        </mesh>
      </group>

      {/* Rotary airlock at discharge */}
      <group position={[0, 0.52, 0]}>
        <mesh>
          <boxGeometry args={[0.5, 0.36, 0.42]} />
          <meshStandardMaterial color="#3F4B53" metalness={0.65} roughness={0.45} />
        </mesh>
        <mesh position={[0.28, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.12, 0.12, 0.2, 12]} />
          <meshStandardMaterial {...MAT.paintedBlue} />
        </mesh>
      </group>

      {/* Active swirl band */}
      <mesh position={[0, legH + 0.85, 0]}>
        <cylinderGeometry args={[radius * 0.82, radius * 0.58, 0.18, 24]} />
        <meshStandardMaterial color={active ? accentColor : '#1C242A'} emissive={active ? accentColor : '#000000'} emissiveIntensity={active ? 0.7 : 0} transparent opacity={active ? 0.35 : 0.2} />
      </mesh>

      {selected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[radius * 1.7, radius * 1.8, 36]} />
          <meshBasicMaterial color="#E9F0F4" transparent opacity={0.72} toneMapped={false} />
        </mesh>
      )}
      <EquipmentTag position={[0, legH + 2.65, 0]} tag={label} name={sublabel} status={active ? 'CLASSIFYING' : 'STANDBY'} active={active} selected={selected} accent={accentColor} />
    </group>
  );
}

/** Field-erected silo with cone bottom, support legs, aeration and dust collector. */
export function IndustrialSilo({
  position,
  radius = 0.9,
  height = 2.5,
  color = COLORS.carbonSteel,
  accentColor = '#43D18B',
  label,
  sublabel,
  active = false,
  selected = false,
  onClick,
  level = 0.68,
  coneHeight = 0.9,
}: {
  position: Vec3;
  radius?: number;
  height?: number;
  color?: string;
  accentColor?: string;
  label: string;
  sublabel?: string;
  active?: boolean;
  selected?: boolean;
  onClick?: () => void;
  level?: number;
  coneHeight?: number;
}) {
  const legH = 1.15;
  const bodyY = legH + coneHeight;
  const topY = bodyY + height;
  return (
    <group position={position} onClick={onClick}>
      {/* Support legs + ring */}
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((a, i) => (
        <group key={i}>
          <mesh position={[Math.cos(a) * radius * 0.82, legH / 2, Math.sin(a) * radius * 0.82]}>
            <boxGeometry args={[0.14, legH, 0.14]} />
            <meshStandardMaterial {...MAT.carbonSteel} />
          </mesh>
          <mesh position={[Math.cos(a) * radius * 0.82, 0.05, Math.sin(a) * radius * 0.82]}>
            <boxGeometry args={[0.3, 0.1, 0.3]} />
            <meshStandardMaterial {...MAT.concreteEdge} />
          </mesh>
        </group>
      ))}
      {[0.42, 0.85].map((t) => (
        <group key={t} position={[0, legH * t, 0]}>
          {[0, Math.PI / 2].map((a) => (
            <mesh key={a} rotation={[0, a, 0]}>
              <boxGeometry args={[radius * 1.64, 0.055, 0.055]} />
              <meshStandardMaterial {...MAT.carbonSteelDark} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Cone */}
      <mesh position={[0, legH + coneHeight / 2, 0]} castShadow>
        <cylinderGeometry args={[radius, radius * 0.18, coneHeight, 28]} />
        <meshStandardMaterial color={color} metalness={0.76} roughness={0.34} />
      </mesh>
      {/* Shell */}
      <mesh position={[0, bodyY + height / 2, 0]} castShadow>
        <cylinderGeometry args={[radius, radius, height, 30]} />
        <meshStandardMaterial color={color} metalness={0.76} roughness={0.34} envMapIntensity={1.05} />
      </mesh>
      {/* Conical roof and dust collector */}
      <mesh position={[0, topY + 0.28, 0]}>
        <cylinderGeometry args={[radius * 0.18, radius, 0.55, 28]} />
        <meshStandardMaterial {...MAT.carbonSteel} />
      </mesh>
      <mesh position={[0, topY + 0.7, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.36, 16]} />
        <meshStandardMaterial {...MAT.carbonSteelDark} />
      </mesh>
      <mesh position={[0.35, topY + 0.55, 0]}>
        <boxGeometry args={[0.22, 0.22, 0.22]} />
        <meshStandardMaterial color="#3C6A86" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Aeration ring and discharge */}
      <mesh position={[0, legH + 0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 0.45, 0.028, 6, 24]} />
        <meshStandardMaterial {...MAT.stainlessDark} />
      </mesh>
      <mesh position={[0, legH - 0.15, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.35, 14]} />
        <meshStandardMaterial {...MAT.carbonSteel} />
      </mesh>
      <group position={[0, 0.45, radius * 0.55]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.16, 0.16, 1.1, 14]} />
          <meshStandardMaterial {...MAT.carbonSteel} />
        </mesh>
        <mesh position={[0.55, 0, 0]}>
          <boxGeometry args={[0.24, 0.26, 0.3]} />
          <meshStandardMaterial {...MAT.paintedBlue} />
        </mesh>
      </group>

      <LevelGauge position={[radius + 0.13, bodyY, 0]} height={height * 0.86} ratio={level} color={active ? accentColor : '#6C7A84'} />
      <Ladder position={[-(radius + 0.12), 0, 0]} height={Math.min(topY, 4.0)} rotation={[0, Math.PI / 2, 0]} />

      {selected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[radius * 1.45, radius * 1.55, 38]} />
          <meshBasicMaterial color="#E9F0F4" transparent opacity={0.72} toneMapped={false} />
        </mesh>
      )}
      <EquipmentTag position={[0, topY + 1.35, 0]} tag={label} name={sublabel} status={active ? 'FEEDING' : 'STANDBY'} active={active} selected={selected} accent={accentColor} />
    </group>
  );
}

/** Horton sphere for pressurised gas storage. */
export function StorageSphere({
  position,
  radius = 1.4,
  active = false,
  label = 'V-501',
  name = 'Gas storage sphere',
  accentColor = '#43D18B',
  onClick,
}: {
  position: Vec3;
  radius?: number;
  active?: boolean;
  label?: string;
  name?: string;
  accentColor?: string;
  onClick?: () => void;
}) {
  const legCount = 8;
  const centerY = radius + 1.25;
  return (
    <group position={position} onClick={onClick}>
      <mesh position={[0, centerY, 0]} castShadow>
        <sphereGeometry args={[radius, 40, 26]} />
        <meshStandardMaterial color="#B9C2C8" metalness={0.72} roughness={0.28} envMapIntensity={1.2} />
      </mesh>
      {/* Latitude seam bands */}
      {[-0.55, 0, 0.55].map((t) => (
        <mesh key={t} position={[0, centerY + radius * t, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[Math.sqrt(Math.max(0.01, radius * radius - (radius * t) ** 2)), 0.018, 5, 40]} />
          <meshStandardMaterial color="#87949D" metalness={0.75} roughness={0.35} />
        </mesh>
      ))}
      {/* Support legs + ring */}
      {Array.from({ length: legCount }, (_, i) => {
        const a = (i / legCount) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * radius * 0.62, centerY * 0.5, Math.sin(a) * radius * 0.62]}
            rotation={[Math.sin(a) * 0.38, 0, -Math.cos(a) * 0.38]}
          >
            <cylinderGeometry args={[0.07, 0.09, centerY * 0.9, 8]} />
            <meshStandardMaterial {...MAT.carbonSteel} />
          </mesh>
        );
      })}
      <mesh position={[0, 0.42, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 0.62, 0.05, 6, 32]} />
        <meshStandardMaterial {...MAT.carbonSteel} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[radius * 0.85, radius * 0.9, 0.1, 28]} />
        <meshStandardMaterial {...MAT.concreteEdge} />
      </mesh>
      {/* Nozzle / stair tower */}
      <mesh position={[0, centerY + radius + 0.22, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.44, 14]} />
        <meshStandardMaterial {...MAT.stainlessDark} />
      </mesh>
      <Ladder position={[radius + 0.16, 0, 0]} height={centerY + radius * 0.4} rotation={[0, Math.PI / 2, 0]} />
      {active && (
        <pointLight position={[0, centerY, radius + 0.3]} color={accentColor} intensity={8} distance={4} decay={2} />
      )}
      <EquipmentTag position={[0, centerY + radius + 1.0, 0]} tag={label} name={name} status={active ? 'PRESSURISED' : 'STANDBY'} active={active} accent={accentColor} />
    </group>
  );
}
