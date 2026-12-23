'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { COLORS, MAT } from './materials';

type Vec3 = [number, number, number];

function makeMarkingTexture(text: string, color: string): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = color;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 7;
  ctx.strokeRect(18, 18, canvas.width - 36, canvas.height - 36);
  ctx.globalAlpha = 0.8;
  ctx.fillStyle = color;
  ctx.font = '700 96px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text.toUpperCase(), canvas.width / 2, canvas.height / 2 + 4);
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

export function IndustrialLighting({ accentColor = '#3B9E78' }: { accentColor?: string }) {
  return (
    <>
      <color attach="background" args={[COLORS.background]} />
      <fog attach="fog" args={[COLORS.background, 30, 58]} />

      <hemisphereLight args={['#C6D8E4', '#090C0F', 0.55]} />
      <ambientLight intensity={0.18} />

      {/* Key light — warm high-bay luminaire */}
      <directionalLight
        position={[11, 17, 9]}
        intensity={2.35}
        color="#FFF3E0"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={16}
        shadow-camera-bottom={-16}
        shadow-camera-near={1}
        shadow-camera-far={48}
        shadow-bias={-0.0004}
      />
      {/* Cool fill from the opposite aisle */}
      <directionalLight position={[-12, 9, -10]} intensity={0.85} color="#6FA6D2" />
      {/* Process accent bounce */}
      <pointLight position={[0, 7, 5]} intensity={38} distance={32} decay={2} color={accentColor} />
      <pointLight position={[-9, 4, -4]} intensity={18} distance={22} decay={2} color="#5B8FB9" />

      {/* Offline-generated studio environment for believable metal reflections */}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3.4} position={[0, 9, -8]} scale={[16, 7, 1]} color="#DCEAF5" />
        <Lightformer form="rect" intensity={2.2} position={[-11, 5, 4]} scale={[7, 8, 1]} color="#8FC4E8" />
        <Lightformer form="rect" intensity={1.6} position={[11, 5, 2]} scale={[6, 8, 1]} color="#FFE3BC" />
        <Lightformer form="rect" intensity={1.2} position={[0, -6, 0]} scale={[14, 14, 1]} color="#101418" />
        <Lightformer form="circle" intensity={2.6} position={[0, 12, 2]} scale={[4, 4, 1]} color="#FFFFFF" />
      </Environment>

      <ContactShadows
        position={[0, 0.015, 0]}
        opacity={0.5}
        scale={38}
        blur={2.6}
        far={7}
        resolution={512}
        frames={1}
        color="#000000"
      />
    </>
  );
}

export function IndustrialFloor({
  accentColor = '#3B9E78',
  width = 38,
  depth = 26,
  label,
}: {
  accentColor?: string;
  width?: number;
  depth?: number;
  label?: string;
}) {
  const marking = useMemo(
    () => (label ? makeMarkingTexture(label, accentColor) : null),
    [label, accentColor]
  );

  useEffect(() => {
    return () => {
      marking?.dispose();
    };
  }, [marking]);

  const jointsX = [-width / 2 + 6, -width / 2 + 12, 0, width / 2 - 12, width / 2 - 6];
  const jointsZ = [-depth / 2 + 6, 0, depth / 2 - 6];

  return (
    <group>
      {/* Structural slab with a slightly darker perimeter curb */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[width, 0.16, depth]} />
        <meshStandardMaterial {...MAT.concrete} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]} receiveShadow>
        <planeGeometry args={[width - 0.6, depth - 0.6]} />
        <meshStandardMaterial color="#2A3036" roughness={0.9} metalness={0.05} />
      </mesh>

      {/* Saw-cut expansion joints */}
      {jointsX.map((x) => (
        <mesh key={`jx-${x}`} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.006, 0]}>
          <planeGeometry args={[0.045, depth - 1.2]} />
          <meshBasicMaterial color="#161A1E" toneMapped={false} />
        </mesh>
      ))}
      {jointsZ.map((z) => (
        <mesh key={`jz-${z}`} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, z]}>
          <planeGeometry args={[width - 1.2, 0.045]} />
          <meshBasicMaterial color="#161A1E" toneMapped={false} />
        </mesh>
      ))}

      {/* Painted walkway / safety border */}
      {[
        { p: [0, 0.01, -depth / 2 + 0.35] as Vec3, s: [width - 1.4, 0.08] },
        { p: [0, 0.01, depth / 2 - 0.35] as Vec3, s: [width - 1.4, 0.08] },
      ].map((line, i) => (
        <mesh key={`border-z-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={line.p}>
          <planeGeometry args={line.s as [number, number]} />
          <meshStandardMaterial color={COLORS.yellow} roughness={0.65} metalness={0.2} />
        </mesh>
      ))}
      {[
        { p: [-width / 2 + 0.35, 0.01, 0] as Vec3, s: [0.08, depth - 1.4] },
        { p: [width / 2 - 0.35, 0.01, 0] as Vec3, s: [0.08, depth - 1.4] },
      ].map((line, i) => (
        <mesh key={`border-x-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={line.p}>
          <planeGeometry args={line.s as [number, number]} />
          <meshStandardMaterial color={COLORS.yellow} roughness={0.65} metalness={0.2} />
        </mesh>
      ))}

      {marking && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.5, 0.012, depth / 2 - 2.2]}>
          <planeGeometry args={[9.5, 2.35]} />
          <meshBasicMaterial map={marking} transparent opacity={0.78} depthWrite={false} toneMapped={false} />
        </mesh>
      )}

      <gridHelper args={[width, width, '#222A31', '#1A2026']} position={[0, 0.004, 0]} />
      <pointLight position={[0, 8, 5]} intensity={26} distance={30} decay={2} color={accentColor} />
    </group>
  );
}

