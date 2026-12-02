'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useDigitalTwinStore } from '@/stores/digitalTwinStore';

/* ============================================================
   ALUMINUM — RED MUD / BAUXITE RESIDUE PROCESSING
   
   Unique scene: Large red mud tank, neutralization reactor,
   pumps, and switchable output paths for bricks/pigments/ceramics.
   Distinctive reddish-brown aesthetic, different from all others.
   ============================================================ */

function BayerProcessUnit() {
  return (
    <group position={[-7, 0, 0]}>
      {/* Main vessel */}
      <mesh position={[0, 2, 0]}>
        <cylinderGeometry args={[1, 1.2, 4, 16]} />
        <meshStandardMaterial color="#44403C" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Top dome */}
      <mesh position={[0, 4.2, 0]}>
        <sphereGeometry args={[1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#44403C" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Piping */}
      <mesh position={[1.3, 2, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 3, 6]} />
        <meshStandardMaterial color="#6B7280" metalness={0.7} roughness={0.3} />
      </mesh>
      <Html position={[0, 5, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#F97316', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Bayer Process Unit
        </div>
      </Html>
    </group>
  );
}

function RedMudTank({ onClick }: { onClick: () => void }) {
  const agRef = useRef<THREE.Mesh>(null!);
  const { isRunning, speed } = useDigitalTwinStore();

  useFrame((_, delta) => {
    if (agRef.current && isRunning) {
      agRef.current.rotation.y += delta * 1.5 * speed;
    }
  });

  return (
    <group position={[-3.5, 0, 0]} onClick={onClick}>
      {/* Large cylindrical tank */}
      <mesh position={[0, 1.8, 0]}>
        <cylinderGeometry args={[1.3, 1.3, 3.6, 20]} />
        <meshStandardMaterial color="#44403C" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* Red mud material visible through top */}
      <mesh position={[0, 2, 0]}>
        <cylinderGeometry args={[1.25, 1.25, 2, 20]} />
        <meshStandardMaterial color="#9A3412" metalness={0.2} roughness={0.7} transparent opacity={0.6} />
      </mesh>
      {/* Slow agitator */}
      <mesh ref={agRef} position={[0, 2.5, 0]}>
        <boxGeometry args={[2, 0.05, 0.12]} />
        <meshStandardMaterial color="#A8A29E" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Tank rim */}
      <mesh position={[0, 3.65, 0]}>
        <torusGeometry args={[1.3, 0.06, 6, 20]} />
        <meshStandardMaterial color="#57534E" metalness={0.6} roughness={0.3} />
      </mesh>
      <Html position={[0, 4.3, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#DC2626', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Red Mud Tank — pH 12.4
        </div>
      </Html>
    </group>
  );
}

function NeutralizationReactor({ onClick }: { onClick: () => void }) {
  const agRef = useRef<THREE.Mesh>(null!);
  const { isRunning, speed } = useDigitalTwinStore();

  useFrame((_, delta) => {
    if (agRef.current && isRunning) {
      agRef.current.rotation.y += delta * 4 * speed;
    }
  });

  return (
    <group position={[0, 0, 0]} onClick={onClick}>
      {/* Reactor vessel */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.9, 1, 3, 16]} />
        <meshStandardMaterial color="#374151" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Agitator blades */}
      <mesh ref={agRef} position={[0, 1.2, 0]}>
        <boxGeometry args={[1.2, 0.04, 0.12]} />
        <meshStandardMaterial color="#9CA3AF" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Shaft */}
      <mesh position={[0, 2.8, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 2, 6]} />
        <meshStandardMaterial color="#6B7280" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Acid dosing inlet */}
      <mesh position={[0.95, 2.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, 0.6, 6]} />
        <meshStandardMaterial color="#22C55E" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* pH indicator light */}
      <mesh position={[0, 3.2, 0]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={0.5} />
      </mesh>
      <Html position={[0, 4, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#22C55E', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Neutralization — pH 8.2
        </div>
      </Html>
    </group>
  );
}

function PumpUnit({ position, label }: { position: [number, number, number]; label: string }) {
  const impRef = useRef<THREE.Mesh>(null!);
  const { isRunning, speed } = useDigitalTwinStore();

  useFrame((_, delta) => {
    if (impRef.current && isRunning) {
      impRef.current.rotation.z += delta * 6 * speed;
    }
  });

  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[0.4, 0.3, 0.3]} />
        <meshStandardMaterial color="#1F2937" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh ref={impRef} position={[0.25, 0, 0]}>
        <torusGeometry args={[0.08, 0.02, 4, 4]} />
        <meshStandardMaterial color="#3B82F6" metalness={0.5} roughness={0.3} />
      </mesh>
      <Html position={[0, 0.5, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.8)', padding: '2px 5px', borderRadius: 3, fontSize: 8, color: '#3B82F6', fontFamily: 'monospace', border: '1px solid #1E2736' }}>
          {label}
        </div>
      </Html>
    </group>
  );
}

function ConditioningMixer({ onClick }: { onClick: () => void }) {
  const paddleRef = useRef<THREE.Mesh>(null!);
  const { isRunning, speed } = useDigitalTwinStore();

  useFrame((_, delta) => {
    if (paddleRef.current && isRunning) {
      paddleRef.current.rotation.y += delta * 2 * speed;
    }
  });

  return (
    <group position={[3, 0, 0]} onClick={onClick}>
      {/* Mixer body */}
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[1.4, 1.6, 1.2]} />
        <meshStandardMaterial color="#374151" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Paddle */}
      <mesh ref={paddleRef} position={[0, 0.8, 0]}>
        <boxGeometry args={[1, 0.04, 0.08]} />
        <meshStandardMaterial color="#9CA3AF" metalness={0.7} roughness={0.3} />
      </mesh>
      <Html position={[0, 2, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#F97316', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Conditioning Mixer
        </div>
      </Html>
    </group>
  );
}

