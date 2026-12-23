'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS, MAT } from './materials';
import { EquipmentTag } from './instruments';

type Vec3 = [number, number, number];

/** Troughed belt conveyor with idlers, head/tail pulleys, skirt boards and drive. */
export function ConveyorSystem({
  position = [0, 0, 0],
  length = 5.4,
  active = false,
  speed = 1,
  rotation = [0, 0, 0],
  color = '#C97A4B',
  label,
  name = 'Belt conveyor',
}: {
  position?: Vec3;
  length?: number;
  active?: boolean;
  speed?: number;
  rotation?: Vec3;
  color?: string;
  label?: string;
  name?: string;
}) {
  const chunksRef = useRef<THREE.InstancedMesh>(null);
  const cleatsRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const chunkCount = 12;
  const cleatCount = 18;
  const offsets = useMemo(() => Array.from({ length: chunkCount }, (_, i) => i / chunkCount), []);
  const cleatOffsets = useMemo(() => Array.from({ length: cleatCount }, (_, i) => i / cleatCount), []);
  const beltY = 0.9;

  useFrame((state) => {
    const tBase = active ? state.clock.elapsedTime * 0.18 * speed : 0;
    if (chunksRef.current) {
      offsets.forEach((off, i) => {
        const t = (off + tBase) % 1;
        const x = -length / 2 + 0.25 + t * (length - 0.5);
        dummy.position.set(x, beltY + 0.09, i % 2 === 0 ? 0.16 : -0.16);
        dummy.rotation.set(t * 3.2, i * 1.7, 0);
        dummy.scale.setScalar(active ? 1 : 0.001);
        dummy.updateMatrix();
        chunksRef.current!.setMatrixAt(i, dummy.matrix);
      });
      chunksRef.current.instanceMatrix.needsUpdate = true;
    }
    if (cleatsRef.current) {
      cleatOffsets.forEach((off, i) => {
        const t = (off + tBase) % 1;
        const x = -length / 2 + 0.2 + t * (length - 0.4);
        dummy.position.set(x, beltY + 0.015, 0);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        cleatsRef.current!.setMatrixAt(i, dummy.matrix);
      });
      cleatsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  const rollerCount = Math.max(6, Math.floor(length / 0.46));
  return (
    <group position={position} rotation={rotation}>
      {/* Support legs */}
      {[-length * 0.42, -length * 0.15, length * 0.15, length * 0.42].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          {[-0.42, 0.42].map((z) => (
            <mesh key={z} position={[0, 0.34, z]}>
              <boxGeometry args={[0.09, 0.68, 0.09]} />
              <meshStandardMaterial {...MAT.carbonSteel} />
            </mesh>
          ))}
          <mesh position={[0, 0.66, 0]}>
            <boxGeometry args={[0.09, 0.09, 1.0]} />
            <meshStandardMaterial {...MAT.carbonSteel} />
          </mesh>
          <mesh position={[0, 0.18, 0]}>
            <boxGeometry args={[0.05, 0.05, 0.95]} />
            <meshStandardMaterial {...MAT.carbonSteelDark} />
          </mesh>
        </group>
      ))}

      {/* Belt frame / stringers */}
      {[-0.5, 0.5].map((z) => (
        <mesh key={z} position={[0, 0.76, z]}>
          <boxGeometry args={[length, 0.1, 0.08]} />
          <meshStandardMaterial {...MAT.carbonSteel} />
        </mesh>
      ))}
      {/* Troughed idlers */}
      {Array.from({ length: rollerCount }, (_, i) => {
        const x = -length / 2 + 0.3 + (i / (rollerCount - 1)) * (length - 0.6);
        return (
          <group key={i} position={[x, 0.8, 0]}>
            {[-0.34, 0, 0.34].map((z, j) => (
              <mesh key={z} position={[0, 0, z]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.055, 0.055, j === 1 ? 0.38 : 0.3, 8]} />
                <meshStandardMaterial {...MAT.stainlessDark} />
              </mesh>
            ))}
            <mesh position={[0, -0.05, 0.5]} rotation={[0, 0, 0]}>
              <boxGeometry args={[0.06, 0.12, 0.06]} />
              <meshStandardMaterial {...MAT.carbonSteelDark} />
            </mesh>
          </group>
        );
      })}

      {/* Belt surface + skirt boards */}
      <mesh position={[0, 0.85, 0]}>
        <boxGeometry args={[length - 0.1, 0.035, 0.92]} />
        <meshStandardMaterial color="#151A1E" roughness={0.92} metalness={0.02} />
      </mesh>
      {[-0.47, 0.47].map((z) => (
        <mesh key={`skirt-${z}`} position={[0, 0.94, z]}>
          <boxGeometry args={[length - 0.4, 0.16, 0.035]} />
          <meshStandardMaterial {...MAT.carbonSteelDark} />
        </mesh>
      ))}
      {/* Belt cleats */}
      <instancedMesh ref={cleatsRef} args={[undefined, undefined, cleatCount]}>
        <boxGeometry args={[0.035, 0.03, 0.86]} />
        <meshStandardMaterial color="#2C343A" roughness={0.9} />
      </instancedMesh>

      {/* Head + tail pulleys and drive */}
      {[-length / 2 + 0.18, length / 2 - 0.18].map((x, idx) => (
        <group key={x} position={[x, 0.78, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.18, 0.18, 1.02, 16]} />
            <meshStandardMaterial color="#3B464E" metalness={0.8} roughness={0.35} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 1.06, 10]} />
            <meshStandardMaterial {...MAT.stainlessDark} />
          </mesh>
          {idx === 1 && (
            <group position={[0.28, 0.1, 0.55]}>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.16, 0.16, 0.34, 14]} />
                <meshStandardMaterial {...MAT.paintedBlue} />
              </mesh>
              <mesh position={[0.25, -0.05, 0]}>
                <boxGeometry args={[0.3, 0.28, 0.28]} />
                <meshStandardMaterial color="#3C464E" metalness={0.6} roughness={0.45} />
              </mesh>
            </group>
          )}
        </group>
      ))}

      {/* Emergency pull cord */}
      <mesh position={[0, 1.22, -0.56]}>
        <boxGeometry args={[length - 0.3, 0.012, 0.012]} />
        <meshStandardMaterial color="#D9A521" metalness={0.2} roughness={0.6} />
      </mesh>

      {/* Material stream */}
      <instancedMesh ref={chunksRef} args={[undefined, undefined, chunkCount]}>
        <dodecahedronGeometry args={[0.12, 0]} />
        <meshStandardMaterial color={color} roughness={0.88} metalness={0.05} emissive={color} emissiveIntensity={active ? 0.08 : 0.02} />
      </instancedMesh>

      {label && <EquipmentTag position={[0, 1.65, 0]} tag={label} name={name} status={active ? 'TRANSFERRING' : 'STOPPED'} active={active} compact />}
    </group>
  );
}

