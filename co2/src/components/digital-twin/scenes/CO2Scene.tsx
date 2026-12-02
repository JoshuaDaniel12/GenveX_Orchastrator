'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useIoTStore } from '@/stores/iotStore';
import { useDigitalTwinStore } from '@/stores/digitalTwinStore';

/* ============================================================
   CO₂ MINERAL CARBONATION REACTOR
   
   Unique scene: Chemical reactor with gas flow, bubbles,
   reaction tank, pump, and precipitation collection.
   
   NOT a generic factory — this is a wet chemistry process.
   ============================================================ */

function CO2SourceChamber({ onClick }: { onClick: () => void }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const { co2_ppm } = useIoTStore();
  const intensity = co2_ppm ? Math.min(co2_ppm / 1200, 1) : 0.3;

  return (
    <group position={[-6, 0, 0]} onClick={onClick}>
      {/* Main vessel */}
      <mesh ref={meshRef} position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.8, 0.9, 2.4, 16]} />
        <meshStandardMaterial color="#4A5568" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Top cap */}
      <mesh position={[0, 2.5, 0]}>
        <sphereGeometry args={[0.8, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#4A5568" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Gas emission indicator */}
      <mesh position={[0, 3.0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.6, 8]} />
        <meshStandardMaterial color="#718096" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* Emission glow */}
      <pointLight position={[0, 3.3, 0]} color="#22C55E" intensity={intensity * 2} distance={3} />
      <Html position={[0, 3.8, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#22C55E', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          CO₂ Source {co2_ppm ? `${co2_ppm} ppm` : '—'}
        </div>
      </Html>
    </group>
  );
}

function GasPipeline() {
  const points = useMemo(() => [
    new THREE.Vector3(-5.1, 1.5, 0),
    new THREE.Vector3(-4, 1.5, 0),
    new THREE.Vector3(-3, 1.8, 0),
    new THREE.Vector3(-1.5, 1.8, 0),
  ], []);
  
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);
  const tubeGeom = useMemo(() => new THREE.TubeGeometry(curve, 20, 0.12, 8, false), [curve]);

  return (
    <group>
      <mesh geometry={tubeGeom}>
        <meshStandardMaterial color="#63B3ED" metalness={0.6} roughness={0.3} transparent opacity={0.8} />
      </mesh>
      {/* Pipe supports */}
      {[-4, -3, -2].map((x) => (
        <mesh key={x} position={[x, 0.75, 0]}>
          <boxGeometry args={[0.08, 1.5, 0.08]} />
          <meshStandardMaterial color="#4A5568" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function Valve({ position, isOpen, onClick }: { position: [number, number, number]; isOpen: boolean; onClick: () => void }) {
  const handleRef = useRef<THREE.Mesh>(null!);
  
  useFrame(() => {
    if (handleRef.current) {
      const target = isOpen ? Math.PI / 2 : 0;
      handleRef.current.rotation.z += (target - handleRef.current.rotation.z) * 0.05;
    }
  });

  return (
    <group position={position} onClick={onClick}>
      {/* Valve body */}
      <mesh>
        <cylinderGeometry args={[0.2, 0.2, 0.3, 8]} />
        <meshStandardMaterial color={isOpen ? '#22C55E' : '#EF4444'} metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Handle */}
      <mesh ref={handleRef} position={[0, 0.25, 0]}>
        <boxGeometry args={[0.4, 0.06, 0.06]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.5} roughness={0.3} />
      </mesh>
      <Html position={[0, 0.6, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '2px 6px', borderRadius: 3, fontSize: 9, color: isOpen ? '#22C55E' : '#EF4444', fontFamily: 'monospace', border: '1px solid #1E2736' }}>
          {isOpen ? 'OPEN' : 'CLOSED'}
        </div>
      </Html>
    </group>
  );
}

function Pump({ onClick }: { onClick: () => void }) {
  const impellerRef = useRef<THREE.Mesh>(null!);
  const { pump, emergencyStop } = useIoTStore();

  useFrame((_, delta) => {
    if (impellerRef.current && pump && !emergencyStop) {
      impellerRef.current.rotation.y += delta * 5;
    }
  });

  return (
    <group position={[-1, 0.3, 1.5]} onClick={onClick}>
      {/* Pump housing */}
      <mesh>
        <boxGeometry args={[0.6, 0.5, 0.6]} />
        <meshStandardMaterial color="#2D3748" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Impeller visible through top */}
      <mesh ref={impellerRef} position={[0, 0.3, 0]}>
        <torusGeometry args={[0.15, 0.04, 4, 6]} />
        <meshStandardMaterial color={pump ? '#3B82F6' : '#4A5568'} metalness={0.5} roughness={0.3} />
      </mesh>
      {/* Motor */}
      <mesh position={[0.4, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.4, 8]} />
        <meshStandardMaterial color="#1A202C" metalness={0.6} roughness={0.4} />
      </mesh>
      <Html position={[0, 0.8, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '2px 6px', borderRadius: 3, fontSize: 9, color: pump ? '#3B82F6' : '#6E7681', fontFamily: 'monospace', border: '1px solid #1E2736' }}>
          Pump {pump ? 'ON' : 'OFF'}
        </div>
      </Html>
    </group>
  );
}

function ReactionTank({ onClick }: { onClick: () => void }) {
  const bubblesRef = useRef<THREE.InstancedMesh>(null!);
  const { co2_ppm, pump, emergencyStop } = useIoTStore();
  const bubbleCount = 30;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const bubbleData = useRef(
    Array.from({ length: bubbleCount }, () => ({
      x: (Math.random() - 0.5) * 0.8,
      y: Math.random() * 1.5 - 0.5,
      z: (Math.random() - 0.5) * 0.8,
      speed: 0.3 + Math.random() * 0.5,
      scale: 0.02 + Math.random() * 0.04,
    }))
  );

  useFrame((_, delta) => {
    if (!bubblesRef.current) return;
    const active = pump && !emergencyStop;
    const intensity = co2_ppm ? Math.min(co2_ppm / 1000, 1) : 0.3;

    bubbleData.current.forEach((b, i) => {
      if (active) {
        b.y += delta * b.speed * 1 * intensity * 2;
        if (b.y > 1.5) {
          b.y = -0.5;
          b.x = (Math.random() - 0.5) * 0.8;
          b.z = (Math.random() - 0.5) * 0.8;
        }
      }
      dummy.position.set(b.x, b.y, b.z);
      dummy.scale.setScalar(active ? b.scale : 0);
      dummy.updateMatrix();
      bubblesRef.current.setMatrixAt(i, dummy.matrix);
    });
    bubblesRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group position={[0, 0, 0]} onClick={onClick}>
      {/* Tank body — transparent to show bubbles */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[1, 1, 2.8, 24]} />
        <meshStandardMaterial color="#1A365D" metalness={0.3} roughness={0.2} transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      {/* Tank bottom */}
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[1, 0.85, 0.2, 24]} />
        <meshStandardMaterial color="#2D3748" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Liquid level */}
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.95, 0.95, 1.8, 24]} />
        <meshStandardMaterial color="#2563EB" metalness={0.1} roughness={0.6} transparent opacity={0.3} />
      </mesh>
      {/* Bubbles — instanced for performance */}
      <instancedMesh ref={bubblesRef} args={[undefined, undefined, bubbleCount]} position={[0, 1, 0]}>
        <sphereGeometry args={[1, 6, 6]} />
        <meshStandardMaterial color="#93C5FD" transparent opacity={0.7} />
      </instancedMesh>
      {/* Agitator shaft */}
      <mesh position={[0, 2.8, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 1.2, 6]} />
        <meshStandardMaterial color="#718096" metalness={0.7} roughness={0.3} />
      </mesh>
      <Html position={[0, 3.5, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#93C5FD', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Reaction Tank
        </div>
      </Html>
    </group>
  );
}

function CaCO3Collector({ onClick }: { onClick: () => void }) {
  const { pump, emergencyStop } = useIoTStore();
  const pileScale = (pump && !emergencyStop) ? 1 : 0.3;

  return (
    <group position={[4, 0, 0]} onClick={onClick}>
      {/* Collection bin */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1.4, 1, 1.2]} />
        <meshStandardMaterial color="#2D3748" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* CaCO₃ material pile */}
      <mesh position={[0, 1.1, 0]} scale={[pileScale, pileScale, pileScale]}>
        <coneGeometry args={[0.5, 0.4, 8]} />
        <meshStandardMaterial color="#F7FAFC" metalness={0.1} roughness={0.8} />
      </mesh>
      <Html position={[0, 2, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#E2E8F0', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          CaCO₃ Output
        </div>
      </Html>
    </group>
  );
}

function OutputPipeline() {
  const points = useMemo(() => [
    new THREE.Vector3(1, 0.5, 0),
    new THREE.Vector3(2, 0.5, 0),
    new THREE.Vector3(3, 0.5, 0),
    new THREE.Vector3(3.3, 0.5, 0),
  ], []);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);
  const tubeGeom = useMemo(() => new THREE.TubeGeometry(curve, 12, 0.08, 8, false), [curve]);

  return (
    <mesh geometry={tubeGeom}>
      <meshStandardMaterial color="#A0AEC0" metalness={0.5} roughness={0.4} />
    </mesh>
  );
}

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]}>
      <planeGeometry args={[20, 14]} />
      <meshStandardMaterial color="#0F1318" metalness={0.1} roughness={0.9} />
    </mesh>
  );
}