/** Square structural frame fabricated from I-beam posts and channel beams. */
export function SteelFrame({
  position,
  width = 4,
  depth = 2.4,
  height = 4,
  accentColor = COLORS.carbonSteel,
  levels = 2,
}: {
  position: Vec3;
  width?: number;
  depth?: number;
  height?: number;
  accentColor?: string;
  levels?: number;
}) {
  const corners: Array<[number, number]> = [
    [-width / 2, -depth / 2],
    [width / 2, -depth / 2],
    [-width / 2, depth / 2],
    [width / 2, depth / 2],
  ];
  return (
    <group position={position}>
      {corners.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, height / 2, 0]} castShadow>
            <boxGeometry args={[0.16, height, 0.16]} />
            <meshStandardMaterial color={accentColor} metalness={0.78} roughness={0.4} />
          </mesh>
          <mesh position={[0, height / 2, 0]}>
            <boxGeometry args={[0.3, height, 0.035]} />
            <meshStandardMaterial color={accentColor} metalness={0.78} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.06, 0]}>
            <boxGeometry args={[0.42, 0.12, 0.42]} />
            <meshStandardMaterial color={COLORS.carbonSteelDark} metalness={0.7} roughness={0.55} />
          </mesh>
        </group>
      ))}
      {Array.from({ length: levels }, (_, j) => {
        const y = (height / levels) * (j + 1);
        return (
          <group key={j} position={[0, y, 0]}>
            <mesh castShadow>
              <boxGeometry args={[width + 0.2, 0.14, 0.14]} />
              <meshStandardMaterial {...MAT.carbonSteel} />
            </mesh>
            {[-depth / 2, depth / 2].map((z) => (
              <mesh key={z} position={[0, 0, z]}>
                <boxGeometry args={[width + 0.2, 0.14, 0.14]} />
                <meshStandardMaterial {...MAT.carbonSteel} />
              </mesh>
            ))}
            {[-width / 2, width / 2].map((x) => (
              <mesh key={x} position={[x, 0, 0]}>
                <boxGeometry args={[0.14, 0.14, depth]} />
                <meshStandardMaterial {...MAT.carbonSteel} />
              </mesh>
            ))}
          </group>
        );
      })}
      {/* Rear cross bracing */}
      {[-width / 2, width / 2].map((x) =>
        [0, 1].map((k) => (
          <mesh
            key={`${x}-${k}`}
            position={[x, (height / 2) * (k === 0 ? 0.75 : 1.25), -depth / 2]}
            rotation={[0, 0, k === 0 ? 0.42 : -0.42]}
          >
            <boxGeometry args={[0.06, height * 0.55, 0.06]} />
            <meshStandardMaterial color={COLORS.carbonSteelDark} metalness={0.75} roughness={0.45} />
          </mesh>
        ))
      )}
    </group>
  );
}