/** Primary jaw crusher with feed hopper, flywheels, V-belt guard and motor. */
export function JawCrusher({
  position,
  active = false,
  speed = 1,
  label = 'CR-101',
  name = 'Primary jaw crusher',
  onClick,
  selected = false,
  accentColor = '#C97A4B',
}: {
  position: Vec3;
  active?: boolean;
  speed?: number;
  label?: string;
  name?: string;
  onClick?: () => void;
  selected?: boolean;
  accentColor?: string;
}) {
  const flywheel = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  useFrame(({ clock }, delta) => {
    if (flywheel.current && active) flywheel.current.rotation.x += delta * 3.6 * speed;
    if (body.current) {
      body.current.position.y = active ? Math.sin(clock.elapsedTime * 22) * 0.008 : 0;
    }
  });

  return (
    <group position={position} onClick={onClick}>
      <group ref={body}>
        {/* Base frame */}
        <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.8, 0.36, 2.0]} />
          <meshStandardMaterial color="#2B333A" metalness={0.6} roughness={0.5} />
        </mesh>
        {/* Crusher body */}
        <mesh position={[0, 1.2, 0]} castShadow>
          <boxGeometry args={[1.9, 1.45, 1.5]} />
          <meshStandardMaterial color="#4B5861" metalness={0.72} roughness={0.4} />
        </mesh>
        {/* Ribbed side plates */}
        {[-0.6, 0, 0.6].map((x) => (
          <mesh key={x} position={[x, 1.2, 0.77]}>
            <boxGeometry args={[0.12, 1.3, 0.06]} />
            <meshStandardMaterial color="#5C6972" metalness={0.7} roughness={0.38} />
          </mesh>
        ))}
        {/* Feed hopper */}
        <mesh position={[0, 2.35, 0]} rotation={[0, Math.PI / 4, 0]}>
          <cylinderGeometry args={[1.25, 0.62, 0.95, 4]} />
          <meshStandardMaterial color="#55636E" metalness={0.65} roughness={0.45} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 1.9, 0]}>
          <boxGeometry args={[0.9, 0.3, 0.9]} />
          <meshStandardMaterial color="#212A30" roughness={0.9} />
        </mesh>

        {/* Flywheels */}
        {[-1.08, 1.08].map((x, i) => (
          <group key={x} ref={i === 0 ? flywheel : undefined} position={[x, 1.2, 0]} rotation={[0, 0, Math.PI / 2]}>
            <mesh>
              <cylinderGeometry args={[0.46, 0.46, 0.1, 20]} />
              <meshStandardMaterial color="#5D6A73" metalness={0.8} roughness={0.35} />
            </mesh>
            {[0, Math.PI / 3, (2 * Math.PI) / 3].map((a) => (
              <mesh key={a} rotation={[0, 0, a]}>
                <boxGeometry args={[0.06, 0.78, 0.04]} />
                <meshStandardMaterial color="#7C8890" metalness={0.75} roughness={0.35} />
              </mesh>
            ))}
          </group>
        ))}

        {/* Motor and belt guard */}
        <group position={[1.8, 0.6, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.28, 0.28, 0.68, 16]} />
            <meshStandardMaterial {...MAT.paintedBlue} />
          </mesh>
          {[-0.2, 0, 0.2].map((x) => (
            <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.29, 0.014, 5, 16]} />
              <meshStandardMaterial color="#3A6A8D" metalness={0.55} roughness={0.4} />
            </mesh>
          ))}
        </group>
        <mesh position={[1.32, 1.2, 0]}>
          <boxGeometry args={[0.75, 0.9, 0.4]} />
          <meshStandardMaterial color={COLORS.yellow} metalness={0.35} roughness={0.55} />
        </mesh>

        {/* Discharge chute */}
        <group position={[0, 0.48, -1.05]}>
          <mesh rotation={[0.55, 0, 0]}>
            <boxGeometry args={[1.0, 0.08, 0.9]} />
            <meshStandardMaterial {...MAT.carbonSteelDark} />
          </mesh>
          {[-0.5, 0.5].map((x) => (
            <mesh key={x} position={[x, 0.15, -0.12]} rotation={[0.55, 0, 0]}>
              <boxGeometry args={[0.04, 0.34, 0.9]} />
              <meshStandardMaterial {...MAT.carbonSteelDark} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Warning stripes on the base */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[-0.9 + i * 0.32, 0.52, 1.01]}>
          <boxGeometry args={[0.18, 0.1, 0.02]} />
          <meshStandardMaterial color={i % 2 === 0 ? COLORS.yellow : '#15181B'} roughness={0.7} />
        </mesh>
      ))}

      {selected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[1.9, 2.02, 40]} />
          <meshBasicMaterial color="#E9F0F4" transparent opacity={0.72} toneMapped={false} />
        </mesh>
      )}
      <EquipmentTag position={[0, 3.2, 0]} tag={label} name={name} status={active ? 'CRUSHING' : 'STANDBY'} active={active} selected={selected} accent={accentColor} />
    </group>
  );
}

