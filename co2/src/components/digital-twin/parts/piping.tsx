'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS, MAT } from './materials';
import { EquipmentTag } from './instruments';

type Vec3 = [number, number, number];

/**
 * Process pipe run with flanged joints, pipe shoes, hangers and an animated
 * flow core. The outer wall is slightly translucent while running so the
 * operator can see material direction without turning the plant into a toy.
 */
export function IndustrialPipe({
  points,
  radius = 0.085,
  color = COLORS.carbonSteel,
  flowColor = '#5CB896',
  active = false,
  speed = 1,
  insulated = false,
  supports = true,
  opacity,
}: {
  points: Vec3[];
  radius?: number;
  color?: string;
  flowColor?: string;
  active?: boolean;
  speed?: number;
  insulated?: boolean;
  supports?: boolean;
  opacity?: number;
}) {
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.18),
    [points]
  );
  const tubeGeom = useMemo(() => new THREE.TubeGeometry(curve, 48, radius, 14, false), [curve, radius]);
  const coreGeom = useMemo(
    () => new THREE.TubeGeometry(curve, 48, radius * 0.52, 8, false),
    [curve, radius]
  );

  const fittings = useMemo(() => {
    const ts = [0.03, 0.3, 0.62, 0.96];
    return ts.map((t) => {
      const pos = curve.getPointAt(t);
      const tangent = curve.getTangentAt(t).normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
      return { pos, quat };
    });
  }, [curve]);

  const supportsData = useMemo(() => {
    if (!supports) return [];
    return [0.18, 0.5, 0.82].map((t) => {
      const p = curve.getPointAt(t);
      return { p, h: Math.max(0.2, p.y) };
    });
  }, [curve, supports]);

  const particleCount = 14;
  const particlesRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const offsets = useMemo(() => Array.from({ length: particleCount }, (_, i) => i / particleCount), []);

  useFrame((state) => {
    if (!particlesRef.current) return;
    const tBase = active ? state.clock.elapsedTime * 0.28 * speed : 0;
    offsets.forEach((off, i) => {
      const t = (off + tBase) % 1;
      const pos = curve.getPointAt(t);
      dummy.position.copy(pos);
      dummy.scale.setScalar(active ? 1 : 0.001);
      dummy.updateMatrix();
      particlesRef.current!.setMatrixAt(i, dummy.matrix);
    });
    particlesRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <mesh geometry={tubeGeom} castShadow>
        <meshStandardMaterial
          color={insulated ? COLORS.insulation : color}
          metalness={insulated ? 0.3 : 0.84}
          roughness={insulated ? 0.62 : 0.3}
          transparent
          opacity={opacity ?? (active ? 0.76 : 0.94)}
          envMapIntensity={1.05}
        />
      </mesh>
      {active && (
        <mesh geometry={coreGeom}>
          <meshStandardMaterial
            color={flowColor}
            emissive={flowColor}
            emissiveIntensity={1.2}
            transparent
            opacity={0.55}
            roughness={0.35}
          />
        </mesh>
      )}

      {/* Bolted flange pairs at joints and battery limits */}
      {fittings.map(({ pos, quat }, i) => (
        <group key={i} position={pos} quaternion={quat}>
          <mesh>
            <cylinderGeometry args={[radius * 1.75, radius * 1.75, 0.055, 16]} />
            <meshStandardMaterial {...MAT.carbonSteelDark} />
          </mesh>
          {Array.from({ length: 8 }, (_, b) => {
            const a = (b / 8) * Math.PI * 2;
            return (
              <mesh key={b} position={[Math.cos(a) * radius * 1.45, 0.04, Math.sin(a) * radius * 1.45]}>
                <cylinderGeometry args={[0.013, 0.013, 0.03, 5]} />
                <meshStandardMaterial {...MAT.stainlessDark} />
              </mesh>
            );
          })}
        </group>
      ))}

      {/* Pipe supports / shoes */}
      {supportsData.map(({ p, h }, i) => (
        <group key={`sup-${i}`} position={[p.x, 0, p.z]}>
          <mesh position={[0, h / 2, 0]}>
            <boxGeometry args={[0.07, h, 0.07]} />
            <meshStandardMaterial {...MAT.carbonSteel} />
          </mesh>
          <mesh position={[0, 0.03, 0]}>
            <boxGeometry args={[0.26, 0.05, 0.26]} />
            <meshStandardMaterial {...MAT.concreteEdge} />
          </mesh>
          <mesh position={[0, h - 0.05, 0]}>
            <boxGeometry args={[0.22, 0.07, 0.16]} />
            <meshStandardMaterial {...MAT.carbonSteelDark} />
          </mesh>
        </group>
      ))}

      {/* Directional flow markers */}
      <instancedMesh ref={particlesRef} args={[undefined, undefined, particleCount]}>
        <boxGeometry args={[radius * 1.35, radius * 1.35, radius * 1.35]} />
        <meshStandardMaterial color={flowColor} emissive={flowColor} emissiveIntensity={1.6} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

export function ControlValve({
  position,
  isOpen = false,
  onClick,
  kind = 'gate',
  actuator = 'manual',
  label,
}: {
  position: Vec3;
  isOpen?: boolean;
  onClick?: () => void;
  kind?: 'gate' | 'ball' | 'butterfly' | 'control';
  actuator?: 'manual' | 'pneumatic' | 'electric';
  label?: string;
}) {
  const wheelRef = useRef<THREE.Group>(null);
  const indicatorRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (wheelRef.current) {
      const target = isOpen ? Math.PI / 2 : 0;
      wheelRef.current.rotation.z += (target - wheelRef.current.rotation.z) * 0.08;
    }
    if (indicatorRef.current) {
      indicatorRef.current.position.y = isOpen ? 0.13 : 0.07;
    }
  });

  const statusColor = isOpen ? '#43D18B' : COLORS.safetyRed;
  const bodyWidth = kind === 'butterfly' ? 0.24 : 0.3;

  return (
    <group position={position} onClick={onClick}>
      {/* Bonnet and body with inlet/outlet flanges on the X axis */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[bodyWidth * 0.62, bodyWidth * 0.62, bodyWidth * 1.3, 16]} />
        <meshStandardMaterial color={isOpen ? '#4D5B54' : '#5A4A4A'} metalness={0.72} roughness={0.35} />
      </mesh>
      {[-bodyWidth * 0.75, bodyWidth * 0.75].map((x) => (
        <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[bodyWidth * 0.82, bodyWidth * 0.82, 0.055, 14]} />
          <meshStandardMaterial {...MAT.carbonSteelDark} />
        </mesh>
      ))}
      {[-0.48, 0.48].map((x) => (
        <mesh key={`noz-${x}`} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.075, 0.075, 0.28, 12]} />
          <meshStandardMaterial {...MAT.carbonSteel} />
        </mesh>
      ))}

      {/* Yoke / stem */}
      <mesh position={[0, 0.28, 0]}>
        <boxGeometry args={[0.2, 0.34, 0.16]} />
        <meshStandardMaterial {...MAT.carbonSteelDark} />
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.028, 0.028, 0.26, 8]} />
        <meshStandardMaterial {...MAT.stainlessDark} />
      </mesh>

      {actuator === 'manual' && (
        <group ref={wheelRef} position={[0, 0.6, 0]} rotation={[0, 0, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.19, 0.028, 8, 22]} />
            <meshStandardMaterial color="#C7CDD1" metalness={0.72} roughness={0.3} />
          </mesh>
          {[0, Math.PI / 3, (2 * Math.PI) / 3].map((a) => (
            <mesh key={a} rotation={[0, 0, a]}>
              <boxGeometry args={[0.38, 0.024, 0.022]} />
              <meshStandardMaterial color="#C7CDD1" metalness={0.72} roughness={0.3} />
            </mesh>
          ))}
        </group>
      )}

      {actuator === 'pneumatic' && (
        <group position={[0, 0.62, 0]}>
          <mesh>
            <cylinderGeometry args={[0.2, 0.2, 0.16, 18]} />
            <meshStandardMaterial color="#2F5B7A" metalness={0.55} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.13, 0]}>
            <cylinderGeometry args={[0.11, 0.16, 0.12, 16]} />
            <meshStandardMaterial color="#2F5B7A" metalness={0.55} roughness={0.4} />
          </mesh>
          <mesh position={[0.2, 0.05, 0]}>
            <boxGeometry args={[0.14, 0.1, 0.1]} />
            <meshStandardMaterial color="#48535B" metalness={0.5} roughness={0.45} />
          </mesh>
        </group>
      )}

      {actuator === 'electric' && (
        <group position={[0, 0.62, 0]}>
          <mesh>
            <boxGeometry args={[0.28, 0.24, 0.24]} />
            <meshStandardMaterial color="#48535B" metalness={0.5} roughness={0.45} />
          </mesh>
          <mesh position={[0.18, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.075, 0.075, 0.18, 12]} />
            <meshStandardMaterial {...MAT.stainlessDark} />
          </mesh>
        </group>
      )}

      {/* Open / closed position indicator */}
      <mesh position={[0, 0.18, 0.2]}>
        <boxGeometry args={[0.06, 0.2, 0.05]} />
        <meshStandardMaterial color="#1A2025" roughness={0.8} />
      </mesh>
      <mesh ref={indicatorRef} position={[0, 0.07, 0.23]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial color={statusColor} emissive={statusColor} emissiveIntensity={1.4} toneMapped={false} />
      </mesh>
      {label && <EquipmentTag position={[0, 0.95, 0]} tag={label} name="Isolation valve" status={isOpen ? 'OPEN' : 'CLOSED'} active={isOpen} compact />}
    </group>
  );
}