function BrickFormingOutput() {
  return (
    <group position={[6.5, 0, -2]}>
      {/* Press machine */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[1.2, 2, 1]} />
        <meshStandardMaterial color="#374151" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Hydraulic cylinder */}
      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.6, 8]} />
        <meshStandardMaterial color="#6B7280" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Formed bricks — distinctive red-brown */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[1.5, 0.1 + i * 0.13, 0]}>
          <boxGeometry args={[0.22, 0.11, 0.14]} />
          <meshStandardMaterial color="#B91C1C" metalness={0.15} roughness={0.85} />
        </mesh>
      ))}
      <Html position={[0, 2.8, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#DC2626', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Brick Press
        </div>
      </Html>
    </group>
  );
}

function PigmentOutput() {
  return (
    <group position={[6.5, 0, 0]}>
      {/* Grinding mill */}
      <mesh position={[0, 0.8, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.5, 0.5, 1.2, 12]} />
        <meshStandardMaterial color="#374151" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Collection containers */}
      {[0, 1].map((i) => (
        <mesh key={i} position={[1.2 + i * 0.6, 0.4, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.8, 8]} />
          <meshStandardMaterial color="#6B7280" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
      {/* Iron oxide pigment color indicator */}
      <mesh position={[1.2, 0.85, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.05, 8]} />
        <meshStandardMaterial color="#DC2626" metalness={0.1} roughness={0.9} />
      </mesh>
      <Html position={[0, 1.8, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#F97316', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Pigment Mill
        </div>
      </Html>
    </group>
  );
}

function CeramicOutput() {
  return (
    <group position={[6.5, 0, 2]}>
      {/* Calcination furnace */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[1.5, 2, 1]} />
        <meshStandardMaterial color="#44403C" metalness={0.5} roughness={0.5} />
      </mesh>
      {/* Furnace glow */}
      <pointLight position={[0, 1, 0.6]} color="#F97316" intensity={1} distance={2} />
      {/* Output powder */}
      <mesh position={[1.5, 0.15, 0]}>
        <coneGeometry args={[0.3, 0.3, 6]} />
        <meshStandardMaterial color="#FEF3C7" metalness={0.1} roughness={0.9} />
      </mesh>
      <Html position={[0, 2.5, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#EAB308', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Calcination Furnace
        </div>
      </Html>
    </group>
  );
}

function PipeConnector({ from, to }: { from: [number, number, number]; to: [number, number, number] }) {
  const mid: [number, number, number] = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2];
  const len = Math.sqrt((to[0] - from[0]) ** 2 + (to[1] - from[1]) ** 2 + (to[2] - from[2]) ** 2);

  return (
    <mesh position={mid} rotation={[0, 0, Math.atan2(to[1] - from[1], to[0] - from[0])]}>
      <cylinderGeometry args={[0.06, 0.06, len, 6]} />
      <meshStandardMaterial color="#78716C" metalness={0.6} roughness={0.4} />
    </mesh>
  );
}

function AluminumFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 0]}>
      <planeGeometry args={[26, 16]} />
      <meshStandardMaterial color="#1C1917" metalness={0.1} roughness={0.9} />
    </mesh>
  );
}

export default function AluminumScene() {
  const { selectEquipment, outputScenario } = useDigitalTwinStore();

  return (
    <Canvas
      camera={{ position: [8, 8, 12], fov: 50 }}
      shadows
      style={{ background: '#0A0D10' }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[10, 12, 5]} intensity={0.7} castShadow />
      <directionalLight position={[-5, 5, -3]} intensity={0.3} color="#F97316" />

      <OrbitControls enableDamping dampingFactor={0.05} minDistance={4} maxDistance={25} maxPolarAngle={Math.PI / 2.1} />

      <AluminumFloor />
      <BayerProcessUnit />
      <PipeConnector from={[-5.8, 1.5, 0]} to={[-4.8, 1.5, 0]} />
      <RedMudTank onClick={() => selectEquipment('storage_tank')} />
      <PumpUnit position={[-1.8, 0.5, 0.8]} label="Transfer Pump" />
      <PipeConnector from={[-2.2, 1.5, 0]} to={[-0.9, 1.5, 0]} />
      <NeutralizationReactor onClick={() => selectEquipment('neutralizer')} />
      <PumpUnit position={[1.5, 0.5, 0.8]} label="Feed Pump" />
      <PipeConnector from={[0.9, 1, 0]} to={[2.2, 0.8, 0]} />
      <ConditioningMixer onClick={() => selectEquipment('mixer')} />
      <PipeConnector from={[3.7, 0.8, 0]} to={[5.5, 0.8, 0]} />

      {/* Output path changes based on selection */}
      {outputScenario === 'pigments' && <PigmentOutput />}
      {outputScenario === 'ceramic' && <CeramicOutput />}
      {(outputScenario === 'bricks' || outputScenario === 'default') && <BrickFormingOutput />}

      <Environment preset="warehouse" />
    </Canvas>
  );
}