/** Inclined vibrating screen with coil springs, deck mesh and eccentric drive. */
export function VibratingScreen({
  position,
  active = false,
  label = 'SC-101',
  name = 'Vibrating screen',
  onClick,
  selected = false,
  accentColor = '#43D18B',
}: {
  position: Vec3;
  active?: boolean;
  label?: string;
  name?: string;
  onClick?: () => void;
  selected?: boolean;
  accentColor?: string;
}) {
  const deck = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!deck.current) return;
    deck.current.position.x = active ? Math.sin(clock.elapsedTime * 34) * 0.018 : 0;
    deck.current.position.y = 1.2 + (active ? Math.sin(clock.elapsedTime * 27) * 0.012 : 0);
  });

  return (
    <group position={position} onClick={onClick}>
      {/* Base + springs */}
      <mesh position={[0, 0.18, 0]} castShadow>
        <boxGeometry args={[2.9, 0.24, 1.8]} />
        <meshStandardMaterial color="#2B333A" metalness={0.55} roughness={0.55} />
      </mesh>
      {[-1.15, 0, 1.15].map((x) =>
        [-0.65, 0.65].map((z) => (
          <group key={`${x}-${z}`} position={[x, 0.62, z]}>
            {[0, 1, 2, 3].map((i) => (
              <mesh key={i} position={[0, i * 0.085, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.13, 0.022, 6, 14]} />
                <meshStandardMaterial color="#B5453F" metalness={0.45} roughness={0.55} />
              </mesh>
            ))}
          </group>
        ))
      )}

      <group ref={deck} position={[0, 1.2, 0]} rotation={[0, 0, 0.16]}>
        {/* Screen box */}
        <mesh castShadow>
          <boxGeometry args={[2.6, 0.22, 1.5]} />
          <meshStandardMaterial color="#4A5862" metalness={0.72} roughness={0.4} />
        </mesh>
        {/* Deck mesh */}
        <mesh position={[0, 0.13, 0]}>
          <boxGeometry args={[2.4, 0.03, 1.3]} />
          <meshStandardMaterial color="#697781" metalness={0.8} roughness={0.35} />
        </mesh>
        {Array.from({ length: 15 }, (_, i) => (
          <mesh key={i} position={[-1.1 + i * 0.157, 0.16, 0]}>
            <boxGeometry args={[0.018, 0.03, 1.3]} />
            <meshStandardMaterial color="#8A969E" metalness={0.7} roughness={0.35} />
          </mesh>
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <mesh key={`z-${i}`} position={[0, 0.16, -0.6 + i * 0.15]}>
            <boxGeometry args={[2.4, 0.03, 0.018]} />
            <meshStandardMaterial color="#8A969E" metalness={0.7} roughness={0.35} />
          </mesh>
        ))}
        {/* Side walls */}
        {[-0.77, 0.77].map((z) => (
          <mesh key={z} position={[0, 0.24, z]}>
            <boxGeometry args={[2.6, 0.4, 0.05]} />
            <meshStandardMaterial {...MAT.carbonSteelDark} />
          </mesh>
        ))}
        {/* Drive motor with eccentric weights */}
        <group position={[0.2, 0.02, 0.9]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.17, 0.17, 0.42, 14]} />
            <meshStandardMaterial {...MAT.paintedBlue} />
          </mesh>
          <mesh position={[0.26, 0, 0]}>
            <cylinderGeometry args={[0.19, 0.19, 0.06, 14]} />
            <meshStandardMaterial {...MAT.carbonSteelDark} />
          </mesh>
        </group>
        {/* Oversize / undersize chutes */}
        <mesh position={[-0.8, 0.15, -0.95]} rotation={[0.5, 0, 0]}>
          <boxGeometry args={[0.7, 0.06, 0.55]} />
          <meshStandardMaterial {...MAT.carbonSteelDark} />
        </mesh>
      </group>

      {selected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[1.95, 2.06, 40]} />
          <meshBasicMaterial color="#E9F0F4" transparent opacity={0.72} toneMapped={false} />
        </mesh>
      )}
      <EquipmentTag position={[0, 2.45, 0]} tag={label} name={name} status={active ? 'SCREENING' : 'STANDBY'} active={active} selected={selected} accent={accentColor} />
    </group>
  );
}