function EmergencyBeacon() {
  const { emergencyStop } = useIoTStore();
  const ref = useRef<THREE.PointLight>(null!);

  useFrame(({ clock }) => {
    if (ref.current && emergencyStop) {
      ref.current.intensity = (Math.sin(clock.elapsedTime * 6) + 1) * 3;
    }
  });

  if (!emergencyStop) return null;

  return (
    <>
      <pointLight ref={ref} position={[0, 5, 0]} color="#EF4444" intensity={3} distance={15} />
      <Html position={[0, 5, 0]} center>
        <div style={{
          background: 'rgba(239,68,68,0.9)',
          padding: '6px 16px',
          borderRadius: 4,
          fontSize: 14,
          fontWeight: 700,
          color: '#fff',
          fontFamily: 'Inter, sans-serif',
          letterSpacing: '0.1em',
          animation: 'pulse 0.5s infinite alternate',
        }}>
          ⚠ EMERGENCY STOP ⚠
        </div>
      </Html>
    </>
  );
}

export default function CO2Scene() {
  const { selectEquipment } = useDigitalTwinStore();
  const { approval } = useIoTStore();

  return (
    <Canvas
      camera={{ position: [5, 5, 8], fov: 50 }}
      shadows
      style={{ background: '#0A0D10' }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[8, 10, 5]} intensity={0.8} castShadow />
      <directionalLight position={[-5, 5, -3]} intensity={0.3} color="#3B82F6" />

      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={3}
        maxDistance={20}
        maxPolarAngle={Math.PI / 2.1}
      />

      <Floor />
      <EmergencyBeacon />

      {/* Process flow: Source → Pipeline → Valve → Reactor → Collector */}
      <CO2SourceChamber onClick={() => selectEquipment('co2_source')} />
      <GasPipeline />
      <Valve position={[-1.5, 1.8, 0]} isOpen={approval} onClick={() => selectEquipment('valve_1')} />
      <Pump onClick={() => selectEquipment('pump')} />
      <ReactionTank onClick={() => selectEquipment('reactor')} />
      <OutputPipeline />
      <CaCO3Collector onClick={() => selectEquipment('collector')} />

      <Environment preset="night" />
    </Canvas>
  );
}