export function CentrifugalPump({
  position,
  active = false,
  emergency = false,
  onClick,
  label = 'P-101',
  name = 'Centrifugal pump',
  rotation = [0, 0, 0],
}: {
  position: Vec3;
  active?: boolean;
  emergency?: boolean;
  onClick?: () => void;
  label?: string;
  name?: string;
  rotation?: Vec3;
}) {
  const rotor = useRef<THREE.Group>(null);
  const fan = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (active && !emergency) {
      if (rotor.current) rotor.current.rotation.x += delta * 11;
      if (fan.current) fan.current.rotation.x += delta * 16;
    }
  });

  const status = emergency ? COLORS.safetyRed : active ? '#43D18B' : COLORS.stainlessDark;

  return (
    <group position={position} rotation={rotation} onClick={onClick}>
      {/* Skid / baseplate */}
      <mesh position={[0, 0.11, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.9, 0.2, 0.95]} />
        <meshStandardMaterial color="#2B333A" metalness={0.55} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.23, 0]}>
        <boxGeometry args={[1.7, 0.06, 0.8]} />
        <meshStandardMaterial {...MAT.carbonSteelDark} />
      </mesh>

      {/* Motor with cooling fins */}
      <group position={[-0.58, 0.62, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.29, 0.29, 0.72, 20]} />
          <meshStandardMaterial color="#2F5B7A" metalness={0.55} roughness={0.42} />
        </mesh>
        {[-0.25, -0.1, 0.05, 0.2].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.3, 0.018, 6, 18]} />
            <meshStandardMaterial color="#3A6A8D" metalness={0.55} roughness={0.4} />
          </mesh>
        ))}
        <mesh position={[-0.38, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.31, 0.31, 0.1, 20]} />
          <meshStandardMaterial color="#3A6A8D" metalness={0.6} roughness={0.4} />
        </mesh>
        <group ref={fan} position={[-0.44, 0, 0]}>
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((a) => (
            <mesh key={a} rotation={[0, 0, a]}>
              <boxGeometry args={[0.06, 0.45, 0.025]} />
              <meshStandardMaterial color="#8E9BA6" metalness={0.7} roughness={0.35} />
            </mesh>
          ))}
        </group>
        <mesh position={[0.38, 0, 0]}>
          <boxGeometry args={[0.24, 0.2, 0.42]} />
          <meshStandardMaterial color="#2B333A" metalness={0.6} roughness={0.45} />
        </mesh>
      </group>

      {/* Coupling guard */}
      <mesh position={[-0.02, 0.62, 0]}>
        <boxGeometry args={[0.36, 0.3, 0.35]} />
        <meshStandardMaterial color="#8A6A2E" metalness={0.4} roughness={0.55} />
      </mesh>

      {/* Volute casing + rotating shaft */}
      <group position={[0.42, 0.62, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.36, 0.36, 0.3, 24]} />
          <meshStandardMaterial {...MAT.paintedGreen} />
        </mesh>
        <mesh position={[0, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.2, 0.035, 8, 20]} />
          <meshStandardMaterial {...MAT.carbonSteelDark} />
        </mesh>
        <mesh position={[0, 0, -0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.2, 0.035, 8, 20]} />
          <meshStandardMaterial {...MAT.carbonSteelDark} />
        </mesh>
        <group ref={rotor} position={[0, 0, 0.18]}>
          {[0, Math.PI / 2].map((a) => (
            <mesh key={a} rotation={[0, 0, a]}>
              <boxGeometry args={[0.09, 0.34, 0.02]} />
              <meshStandardMaterial color={active ? '#67D9A4' : COLORS.stainlessDark} emissive={active ? '#2F8A62' : '#000000'} emissiveIntensity={active ? 0.7 : 0} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Suction and discharge nozzles */}
      <mesh position={[-0.2, 0.62, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.11, 0.11, 0.38, 14]} />
        <meshStandardMaterial {...MAT.stainlessDark} />
      </mesh>
      <mesh position={[0.42, 1.0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.34, 14]} />
        <meshStandardMaterial {...MAT.stainlessDark} />
      </mesh>
      <mesh position={[0.42, 1.18, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.05, 14]} />
        <meshStandardMaterial {...MAT.carbonSteelDark} />
      </mesh>

      {/* Local pressure gauge */}
      <group position={[0.42, 1.35, 0.16]} rotation={[0, 0, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.055, 16]} />
          <meshStandardMaterial color="#222A30" metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0, 0.032]}>
          <circleGeometry args={[0.095, 16]} />
          <meshStandardMaterial color="#E9EDEF" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0, 0.04]} rotation={[0, 0, active ? 0.7 : -0.9]}>
          <boxGeometry args={[0.014, 0.11, 0.008]} />
          <meshStandardMaterial color="#B5453F" />
        </mesh>
      </group>

      <StatusDome position={[0.78, 0.35, 0.28]} active={active && !emergency} emergency={emergency} />
      <EquipmentTag
        position={[0, 1.72, 0]}
        tag={label}
        name={name}
        status={emergency ? 'TRIPPED' : active ? 'RUNNING' : 'STANDBY'}
        active={active}
        alarm={emergency}
      />
    </group>
  );
}