/** Rotary kiln with tyres, trunnions, drive gear, feed and discharge hoods. */
export function RotaryKiln({
  position,
  length = 5.6,
  radius = 0.8,
  active = false,
  label = 'KL-101',
  name = 'Rotary kiln',
  onClick,
  selected = false,
  accentColor = '#D9763F',
}: {
  position: Vec3;
  length?: number;
  radius?: number;
  active?: boolean;
  label?: string;
  name?: string;
  onClick?: () => void;
  selected?: boolean;
  accentColor?: string;
}) {
  const shell = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (shell.current && active) shell.current.rotation.y += delta * 0.55;
  });

  const tyreX = [-length * 0.28, length * 0.28];
  return (
    <group position={position} onClick={onClick}>
      {/* Support piers */}
      {tyreX.map((x) => (
        <group key={x}>
          <mesh position={[x, 0.55, 0]} castShadow>
            <boxGeometry args={[0.9, 1.1, 1.9]} />
            <meshStandardMaterial {...MAT.concreteEdge} />
          </mesh>
          <mesh position={[x, 1.12, 0]}>
            <boxGeometry args={[1.1, 0.12, 2.1]} />
            <meshStandardMaterial {...MAT.carbonSteelDark} />
          </mesh>
        </group>
      ))}

      {/* Rotating shell (axis along X) */}
      <group position={[0, 2.15, 0]} rotation={[0, 0, Math.PI / 2]}>
        <group ref={shell}>
          <mesh castShadow>
            <cylinderGeometry args={[radius, radius, length, 32]} />
            <meshStandardMaterial color="#54616A" metalness={0.76} roughness={0.38} />
          </mesh>
          {/* Refractory hot band */}
          <mesh>
            <cylinderGeometry args={[radius + 0.012, radius + 0.012, length * 0.2, 32]} />
            <meshStandardMaterial color={active ? '#B8582E' : '#5A4A42'} emissive={active ? '#E06A32' : '#000000'} emissiveIntensity={active ? 0.55 : 0} transparent opacity={0.42} />
          </mesh>
          {/* Tyres */}
          {tyreX.map((x) => (
            <mesh key={x} position={[0, x, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[radius + 0.06, 0.055, 8, 32]} />
              <meshStandardMaterial color="#2F383F" metalness={0.82} roughness={0.35} />
            </mesh>
          ))}
          {/* Drive gear */}
          <mesh position={[0, length * 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[radius + 0.1, 0.07, 8, 40]} />
            <meshStandardMaterial color="#6A767E" metalness={0.8} roughness={0.35} />
          </mesh>
        </group>
      </group>

      {/* Trunnion rollers */}
      {tyreX.map((x) =>
        [-1, 1].map((s) => (
          <mesh key={`${x}-${s}`} position={[x, 1.35, s * radius * 0.9]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.22, 0.22, 0.5, 16]} />
            <meshStandardMaterial color="#55626B" metalness={0.8} roughness={0.35} />
          </mesh>
        ))
      )}

      {/* Feed hood */}
      <group position={[-length / 2 - 0.46, 2.15, 0]}>
        <mesh rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[radius + 0.05, 0.45, 0.95, 24]} />
          <meshStandardMaterial {...MAT.carbonSteel} />
        </mesh>
        <mesh position={[0, 0.52, 0]}>
          <boxGeometry args={[0.62, 0.5, 0.62]} />
          <meshStandardMaterial {...MAT.carbonSteelDark} />
        </mesh>
      </group>
      {/* Discharge hood + burner */}
      <group position={[length / 2 + 0.48, 2.15, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.48, radius + 0.05, 0.95, 24]} />
          <meshStandardMaterial {...MAT.carbonSteel} />
        </mesh>
        <mesh position={[0.35, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.16, 0.2, 0.5, 14]} />
          <meshStandardMaterial color="#3C464E" metalness={0.6} roughness={0.45} />
        </mesh>
        <mesh position={[0.62, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.24, 0.16, 0.22, 14]} />
          <meshStandardMaterial color="#2B333A" metalness={0.6} roughness={0.5} />
        </mesh>
      </group>

      {/* Drive motor / gearbox */}
      <group position={[length * 0.08, 0.85, 1.25]}>
        <mesh>
          <boxGeometry args={[0.8, 0.6, 0.5]} />
          <meshStandardMaterial {...MAT.paintedBlue} />
        </mesh>
        <mesh position={[0.62, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.22, 0.22, 0.45, 14]} />
          <meshStandardMaterial {...MAT.paintedBlue} />
        </mesh>
      </group>

      {selected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[length * 0.52, length * 0.53, 44]} />
          <meshBasicMaterial color="#E9F0F4" transparent opacity={0.7} toneMapped={false} />
        </mesh>
      )}
      <EquipmentTag position={[0, 3.65, 0]} tag={label} name={name} status={active ? 'FIRING' : 'STANDBY'} active={active} selected={selected} accent={accentColor} />
    </group>
  );
}