/** OSHA-style access platform with grating, toe board and double handrail. */
export function Platform({
  position,
  width = 2.8,
  depth = 1.8,
  height = 2.4,
  ladder = true,
  accentColor = COLORS.yellow,
}: {
  position: Vec3;
  width?: number;
  depth?: number;
  height?: number;
  ladder?: boolean;
  accentColor?: string;
}) {
  const postSpots: Array<[number, number]> = [
    [-width / 2, -depth / 2],
    [width / 2, -depth / 2],
    [-width / 2, depth / 2],
    [width / 2, depth / 2],
    [0, -depth / 2],
    [0, depth / 2],
    [-width / 2, 0],
    [width / 2, 0],
  ];
  return (
    <group position={position}>
      <mesh position={[0, height, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, 0.07, depth]} />
        <meshStandardMaterial {...MAT.grating} />
      </mesh>
      <mesh position={[0, height - 0.06, depth / 2]}>
        <boxGeometry args={[width, 0.16, 0.035]} />
        <meshStandardMaterial color={accentColor} metalness={0.4} roughness={0.55} />
      </mesh>
      {postSpots.map(([x, z], i) => (
        <mesh key={i} position={[x, height + 0.55, z]}>
          <boxGeometry args={[0.045, 1.1, 0.045]} />
          <meshStandardMaterial color={COLORS.yellow} metalness={0.35} roughness={0.5} />
        </mesh>
      ))}
      {[-depth / 2, depth / 2].map((z) =>
        [0.55, 1.05].map((h) => (
          <mesh key={`${z}-${h}`} position={[0, height + h, z]}>
            <boxGeometry args={[width, 0.04, 0.04]} />
            <meshStandardMaterial color={COLORS.yellow} metalness={0.35} roughness={0.5} />
          </mesh>
        ))
      )}
      {[-width / 2, width / 2].map((x) =>
        [0.55, 1.05].map((h) => (
          <mesh key={`${x}-${h}`} position={[x, height + h, 0]}>
            <boxGeometry args={[0.04, 0.04, depth]} />
            <meshStandardMaterial color={COLORS.yellow} metalness={0.35} roughness={0.5} />
          </mesh>
        ))
      )}
      {/* Diagonal braces to the column line */}
      {[-width / 2, width / 2].map((x) => (
        <mesh key={`brace-${x}`} position={[x, height / 2, -depth / 2]} rotation={[0, 0, x < 0 ? 1.05 : -1.05]}>
          <boxGeometry args={[0.05, height * 0.7, 0.05]} />
          <meshStandardMaterial {...MAT.carbonSteel} />
        </mesh>
      ))}
      {ladder && <Ladder position={[width / 2 - 0.2, 0, depth / 2]} height={height} />}
    </group>
  );
}

export function Ladder({
  position,
  height = 3,
  rotation = [0, 0, 0],
}: {
  position: Vec3;
  height?: number;
  rotation?: Vec3;
}) {
  const rungs = Math.max(3, Math.floor(height / 0.32));
  return (
    <group position={position} rotation={rotation}>
      {[-0.24, 0.24].map((x) => (
        <mesh key={x} position={[x, height / 2, 0]}>
          <boxGeometry args={[0.045, height, 0.045]} />
          <meshStandardMaterial color={COLORS.yellow} metalness={0.4} roughness={0.5} />
        </mesh>
      ))}
      {Array.from({ length: rungs }, (_, i) => (
        <mesh key={i} position={[0, (height / (rungs + 1)) * (i + 1), 0]}>
          <boxGeometry args={[0.48, 0.032, 0.032]} />
          <meshStandardMaterial {...MAT.carbonSteel} />
        </mesh>
      ))}
      {/* Safety cage hoops on tall ladders */}
      {height > 2.6 &&
        Array.from({ length: Math.floor(height / 1.1) }, (_, i) => (
          <mesh key={`cage-${i}`} position={[0, height * 0.42 + i * 0.95, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.42, 0.025, 6, 14, Math.PI]} />
            <meshStandardMaterial color={COLORS.carbonSteel} metalness={0.6} roughness={0.5} />
          </mesh>
        ))}
    </group>
  );
}