function StatusDome({ position, active, emergency }: { position: Vec3; active: boolean; emergency: boolean }) {
  const material = useRef<THREE.MeshStandardMaterial>(null);
  const color = emergency ? COLORS.safetyRed : active ? '#43D18B' : '#5D6B74';
  useFrame(({ clock }) => {
    if (!material.current) return;
    const t = clock.elapsedTime;
    material.current.emissiveIntensity = emergency
      ? Math.sin(t * 10) > 0
        ? 2.6
        : 0.1
      : active
        ? 1.6
        : 0.2;
  });
  return (
    <group position={position}>
      <mesh position={[0, 0.09, 0]}>
        <cylinderGeometry args={[0.04, 0.055, 0.18, 8]} />
        <meshStandardMaterial {...MAT.carbonSteelDark} />
      </mesh>
      <mesh position={[0, 0.23, 0]}>
        <sphereGeometry args={[0.075, 12, 10, 0, Math.PI * 2, 0, Math.PI / 1.8]} />
        <meshStandardMaterial ref={material} color={color} emissive={color} emissiveIntensity={0.2} transparent opacity={0.9} />
      </mesh>
    </group>
  );
}

/** Horizontal shell-and-tube heat exchanger with saddles, nozzles and heads. */
export function HeatExchanger({
  position,
  length = 2.8,
  radius = 0.52,
  active = false,
  label = 'E-101',
  name = 'Heat exchanger',
  onClick,
  rotation = [0, 0, 0],
}: {
  position: Vec3;
  length?: number;
  radius?: number;
  active?: boolean;
  label?: string;
  name?: string;
  onClick?: () => void;
  rotation?: Vec3;
}) {
  return (
    <group position={position} rotation={rotation} onClick={onClick}>
      <mesh position={[0, radius + 0.4, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[radius, radius, length, 28]} />
        <meshStandardMaterial {...MAT.insulation} />
      </mesh>
      {/* Cladding seams */}
      {Array.from({ length: 5 }, (_, i) => (
        <mesh key={i} position={[-length / 2 + (length / 4) * i, radius + 0.4, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[radius + 0.015, 0.018, 6, 24]} />
          <meshStandardMaterial color="#9BA5AC" metalness={0.7} roughness={0.4} />
        </mesh>
      ))}
      {/* Dished heads and tube sheets */}
      {[-length / 2 - 0.16, length / 2 + 0.16].map((x) => (
        <group key={x} position={[x, radius + 0.4, 0]}>
          <mesh rotation={[0, 0, x < 0 ? Math.PI / 2 : -Math.PI / 2]}>
            <sphereGeometry args={[radius * 0.98, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial {...MAT.carbonSteel} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[radius * 1.09, radius * 1.09, 0.06, 24]} />
            <meshStandardMaterial {...MAT.carbonSteelDark} />
          </mesh>
        </group>
      ))}
      {/* Nozzles */}
      {[-length / 4, length / 4].map((x) => (
        <group key={x} position={[x, radius * 2 + 0.38, 0]}>
          <mesh>
            <cylinderGeometry args={[0.13, 0.13, 0.36, 14]} />
            <meshStandardMaterial {...MAT.stainlessDark} />
          </mesh>
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.05, 14]} />
            <meshStandardMaterial {...MAT.carbonSteelDark} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.1, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.11, 0.11, 0.3, 12]} />
        <meshStandardMaterial {...MAT.stainlessDark} />
      </mesh>
      {/* Saddles */}
      {[-length / 2 + 0.55, length / 2 - 0.55].map((x) => (
        <group key={x} position={[x, 0.2, 0]}>
          <mesh>
            <boxGeometry args={[0.18, 0.4, radius * 1.8]} />
            <meshStandardMaterial {...MAT.carbonSteel} />
          </mesh>
          <mesh position={[0, -0.14, 0]}>
            <boxGeometry args={[0.45, 0.08, radius * 2.1]} />
            <meshStandardMaterial {...MAT.concreteEdge} />
          </mesh>
        </group>
      ))}
      {active && (
        <mesh position={[0, radius + 0.4, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[radius + 0.012, radius + 0.012, length * 0.16, 24]} />
          <meshStandardMaterial color="#3B9E78" emissive="#3B9E78" emissiveIntensity={0.55} transparent opacity={0.35} />
        </mesh>
      )}
      <EquipmentTag position={[0, radius * 2 + 1.0, 0]} tag={label} name={name} status={active ? 'IN SERVICE' : 'STANDBY'} active={active} />
    </group>
  );
}

/** Reciprocating/screw compressor package with motor, flywheel and dampeners. */
export function Compressor({
  position,
  active = false,
  emergency = false,
  onClick,
  label = 'K-101',
  name = 'Gas compressor',
  rotation = [0, 0, 0],
}: {
  position: Vec3;
  active?: boolean;
  emergency?: boolean;
  onClick?: () => void;
  label?: string;
  name?: string;
  rotation?: Vec3;
}) {
  const wheel = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (wheel.current && active && !emergency) wheel.current.rotation.x += delta * 7;
  });
  return (
    <group position={position} rotation={rotation} onClick={onClick}>
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.24, 1.15]} />
        <meshStandardMaterial color="#2B333A" metalness={0.55} roughness={0.55} />
      </mesh>
      {/* Crankcase */}
      <mesh position={[-0.1, 0.72, 0]} castShadow>
        <boxGeometry args={[1.1, 0.9, 0.78]} />
        <meshStandardMaterial {...MAT.paintedBlue} />
      </mesh>
      {/* Cylinders */}
      {[-0.48, 0.12].map((x) => (
        <group key={x} position={[x, 1.25, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.2, 0.2, 0.5, 16]} />
            <meshStandardMaterial {...MAT.carbonSteel} />
          </mesh>
          {[-0.15, 0, 0.15].map((xx) => (
            <mesh key={xx} position={[xx, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.205, 0.012, 5, 16]} />
              <meshStandardMaterial {...MAT.carbonSteelDark} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Flywheel */}
      <group ref={wheel} position={[0.78, 0.72, 0.5]} rotation={[0, 0, 0]}>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <cylinderGeometry args={[0.42, 0.42, 0.09, 20]} />
          <meshStandardMaterial color="#59656E" metalness={0.8} roughness={0.35} />
        </mesh>
        {[0, Math.PI / 3, (2 * Math.PI) / 3].map((a) => (
          <mesh key={a} rotation={[0, Math.PI / 2, a]}>
            <boxGeometry args={[0.04, 0.7, 0.04]} />
            <meshStandardMaterial color="#8E9BA6" metalness={0.7} roughness={0.35} />
          </mesh>
        ))}
      </group>
      {/* Motor */}
      <group position={[-1.05, 0.72, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.31, 0.31, 0.6, 18]} />
          <meshStandardMaterial color="#2F5B7A" metalness={0.55} roughness={0.42} />
        </mesh>
        {[-0.18, 0, 0.18].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.32, 0.016, 6, 18]} />
            <meshStandardMaterial color="#3A6A8D" metalness={0.55} roughness={0.4} />
          </mesh>
        ))}
      </group>
      {/* Pulsation dampeners */}
      {[0.35, -0.35].map((z) => (
        <group key={z} position={[0.62, 1.36, z]}>
          <mesh>
            <cylinderGeometry args={[0.12, 0.12, 0.5, 14]} />
            <meshStandardMaterial {...MAT.carbonSteel} />
          </mesh>
          <mesh position={[0, 0.29, 0]}>
            <sphereGeometry args={[0.12, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial {...MAT.carbonSteel} />
          </mesh>
        </group>
      ))}
      <StatusDome position={[1.03, 0.32, 0.55]} active={active && !emergency} emergency={emergency} />
      <EquipmentTag position={[0, 1.98, 0]} tag={label} name={name} status={emergency ? 'TRIPPED' : active ? 'LOADED' : 'STANDBY'} active={active} alarm={emergency} />
    </group>
  );
}