/** Horizontal CO₂ curing autoclave with bolted door, rail trolley and manifold. */
export function Autoclave({
  position,
  active = false,
  label = 'AC-101',
  name = 'CO₂ curing autoclave',
  onClick,
  selected = false,
  accentColor = '#43D18B',
  length = 4.2,
  radius = 1.1,
}: {
  position: Vec3;
  active?: boolean;
  label?: string;
  name?: string;
  onClick?: () => void;
  selected?: boolean;
  accentColor?: string;
  length?: number;
  radius?: number;
}) {
  const centerY = radius + 0.95;
  return (
    <group position={position} onClick={onClick}>
      {/* Saddle supports */}
      {[-length * 0.3, length * 0.3].map((x) => (
        <group key={x} position={[x, 0.35, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.42, 0.7, radius * 1.6]} />
            <meshStandardMaterial {...MAT.concreteEdge} />
          </mesh>
          <mesh position={[0, 0.32, 0]}>
            <boxGeometry args={[0.55, 0.12, radius * 1.45]} />
            <meshStandardMaterial {...MAT.carbonSteel} />
          </mesh>
        </group>
      ))}

      {/* Main shell */}
      <mesh position={[0, centerY, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[radius, radius, length, 32]} />
        <meshStandardMaterial color="#56636D" metalness={0.75} roughness={0.38} />
      </mesh>
      {/* Cladding seams */}
      {Array.from({ length: 5 }, (_, i) => (
        <mesh key={i} position={[-length / 2 + (length / 4) * i, centerY, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[radius + 0.01, 0.02, 6, 30]} />
          <meshStandardMaterial color="#7B8891" metalness={0.75} roughness={0.35} />
        </mesh>
      ))}
      {/* Dished back head */}
      <mesh position={[-length / 2, centerY, 0]} rotation={[0, 0, Math.PI / 2]}>
        <sphereGeometry args={[radius, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#56636D" metalness={0.75} roughness={0.38} side={THREE.DoubleSide} />
      </mesh>

      {/* Door flange and locking door */}
      <group position={[length / 2 + 0.02, centerY, 0]} rotation={[0, 0, Math.PI / 2]}>
        <mesh>
          <cylinderGeometry args={[radius * 1.12, radius * 1.12, 0.14, 32]} />
          <meshStandardMaterial color="#3C464E" metalness={0.8} roughness={0.35} />
        </mesh>
        {Array.from({ length: 20 }, (_, i) => {
          const a = (i / 20) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * radius * 1.0, 0.1, Math.sin(a) * radius * 1.0]}>
              <cylinderGeometry args={[0.026, 0.026, 0.08, 6]} />
              <meshStandardMaterial {...MAT.stainless} />
            </mesh>
          );
        })}
        <mesh position={[0, 0.16, 0]}>
          <cylinderGeometry args={[radius * 0.38, radius * 0.38, 0.18, 24]} />
          <meshStandardMaterial color="#46535B" metalness={0.72} roughness={0.4} />
        </mesh>
        {[0, Math.PI / 2].map((a) => (
          <mesh key={a} position={[0, 0.27, 0]} rotation={[0, 0, a]}>
            <boxGeometry args={[radius * 0.95, 0.05, 0.08]} />
            <meshStandardMaterial color={COLORS.yellow} metalness={0.5} roughness={0.45} />
          </mesh>
        ))}
      </group>

      {/* CO₂ injection manifold */}
      <group position={[-length * 0.16, centerY + radius + 0.32, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.1, 0.1, 1.2, 12]} />
          <meshStandardMaterial {...MAT.stainlessDark} />
        </mesh>
        {[-0.45, 0.45].map((x) => (
          <mesh key={x} position={[x, 0, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.3, 12]} />
            <meshStandardMaterial {...MAT.stainlessDark} />
          </mesh>
        ))}
      </group>
      <LevelGaugeLike position={[length * 0.28, centerY - 0.5, radius + 0.12]} active={active} color={accentColor} />

      {/* Rail trolley + pallet entering the door */}
      <group position={[length / 2 + 1.15, 0.32, 0]}>
        {[-0.55, 0.55].map((z) => (
          <mesh key={z} position={[0, 0, z]}>
            <boxGeometry args={[1.8, 0.06, 0.06]} />
            <meshStandardMaterial {...MAT.stainlessDark} />
          </mesh>
        ))}
        <mesh position={[0, 0.2, 0]}>
          <boxGeometry args={[1.0, 0.08, 1.15]} />
          <meshStandardMaterial color="#6A5B4A" roughness={0.85} />
        </mesh>
        {[-0.25, 0.25].map((x) => (
          <mesh key={x} position={[x, 0.47, 0]}>
            <boxGeometry args={[0.4, 0.5, 0.85]} />
            <meshStandardMaterial color="#9DA8AE" roughness={0.85} />
          </mesh>
        ))}
      </group>

      {selected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[2.8, 2.92, 44]} />
          <meshBasicMaterial color="#E9F0F4" transparent opacity={0.7} toneMapped={false} />
        </mesh>
      )}
      <EquipmentTag position={[0, centerY + radius + 1.1, 0]} tag={label} name={name} status={active ? 'CURING' : 'STANDBY'} active={active} selected={selected} accent={accentColor} />
    </group>
  );
}

function LevelGaugeLike({ position, active, color }: { position: Vec3; active: boolean; color: string }) {
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.09, 0.09, 0.08, 14]} />
        <meshStandardMaterial color="#222A30" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0, 0.05]}>
        <circleGeometry args={[0.07, 16]} />
        <meshStandardMaterial color="#E9EDEF" />
      </mesh>
      <mesh position={[0, 0, 0.055]} rotation={[0, 0, active ? 0.8 : -0.8]}>
        <boxGeometry args={[0.01, 0.09, 0.006]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={active ? 0.8 : 0.1} />
      </mesh>
    </group>
  );
}