/** Multi-level pipe rack / cable tray spine running along the plant. */
export function PipeRack({
  position,
  length = 12,
  depth = 0.8,
  height = 3.4,
  bays = 4,
}: {
  position: Vec3;
  length?: number;
  depth?: number;
  height?: number;
  bays?: number;
}) {
  const bayX = Array.from({ length: bays + 1 }, (_, i) => -length / 2 + (length / bays) * i);
  return (
    <group position={position}>
      {bayX.map((x) => (
        <group key={x} position={[x, 0, 0]}>
          {[-depth / 2, depth / 2].map((z) => (
            <mesh key={z} position={[0, height / 2, z]} castShadow>
              <boxGeometry args={[0.12, height, 0.12]} />
              <meshStandardMaterial {...MAT.carbonSteel} />
            </mesh>
          ))}
          <mesh position={[0, 0.05, 0]}>
            <boxGeometry args={[0.34, 0.1, depth + 0.25]} />
            <meshStandardMaterial {...MAT.concreteEdge} />
          </mesh>
        </group>
      ))}
      {[height - 0.35, height * 0.58].map((y, level) => (
        <group key={y} position={[0, y, 0]}>
          {[-depth / 2, depth / 2].map((z) => (
            <mesh key={z} castShadow>
              <boxGeometry args={[length + 0.2, 0.16, 0.12]} />
              <meshStandardMaterial {...MAT.carbonSteel} />
            </mesh>
          ))}
          {Array.from({ length: Math.floor(length / 0.9) }, (_, i) => (
            <mesh key={`shoe-${i}`} position={[-length / 2 + 0.45 + i * 0.9, 0.12, level === 0 ? 0.08 : -0.1]}>
              <boxGeometry args={[0.16, 0.1, 0.22]} />
              <meshStandardMaterial {...MAT.carbonSteelDark} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Cable tray on the lower level */}
      <mesh position={[0, height * 0.58 + 0.1, 0.26]}>
        <boxGeometry args={[length, 0.06, 0.34]} />
        <meshStandardMaterial color={COLORS.carbonSteelDark} metalness={0.5} roughness={0.6} />
      </mesh>
    </group>
  );
}

/** Concrete equipment foundation with anchor bolts and a chamfered plinth. */
export function Foundation({
  position,
  width = 2.2,
  depth = 2.2,
  height = 0.28,
}: {
  position: Vec3;
  width?: number;
  depth?: number;
  height?: number;
}) {
  const bolts: Array<[number, number]> = [
    [-width / 2 + 0.18, -depth / 2 + 0.18],
    [width / 2 - 0.18, -depth / 2 + 0.18],
    [-width / 2 + 0.18, depth / 2 - 0.18],
    [width / 2 - 0.18, depth / 2 - 0.18],
  ];
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial {...MAT.concreteEdge} />
      </mesh>
      <mesh position={[0, height + 0.02, 0]}>
        <boxGeometry args={[width - 0.16, 0.05, depth - 0.16]} />
        <meshStandardMaterial color="#3A4249" metalness={0.35} roughness={0.7} />
      </mesh>
      {bolts.map(([x, z], i) => (
        <group key={i} position={[x, height + 0.08, z]}>
          <mesh>
            <cylinderGeometry args={[0.045, 0.045, 0.14, 8]} />
            <meshStandardMaterial {...MAT.stainlessDark} />
          </mesh>
          <mesh position={[0, 0.09, 0]}>
            <cylinderGeometry args={[0.075, 0.075, 0.035, 6]} />
            <meshStandardMaterial {...MAT.carbonSteel} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Blinking stack beacon — green running, amber warning, red trip. */
export function StatusBeacon({
  position,
  active = false,
  alarm = false,
  color,
}: {
  position: Vec3;
  active?: boolean;
  alarm?: boolean;
  color?: string;
}) {
  const dome = useRef<THREE.MeshStandardMaterial>(null);
  const light = useRef<THREE.PointLight>(null);
  const tone = alarm ? COLORS.safetyRed : active ? color ?? '#43D18B' : '#6C7A84';

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const blink = alarm ? (Math.sin(t * 9) > 0 ? 1 : 0.08) : active ? 0.72 + Math.sin(t * 2.4) * 0.16 : 0.12;
    if (dome.current) dome.current.emissiveIntensity = blink * 2.4;
    if (light.current) light.current.intensity = blink * 9;
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.05, 0.07, 0.24, 10]} />
        <meshStandardMaterial {...MAT.carbonSteelDark} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.1, 14]} />
        <meshStandardMaterial {...MAT.carbonSteelDark} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <sphereGeometry args={[0.11, 16, 12, 0, Math.PI * 2, 0, Math.PI / 1.8]} />
        <meshStandardMaterial
          ref={dome}
          color={tone}
          emissive={tone}
          emissiveIntensity={active ? 1.4 : 0.1}
          transparent
          opacity={0.88}
          roughness={0.2}
        />
      </mesh>
      <pointLight ref={light} position={[0, 0.55, 0]} color={tone} intensity={active ? 5 : 0} distance={3.2} decay={2} />
    </group>
  );
}

/** Alternating yellow / charcoal hazard marking. */
export function HazardStripe({
  position,
  length = 3,
  width = 0.28,
  rotation = [0, 0, 0],
  segments = 10,
}: {
  position: Vec3;
  length?: number;
  width?: number;
  rotation?: Vec3;
  segments?: number;
}) {
  const seg = length / segments;
  return (
    <group position={position} rotation={rotation}>
      {Array.from({ length: segments }, (_, i) => (
        <mesh key={i} position={[-length / 2 + seg / 2 + i * seg, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[seg, width]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? COLORS.yellow : '#15181B'}
            roughness={0.72}
            metalness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Local field control cabinet with door, vents and operating LEDs. */
export function ControlCabinet({
  position,
  rotation = [0, 0, 0],
  label = 'LOCAL CONTROL',
  active = false,
  alarm = false,
}: {
  position: Vec3;
  rotation?: Vec3;
  label?: string;
  active?: boolean;
  alarm?: boolean;
}) {
  const led = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(({ clock }) => {
    if (led.current) {
      led.current.emissiveIntensity = alarm
        ? Math.sin(clock.elapsedTime * 10) > 0
          ? 3
          : 0.2
        : active
          ? 1.8
          : 0.25;
    }
  });
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0.8, 0]} castShadow>
        <boxGeometry args={[0.72, 1.6, 0.38]} />
        <meshStandardMaterial color="#48535B" metalness={0.55} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.8, 0.195]}>
        <boxGeometry args={[0.6, 1.4, 0.015]} />
        <meshStandardMaterial color="#3A444B" metalness={0.6} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.14, 0.02]}>
        <boxGeometry args={[0.78, 0.1, 0.46]} />
        <meshStandardMaterial {...MAT.carbonSteelDark} />
      </mesh>
      {[1.18, 1.24, 1.3].map((y) => (
        <mesh key={y} position={[0, y, 0.205]}>
          <boxGeometry args={[0.42, 0.02, 0.01]} />
          <meshStandardMaterial color="#1A1F24" roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0.23, 1.0, 0.21]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial ref={led} color={alarm ? COLORS.safetyRed : '#43D18B'} emissive={alarm ? COLORS.safetyRed : '#43D18B'} emissiveIntensity={0.3} />
      </mesh>
      {/* small HMI screen */}
      <mesh position={[-0.13, 0.98, 0.208]}>
        <planeGeometry args={[0.26, 0.18]} />
        <meshBasicMaterial color="#0B1E24" toneMapped={false} />
      </mesh>
      <mesh position={[-0.13, 1.02, 0.212]}>
        <planeGeometry args={[0.2, 0.012]} />
        <meshBasicMaterial color="#38E0B0" toneMapped={false} />
      </mesh>
      <mesh position={[-0.13, 0.98, 0.212]}>
        <planeGeometry args={[0.15, 0.009]} />
        <meshBasicMaterial color="#38E0B0" toneMapped={false} />
      </mesh>
      <mesh position={[-0.13, 0.94, 0.212]}>
        <planeGeometry args={[0.19, 0.009]} />
        <meshBasicMaterial color="#D9A521" toneMapped={false} />
      </mesh>
      <TaglessPlate position={[0, 1.58, 0.2]} text={label} />
    </group>
  );
}

/** Simple engraved plate used inside the canvas without HTML. */
export function TaglessPlate({
  position,
  text,
  width = 0.52,
  color = '#DDE4E8',
}: {
  position: Vec3;
  text: string;
  width?: number;
  color?: string;
}) {
  const texture = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = '#1A2025';
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = '#5A666F';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 504, 120);
    ctx.fillStyle = color;
    ctx.font = '700 48px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text.toUpperCase(), 256, 66);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [text, color]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  if (!texture) return null;
  return (
    <mesh position={position}>
      <planeGeometry args={[width, width * 0.25]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}
