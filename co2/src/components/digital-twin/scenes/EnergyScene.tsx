'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useDigitalTwinStore } from '@/stores/digitalTwinStore';

/* ============================================================
   ENERGY / THERMAL — FLY ASH VALORIZATION FACILITY
   
   Unique scene: Thermal plant silhouette, ash silo, conveyors,
   mixing tank, and switchable output (concrete/bricks/stabilizer).
   Completely different from CO₂ reactor and Steel crusher plant.
   ============================================================ */

function ThermalPlant() {
  return (
    <group position={[-8, 0, 0]}>
      {/* Cooling tower silhouette */}
      <mesh position={[0, 2.5, -1.5]}>
        <cylinderGeometry args={[1.2, 1.5, 5, 16]} />
        <meshStandardMaterial color="#292524" metalness={0.4} roughness={0.6} />
      </mesh>
      {/* Stack */}
      <mesh position={[1, 2, 0.5]}>
        <cylinderGeometry args={[0.2, 0.25, 4.5, 8]} />
        <meshStandardMaterial color="#44403C" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* Building */}
      <mesh position={[0, 1, 1]}>
        <boxGeometry args={[3, 2, 2.5]} />
        <meshStandardMaterial color="#1C1917" metalness={0.3} roughness={0.7} />
      </mesh>
      <Html position={[0, 5.5, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#EAB308', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Thermal Plant
        </div>
      </Html>
    </group>
  );
}

function ESPCollection({ onClick }: { onClick: () => void }) {
  return (
    <group position={[-4.5, 0, 0]} onClick={onClick}>
      {/* ESP housing */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[1.8, 3, 1.5]} />
        <meshStandardMaterial color="#374151" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Collection hoppers */}
      {[-0.4, 0.4].map((z) => (
        <mesh key={z} position={[0, -0.2, z]}>
          <cylinderGeometry args={[0.1, 0.35, 0.6, 4]} />
          <meshStandardMaterial color="#4B5563" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
      {/* Electrode plates visible */}
      {[-0.3, 0, 0.3].map((z) => (
        <mesh key={z} position={[0, 1.5, z]}>
          <boxGeometry args={[1.5, 2.5, 0.02]} />
          <meshStandardMaterial color="#6B7280" metalness={0.8} roughness={0.2} transparent opacity={0.3} />
        </mesh>
      ))}
      <Html position={[0, 3.5, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#EAB308', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          ESP Ash Collection
        </div>
      </Html>
    </group>
  );
}

function AshSilo({ onClick }: { onClick: () => void }) {
  const { isRunning } = useDigitalTwinStore();
  return (
    <group position={[-2, 0, 0]} onClick={onClick}>
      {/* Silo body */}
      <mesh position={[0, 2.5, 0]}>
        <cylinderGeometry args={[0.9, 0.9, 5, 16]} />
        <meshStandardMaterial color="#4B5563" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Cone bottom */}
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.2, 0.9, 1, 16]} />
        <meshStandardMaterial color="#374151" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Top cap */}
      <mesh position={[0, 5.1, 0]}>
        <coneGeometry args={[0.95, 0.6, 16]} />
        <meshStandardMaterial color="#374151" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* Level indicator */}
      <mesh position={[0.95, 2.5, 0]}>
        <boxGeometry args={[0.05, 4, 0.15]} />
        <meshStandardMaterial color={isRunning ? '#EAB308' : '#374151'} metalness={0.3} roughness={0.5} />
      </mesh>
      <Html position={[0, 5.8, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#EAB308', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Ash Silo — 72%
        </div>
      </Html>
    </group>
  );
}

function MixingTank({ onClick }: { onClick: () => void }) {
  const agitatorRef = useRef<THREE.Mesh>(null!);
  const { isRunning, speed } = useDigitalTwinStore();

  useFrame((_, delta) => {
    if (agitatorRef.current && isRunning) {
      agitatorRef.current.rotation.y += delta * 3 * speed;
    }
  });

  return (
    <group position={[1.5, 0, 0]} onClick={onClick}>
      {/* Tank */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[1, 1.1, 2.4, 16]} />
        <meshStandardMaterial color="#374151" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Agitator */}
      <mesh ref={agitatorRef} position={[0, 1, 0]}>
        <boxGeometry args={[1.4, 0.06, 0.15]} />
        <meshStandardMaterial color="#9CA3AF" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Shaft */}
      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 1.8, 6]} />
        <meshStandardMaterial color="#6B7280" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Motor */}
      <mesh position={[0, 3.2, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.4, 8]} />
        <meshStandardMaterial color="#1F2937" metalness={0.6} roughness={0.4} />
      </mesh>
      <Html position={[0, 3.8, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#EAB308', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Mixing Tank
        </div>
      </Html>
    </group>
  );
}