/** PEM electrolyser stack with cell plates, busbars and rectifier cabinet. */
export function ElectrolyzerStack({
  position,
  active = false,
  label = 'EL-101',
  name = 'PEM electrolyser',
  onClick,
  selected = false,
  accentColor = '#5B8FB9',
}: {
  position: Vec3;
  active?: boolean;
  label?: string;
  name?: string;
  onClick?: () => void;
  selected?: boolean;
  accentColor?: string;
}) {
  const plateCount = 26;
  return (
    <group position={position} onClick={onClick}>
      <mesh position={[0, 0.14, 0]} castShadow>
        <boxGeometry args={[3.3, 0.28, 1.35]} />
        <meshStandardMaterial color="#2B333A" metalness={0.55} roughness={0.55} />
      </mesh>
      {/* End plates */}
      {[-1.35, 1.35].map((x) => (
        <mesh key={x} position={[x, 1.15, 0]} castShadow>
          <boxGeometry args={[0.22, 1.75, 1.15]} />
          <meshStandardMaterial color="#3D4951" metalness={0.78} roughness={0.4} />
        </mesh>
      ))}
      {/* Cell stack */}
      {Array.from({ length: plateCount }, (_, i) => (
        <mesh key={i} position={[-1.18 + (i / (plateCount - 1)) * 2.36, 1.15, 0]}>
          <boxGeometry args={[0.045, 1.55, 1.02]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#75838D' : '#4A5862'}
            metalness={0.85}
            roughness={0.3}
            emissive={active ? accentColor : '#000000'}
            emissiveIntensity={active ? (i % 3 === 0 ? 0.14 : 0.04) : 0}
          />
        </mesh>
      ))}
      {/* Tie rods */}
      {[[-0.98, -0.45], [-0.98, 0.45], [0.98, -0.45], [0.98, 0.45]].map(([y, z], i) => (
        <mesh key={i} position={[0, 1.15 + y, z]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.028, 0.028, 2.9, 8]} />
          <meshStandardMaterial {...MAT.stainless} />
        </mesh>
      ))}
      {/* Busbars */}
      {[-0.5, 0.5].map((z) => (
        <mesh key={z} position={[0, 2.12, z]}>
          <boxGeometry args={[2.6, 0.06, 0.16]} />
          <meshStandardMaterial {...MAT.copper} />
        </mesh>
      ))}
      {/* Rectifier cabinet */}
      <group position={[2.35, 0, 0]}>
        <mesh position={[0, 0.9, 0]} castShadow>
          <boxGeometry args={[0.8, 1.8, 1.0]} />
          <meshStandardMaterial color="#3E4A52" metalness={0.55} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.9, 0.51]}>
          <boxGeometry args={[0.62, 1.5, 0.02]} />
          <meshStandardMaterial color="#2A333A" metalness={0.6} roughness={0.45} />
        </mesh>
        {[1.32, 1.26, 1.2].map((y) => (
          <mesh key={y} position={[0, y, 0.53]}>
            <boxGeometry args={[0.4, 0.015, 0.01]} />
            <meshStandardMaterial color="#151A1E" />
          </mesh>
        ))}
        <mesh position={[0.2, 1.0, 0.54]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial color={active ? '#43D18B' : '#5D6B74'} emissive={active ? '#43D18B' : '#000000'} emissiveIntensity={active ? 1.8 : 0.1} />
        </mesh>
      </group>
      {active && (
        <pointLight position={[0, 2.3, 0.4]} intensity={7} distance={4} decay={2} color={accentColor} />
      )}
      {selected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[2.2, 2.32, 40]} />
          <meshBasicMaterial color="#E9F0F4" transparent opacity={0.72} toneMapped={false} />
        </mesh>
      )}
      <EquipmentTag position={[0, 2.8, 0]} tag={label} name={name} status={active ? 'ELECTROLYSING' : 'STANDBY'} active={active} selected={selected} accent={accentColor} />
    </group>
  );
}

/** Vertical tubular photobioreactor bank with LED grow panels and sparging. */
export function PhotobioreactorArray({
  position,
  active = false,
  label = 'PBR-101',
  name = 'Tubular photobioreactor',
  onClick,
  selected = false,
  accentColor = '#43D18B',
  tubes = 7,
}: {
  position: Vec3;
  active?: boolean;
  label?: string;
  name?: string;
  onClick?: () => void;
  selected?: boolean;
  accentColor?: string;
  tubes?: number;
}) {
  const bubblesRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const bubbleCount = tubes * 6;
  const tubeHeight = 2.9;
  const tubeSpacing = 0.42;
  const width = (tubes - 1) * tubeSpacing;

  useFrame(({ clock }) => {
    if (!bubblesRef.current) return;
    for (let i = 0; i < bubbleCount; i++) {
      const ti = i % tubes;
      const phase = (i / bubbleCount) * 1.7;
      const y = active ? ((clock.elapsedTime * 0.22 + phase) % 1) * tubeHeight : 2.0;
      dummy.position.set(-width / 2 + ti * tubeSpacing, y + 0.45, 0.02);
      dummy.scale.setScalar(active ? 1 : 0.001);
      dummy.updateMatrix();
      bubblesRef.current.setMatrixAt(i, dummy.matrix);
    }
    bubblesRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group position={position} onClick={onClick}>
      {/* Frame */}
      <mesh position={[0, 0.1, 0]} castShadow>
        <boxGeometry args={[width + 1.0, 0.2, 1.0]} />
        <meshStandardMaterial color="#2B333A" metalness={0.55} roughness={0.55} />
      </mesh>
      {[-width / 2 - 0.4, width / 2 + 0.4].map((x) =>
        [-0.42, 0.42].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 1.65, z]}>
            <boxGeometry args={[0.09, 3.3, 0.09]} />
            <meshStandardMaterial {...MAT.carbonSteel} />
          </mesh>
        ))
      )}
      {[3.28, 0.28].map((y) => (
        <group key={y} position={[0, y, 0]}>
          {[-0.42, 0.42].map((z) => (
            <mesh key={z} position={[0, 0, z]}>
              <boxGeometry args={[width + 1.0, 0.08, 0.08]} />
              <meshStandardMaterial {...MAT.carbonSteel} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Glass tubes */}
      {Array.from({ length: tubes }, (_, i) => {
        const x = -width / 2 + i * tubeSpacing;
        return (
          <group key={i} position={[x, 1.85, 0]}>
            <mesh>
              <cylinderGeometry args={[0.105, 0.105, tubeHeight, 16, 1, true]} />
              <meshStandardMaterial color="#7BC9A0" transparent opacity={0.28} roughness={0.08} metalness={0.1} side={THREE.DoubleSide} />
            </mesh>
            <mesh>
              <cylinderGeometry args={[0.085, 0.085, tubeHeight - 0.1, 14]} />
              <meshStandardMaterial color={active ? '#2E8C58' : '#1E3A31'} emissive={active ? '#2E8C58' : '#000000'} emissiveIntensity={active ? 0.42 : 0.05} transparent opacity={0.72} roughness={0.4} />
            </mesh>
            {/* End caps */}
            {[-1, 1].map((s) => (
              <mesh key={s} position={[0, (s * tubeHeight) / 2, 0]}>
                <cylinderGeometry args={[0.12, 0.12, 0.09, 12]} />
                <meshStandardMaterial {...MAT.stainlessDark} />
              </mesh>
            ))}
          </group>
        );
      })}

      {/* Top / bottom headers + U-bends */}
      {[0.4, 3.28].map((y, hi) => (
        <group key={y} position={[0, y, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.095, 0.095, width + 0.35, 12]} />
            <meshStandardMaterial {...MAT.stainlessDark} />
          </mesh>
          {Array.from({ length: tubes - 1 }, (_, i) => {
            const x = -width / 2 + tubeSpacing / 2 + i * tubeSpacing;
            return (
              <mesh key={i} position={[x, hi === 0 ? -0.12 : 0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[tubeSpacing / 2, 0.04, 6, 12, Math.PI]} />
                <meshStandardMaterial {...MAT.stainlessDark} />
              </mesh>
            );
          })}
        </group>
      ))}

      {/* LED grow panels behind the tubes */}
      {[1.25, 2.45].map((y) => (
        <group key={y} position={[0, y, -0.34]}>
          <mesh>
            <boxGeometry args={[width + 0.45, 0.55, 0.06]} />
            <meshStandardMaterial color="#242C32" metalness={0.5} roughness={0.5} />
          </mesh>
          {Array.from({ length: 7 }, (_, i) => (
            <mesh key={i} position={[-width / 2 + (i / 6) * width, 0, 0.04]}>
              <boxGeometry args={[0.055, 0.44, 0.02]} />
              <meshStandardMaterial color={active ? '#D45FA8' : '#3C2A3A'} emissive={active ? '#D45FA8' : '#000000'} emissiveIntensity={active ? 1.5 : 0.05} toneMapped={false} />
            </mesh>
          ))}
        </group>
      ))}

      <instancedMesh ref={bubblesRef} args={[undefined, undefined, bubbleCount]}>
        <sphereGeometry args={[0.024, 6, 6]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.8} toneMapped={false} />
      </instancedMesh>

      {active && <pointLight position={[0, 2.3, 0.5]} intensity={8} distance={4.2} decay={2} color="#D45FA8" />}

      {selected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[2.1, 2.22, 40]} />
          <meshBasicMaterial color="#E9F0F4" transparent opacity={0.72} toneMapped={false} />
        </mesh>
      )}
      <EquipmentTag position={[0, 3.9, 0]} tag={label} name={name} status={active ? 'CULTIVATING' : 'STANDBY'} active={active} selected={selected} accent={accentColor} />
    </group>
  );
}

/** Strapped pallet of cured blocks / bricks for dispatch areas. */
export function PalletStack({
  position,
  rotation = [0, 0, 0],
  layers = 4,
  color = '#A6AFB5',
  strap = '#2C343A',
  active = false,
  label,
}: {
  position: Vec3;
  rotation?: Vec3;
  layers?: number;
  color?: string;
  strap?: string;
  active?: boolean;
  label?: string;
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Pallet base */}
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.65, 0.16, 1.25]} />
        <meshStandardMaterial color="#6A5B4A" roughness={0.92} metalness={0.02} />
      </mesh>
      {[-0.55, 0, 0.55].map((x) => (
        <mesh key={x} position={[x, 0.04, 0]}>
          <boxGeometry args={[0.16, 0.1, 1.25]} />
          <meshStandardMaterial color="#57493B" roughness={0.94} />
        </mesh>
      ))}
      {/* Stacked product layers */}
      {Array.from({ length: layers }, (_, layer) =>
        [-0.45, 0.05].map((x) =>
          [-0.42, 0.02, 0.42].map((z) => (
            <mesh key={`${layer}-${x}-${z}`} position={[x, 0.26 + layer * 0.28, z]} castShadow>
              <boxGeometry args={[0.86, 0.25, 0.36]} />
              <meshStandardMaterial
                color={color}
                roughness={0.86}
                metalness={0.04}
                emissive={active ? '#8ED9A6' : '#000000'}
                emissiveIntensity={active ? 0.04 : 0}
              />
            </mesh>
          ))
        )
      )}
      {/* Banding */}
      {[-0.6, 0.6].map((z) => (
        <mesh key={z} position={[0, 0.2 + (layers * 0.28) / 2, z]}>
          <boxGeometry args={[1.72, layers * 0.28 + 0.2, 0.035]} />
          <meshStandardMaterial color={strap} metalness={0.35} roughness={0.6} transparent opacity={0.85} />
        </mesh>
      ))}
      {label && <EquipmentTag position={[0, 0.5 + layers * 0.3, 0]} tag={label} name="Packaged product" status={active ? 'READY' : 'STAGED'} active={active} compact />}
    </group>
  );
}