function ConcreteOutput() {
  return (
    <group position={[5, 0, -2]}>
      {/* Batching plant */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[1.5, 2, 1.5]} />
        <meshStandardMaterial color="#4B5563" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* Molds */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[(i - 1) * 0.5, 0.15, 1.2]}>
          <boxGeometry args={[0.4, 0.3, 0.4]} />
          <meshStandardMaterial color="#9CA3AF" metalness={0.2} roughness={0.7} />
        </mesh>
      ))}
      <Html position={[0, 2.5, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#22C55E', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Low-Carbon Concrete
        </div>
      </Html>
    </group>
  );
}

function BrickOutput() {
  return (
    <group position={[5, 0, 0]}>
      {/* Moulding machine */}
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[1.8, 1.6, 1.2]} />
        <meshStandardMaterial color="#4B5563" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Brick stack */}
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <mesh key={`${row}-${col}`} position={[1.8 + col * 0.25, 0.1 + row * 0.12, (col - 1) * 0.15]}>
            <boxGeometry args={[0.2, 0.1, 0.12]} />
            <meshStandardMaterial color="#B45309" metalness={0.2} roughness={0.8} />
          </mesh>
        ))
      )}
      <Html position={[0, 2, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#F97316', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Geopolymer Bricks
        </div>
      </Html>
    </group>
  );
}

function StabilizerOutput() {
  return (
    <group position={[5, 0, 2]}>
      {/* Blending hopper */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.3, 0.7, 1.5, 8]} />
        <meshStandardMaterial color="#4B5563" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* Bagging machine */}
      <mesh position={[1.2, 0.5, 0]}>
        <boxGeometry args={[0.8, 1, 0.6]} />
        <meshStandardMaterial color="#374151" metalness={0.5} roughness={0.5} />
      </mesh>
      {/* Bags */}
      {[0, 1].map((i) => (
        <mesh key={i} position={[2 + i * 0.5, 0.25, 0]}>
          <boxGeometry args={[0.35, 0.5, 0.25]} />
          <meshStandardMaterial color="#A8A29E" metalness={0.1} roughness={0.9} />
        </mesh>
      ))}
      <Html position={[0, 2.3, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#22C55E', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Soil Stabilizer
        </div>
      </Html>
    </group>
  );
}

function EnergyFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
      <planeGeometry args={[26, 16]} />
      <meshStandardMaterial color="#1C1917" metalness={0.1} roughness={0.9} />
    </mesh>
  );
}

function TransferConveyor({ from, to }: { from: [number, number, number]; to: [number, number, number] }) {
  const mid: [number, number, number] = [
    (from[0] + to[0]) / 2,
    (from[1] + to[1]) / 2,
    (from[2] + to[2]) / 2,
  ];
  const len = Math.sqrt(
    (to[0] - from[0]) ** 2 + (to[1] - from[1]) ** 2 + (to[2] - from[2]) ** 2
  );
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);

  return (
    <mesh position={mid} rotation={[0, 0, angle]}>
      <boxGeometry args={[len, 0.06, 0.5]} />
      <meshStandardMaterial color="#334155" metalness={0.4} roughness={0.6} />
    </mesh>
  );
}

export default function EnergyScene() {
  const { selectEquipment, outputScenario } = useDigitalTwinStore();

  return (
    <Canvas
      camera={{ position: [8, 8, 12], fov: 50 }}
      shadows
      style={{ background: '#0A0D10' }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[10, 12, 5]} intensity={0.7} castShadow />
      <directionalLight position={[-8, 5, -3]} intensity={0.3} color="#EAB308" />

      <OrbitControls enableDamping dampingFactor={0.05} minDistance={4} maxDistance={25} maxPolarAngle={Math.PI / 2.1} />

      <EnergyFloor />
      <ThermalPlant />
      <ESPCollection onClick={() => selectEquipment('esp_hopper')} />
      <TransferConveyor from={[-3.5, 0.5, 0]} to={[-2.8, 1, 0]} />
      <AshSilo onClick={() => selectEquipment('ash_silo')} />
      <TransferConveyor from={[-1, 0.5, 0]} to={[0.5, 0.8, 0]} />
      <MixingTank onClick={() => selectEquipment('mixer')} />
      <TransferConveyor from={[2.5, 0.5, 0]} to={[4, 0.5, 0]} />

      {/* Output section changes based on selected scenario */}
      {outputScenario === 'bricks' && <BrickOutput />}
      {outputScenario === 'stabilizer' && <StabilizerOutput />}
      {(outputScenario === 'concrete' || outputScenario === 'default') && <ConcreteOutput />}

      <Environment preset="warehouse" />
    </Canvas>
  );
}