/** Decanter / disc-stack centrifuge for biomass dewatering. */
export function Centrifuge({
  position,
  active = false,
  label = 'CF-101',
  name = 'Disc-stack centrifuge',
  onClick,
  selected = false,
  accentColor = '#43D18B',
}: {
  position: Vec3;
  active?: boolean;
  label?: string;
  name?: string;
  onClick?: () => void;
  selected?: boolean;
  accentColor?: string;
}) {
  const bowl = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (bowl.current && active) bowl.current.rotation.x += delta * 14;
  });
  return (
    <group position={position} onClick={onClick}>
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[1.7, 0.4, 1.2]} />
        <meshStandardMaterial color="#2B333A" metalness={0.55} roughness={0.55} />
      </mesh>
      {/* Casing */}
      <mesh position={[0, 0.95, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.46, 0.46, 1.2, 24]} />
        <meshStandardMaterial color="#4A5862" metalness={0.72} roughness={0.38} />
      </mesh>
      <mesh position={[0.62, 0.95, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.32, 0.46, 0.4, 24]} />
        <meshStandardMaterial color="#4A5862" metalness={0.72} roughness={0.38} />
      </mesh>
      {/* Rotating bowl end drive */}
      <group ref={bowl} position={[-0.66, 0.95, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.28, 0.28, 0.24, 20]} />
          <meshStandardMaterial color="#6A767E" metalness={0.82} roughness={0.3} />
        </mesh>
        {[0, Math.PI / 2].map((a) => (
          <mesh key={a} rotation={[0, 0, a]}>
            <boxGeometry args={[0.7, 0.04, 0.04]} />
            <meshStandardMaterial color="#8A969E" metalness={0.75} roughness={0.32} />
          </mesh>
        ))}
      </group>
      {/* Motor */}
      <mesh position={[-1.05, 0.95, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.26, 0.26, 0.4, 16]} />
        <meshStandardMaterial {...MAT.paintedBlue} />
      </mesh>
      {/* Feed / discharge pipes */}
      <mesh position={[0.45, 1.5, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 0.6, 10]} />
        <meshStandardMaterial {...MAT.stainlessDark} />
      </mesh>
      <mesh position={[0.2, 0.55, 0.45]} rotation={[0.5, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.5, 10]} />
        <meshStandardMaterial {...MAT.stainlessDark} />
      </mesh>
      {selected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[1.3, 1.4, 36]} />
          <meshBasicMaterial color="#E9F0F4" transparent opacity={0.72} toneMapped={false} />
        </mesh>
      )}
      <EquipmentTag position={[0, 1.85, 0]} tag={label} name={name} status={active ? 'DEWATERING' : 'STANDBY'} active={active} selected={selected} accent={accentColor} compact />
    </group>
  );
}

/** Thermoelectric p-n junction couple array module */
export function ThermoelectricModule({
  position = [0, 0, 0],
  label = 'TE-901',
  sublabel = 'Couple array',
  active = false,
  selected = false,
  onClick,
  accentColor = '#FF0080',
  temperatureHot = 120,
  temperatureCold = 25,
  voltageOutput = 0.5,
  currentOutput = 0.2,
}: {
  position?: [number, number, number];
  label?: string;
  sublabel?: string;
  active?: boolean;
  selected?: boolean;
  onClick?: () => void;
  accentColor?: string;
  temperatureHot?: number;
  temperatureCold?: number;
  voltageOutput?: number;
  currentOutput?: number;
}) {
  const deltaT = Math.max(0, temperatureHot - temperatureCold);
  const powerW = (voltageOutput * currentOutput).toFixed(2);
  return (
    <group position={position} onClick={onClick}>
      {/* Cold-side finned heat sink base */}
      <mesh position={[0, 0.14, 0]} castShadow>
        <boxGeometry args={[2.2, 0.22, 1.4]} />
        <meshStandardMaterial color="#2C3842" metalness={0.78} roughness={0.35} />
      </mesh>
      {[-0.85, -0.5, -0.15, 0.2, 0.55, 0.9].map((x) => (
        <mesh key={x} position={[x, 0.3, 0]}>
          <boxGeometry args={[0.06, 0.18, 1.32]} />
          <meshStandardMaterial color="#4A5A66" metalness={0.82} roughness={0.3} />
        </mesh>
      ))}
      {/* Ceramic substrate plates */}
      <mesh position={[0, 0.44, 0]}>
        <boxGeometry args={[1.95, 0.08, 1.2]} />
        <meshStandardMaterial color="#D8E0E4" metalness={0.15} roughness={0.5} />
      </mesh>
      {/* p-n semiconductor couple array */}
      {[-0.65, -0.32, 0, 0.32, 0.65].map((x, xi) =>
        [-0.3, 0, 0.3].map((z, zi) => (
          <mesh key={`${xi}-${zi}`} position={[x, 0.62, z]}>
            <boxGeometry args={[0.18, 0.26, 0.18]} />
            <meshStandardMaterial
              color={(xi + zi) % 2 === 0 ? '#C95252' : '#5B8FB9'}
              emissive={active ? accentColor : '#000000'}
              emissiveIntensity={active ? 0.18 : 0}
              metalness={0.6}
              roughness={0.35}
            />
          </mesh>
        ))
      )}
      {/* Hot-side ceramic & collector plate */}
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[1.95, 0.08, 1.2]} />
        <meshStandardMaterial color="#D8E0E4" metalness={0.15} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.92, 0]} castShadow>
        <boxGeometry args={[2.1, 0.16, 1.32]} />
        <meshStandardMaterial
          color="#6E3B35"
          emissive="#C95252"
          emissiveIntensity={active ? Math.min(0.45, deltaT / 250) : 0.05}
          metalness={0.65}
          roughness={0.4}
        />
      </mesh>
      {selected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[1.5, 1.62, 36]} />
          <meshBasicMaterial color="#E9F0F4" transparent opacity={0.72} toneMapped={false} />
        </mesh>
      )}
      <EquipmentTag
        position={[0, 1.55, 0]}
        tag={label}
        name={`${sublabel} · ΔT ${deltaT.toFixed(0)}°C · ${powerW}W`}
        status={active ? 'GENERATING' : 'STANDBY'}
        active={active}
        selected={selected}
        accent={accentColor}
        compact
      />
    </group>
  );
}
