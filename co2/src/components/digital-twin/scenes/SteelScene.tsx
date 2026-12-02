'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useDigitalTwinStore } from '@/stores/digitalTwinStore';

/* ============================================================
   STEEL & IRON — SLAG PROCESSING FACILITY
   
   Completely different from CO₂: dry materials processing
   with conveyors, crusher, screening, and aggregate storage.
   ============================================================ */

function SlagCollectionArea({ onClick }: { onClick: () => void }) {
  return (
    <group position={[-7, 0, 0]} onClick={onClick}>
      {/* Open-top container */}
      <mesh position={[0, 0.6, 0]}>
        <boxGeometry args={[2.5, 1.2, 2]} />
        <meshStandardMaterial color="#78716C" metalness={0.6} roughness={0.5} />
      </mesh>
      {/* Inner dark (slag material) */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[2.2, 0.4, 1.7]} />
        <meshStandardMaterial color="#292524" metalness={0.3} roughness={0.8} />
      </mesh>
      {/* Glow to simulate hot slag */}
      <pointLight position={[0, 1.2, 0]} color="#F97316" intensity={1.5} distance={3} />
      <Html position={[0, 2, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#F97316', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Slag Collection
        </div>
      </Html>
    </group>
  );
}

function CoolingArea({ onClick }: { onClick: () => void }) {
  return (
    <group position={[-4, 0, 0]} onClick={onClick}>
      {/* Flat cooling bed */}
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[2, 0.3, 2.5]} />
        <meshStandardMaterial color="#57534E" metalness={0.4} roughness={0.7} />
      </mesh>
      {/* Cooling material surface */}
      <mesh position={[0, 0.35, 0]}>
        <boxGeometry args={[1.8, 0.1, 2.3]} />
        <meshStandardMaterial color="#44403C" metalness={0.3} roughness={0.9} />
      </mesh>
      {/* Water spray nozzles */}
      {[-0.6, 0, 0.6].map((z) => (
        <mesh key={z} position={[0, 1.2, z]}>
          <cylinderGeometry args={[0.03, 0.05, 0.3, 6]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
      {/* Support frame */}
      <mesh position={[0, 0.7, -1.3]}>
        <boxGeometry args={[0.06, 1.4, 0.06]} />
        <meshStandardMaterial color="#64748B" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.7, 1.3]}>
        <boxGeometry args={[0.06, 1.4, 0.06]} />
        <meshStandardMaterial color="#64748B" metalness={0.5} roughness={0.4} />
      </mesh>
      <Html position={[0, 1.8, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#94A3B8', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Cooling Bed
        </div>
      </Html>
    </group>
  );
}

function ConveyorBelt({ start, end, label }: { start: [number, number, number]; end: [number, number, number]; label?: string }) {
  const beltRef = useRef<THREE.Mesh>(null!);
  const { isRunning, speed } = useDigitalTwinStore();

  const length = Math.sqrt(
    Math.pow(end[0] - start[0], 2) +
    Math.pow(end[1] - start[1], 2) +
    Math.pow(end[2] - start[2], 2)
  );
  const midX = (start[0] + end[0]) / 2;
  const midY = (start[1] + end[1]) / 2;
  const midZ = (start[2] + end[2]) / 2;

  useFrame((_, delta) => {
    if (beltRef.current && isRunning) {
      const mat = beltRef.current.material as THREE.MeshStandardMaterial;
      if (mat.map) {
        mat.map.offset.x += delta * 0.5 * speed;
      }
    }
  });

  return (
    <group>
      {/* Belt */}
      <mesh ref={beltRef} position={[midX, midY, midZ]}>
        <boxGeometry args={[length, 0.08, 0.8]} />
        <meshStandardMaterial color="#334155" metalness={0.4} roughness={0.6} />
      </mesh>
      {/* Support frame */}
      <mesh position={[midX, midY - 0.3, midZ]}>
        <boxGeometry args={[length, 0.05, 0.9]} />
        <meshStandardMaterial color="#1E293B" metalness={0.5} roughness={0.5} />
      </mesh>
      {/* Legs */}
      {[start[0] + 0.3, end[0] - 0.3].map((x) => (
        <React.Fragment key={x}>
          <mesh position={[x, midY - 0.5, midZ - 0.4]}>
            <boxGeometry args={[0.06, 0.8, 0.06]} />
            <meshStandardMaterial color="#475569" metalness={0.5} roughness={0.5} />
          </mesh>
          <mesh position={[x, midY - 0.5, midZ + 0.4]}>
            <boxGeometry args={[0.06, 0.8, 0.06]} />
            <meshStandardMaterial color="#475569" metalness={0.5} roughness={0.5} />
          </mesh>
        </React.Fragment>
      ))}
      {label && (
        <Html position={[midX, midY + 0.5, midZ]} center>
          <div style={{ background: 'rgba(10,13,16,0.9)', padding: '2px 6px', borderRadius: 3, fontSize: 9, color: '#94A3B8', fontFamily: 'monospace', border: '1px solid #1E2736' }}>
            {label}
          </div>
        </Html>
      )}
    </group>
  );
}

function CrusherUnit({ onClick }: { onClick: () => void }) {
  const jawRef = useRef<THREE.Mesh>(null!);
  const { isRunning, speed } = useDigitalTwinStore();

  useFrame(({ clock }) => {
    if (jawRef.current && isRunning) {
      jawRef.current.rotation.z = Math.sin(clock.elapsedTime * 4 * speed) * 0.08;
    }
  });

  return (
    <group position={[-1, 0, 0]} onClick={onClick}>
      {/* Crusher housing */}
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[1.5, 2.4, 1.8]} />
        <meshStandardMaterial color="#374151" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Jaw plate */}
      <mesh ref={jawRef} position={[0, 1.5, 0.95]}>
        <boxGeometry args={[1.2, 1.4, 0.1]} />
        <meshStandardMaterial color="#6B7280" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Motor */}
      <mesh position={[0.9, 1.5, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.8, 12]} />
        <meshStandardMaterial color="#1F2937" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Input hopper */}
      <mesh position={[0, 2.7, 0]}>
        <cylinderGeometry args={[0.9, 0.5, 0.8, 4]} />
        <meshStandardMaterial color="#4B5563" metalness={0.5} roughness={0.4} />
      </mesh>
      <Html position={[0, 3.5, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#94A3B8', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Jaw Crusher
        </div>
      </Html>
    </group>
  );
}

function ScreeningUnit({ onClick }: { onClick: () => void }) {
  const screenRef = useRef<THREE.Group>(null!);
  const { isRunning, speed } = useDigitalTwinStore();

  useFrame(({ clock }) => {
    if (screenRef.current && isRunning) {
      screenRef.current.position.x = Math.sin(clock.elapsedTime * 12 * speed) * 0.03;
      screenRef.current.position.z = Math.cos(clock.elapsedTime * 12 * speed) * 0.02;
    }
  });

  return (
    <group position={[2, 0, 0]} onClick={onClick}>
      <group ref={screenRef}>
        {/* Screen deck */}
        <mesh position={[0, 1.0, 0]} rotation={[0.1, 0, 0]}>
          <boxGeometry args={[1.8, 0.1, 1.5]} />
          <meshStandardMaterial color="#4B5563" metalness={0.5} roughness={0.4} wireframe={false} />
        </mesh>
        {/* Screen mesh (wireframe) */}
        <mesh position={[0, 1.05, 0]} rotation={[0.1, 0, 0]}>
          <planeGeometry args={[1.6, 1.3, 8, 8]} />
          <meshStandardMaterial color="#6B7280" wireframe transparent opacity={0.5} />
        </mesh>
      </group>
      {/* Frame */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[2, 0.06, 1.6]} />
        <meshStandardMaterial color="#374151" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Springs */}
      {[[-0.8, -0.7], [-0.8, 0.7], [0.8, -0.7], [0.8, 0.7]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.3, z]}>
          <cylinderGeometry args={[0.06, 0.06, 0.4, 6]} />
          <meshStandardMaterial color="#EAB308" metalness={0.5} roughness={0.3} />
        </mesh>
      ))}
      <Html position={[0, 1.8, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#EAB308', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Vibrating Screen
        </div>
      </Html>
    </group>
  );
}

function StorageBins({ onClick }: { onClick: () => void }) {
  const binColors = ['#78716C', '#A8A29E', '#D6D3D1'];
  const labels = ['Fine', 'Medium', 'Coarse'];

  return (
    <group position={[5.5, 0, 0]} onClick={onClick}>
      {binColors.map((color, i) => (
        <group key={i} position={[0, 0, (i - 1) * 1.8]}>
          {/* Bin */}
          <mesh position={[0, 0.9, 0]}>
            <boxGeometry args={[1.2, 1.8, 1.4]} />
            <meshStandardMaterial color="#374151" metalness={0.5} roughness={0.4} />
          </mesh>
          {/* Aggregate pile */}
          <mesh position={[0, 1.6, 0]}>
            <coneGeometry args={[0.4, 0.5, 6]} />
            <meshStandardMaterial color={color} metalness={0.2} roughness={0.8} />
          </mesh>
          <Html position={[0, 2.3, 0]} center>
            <div style={{ background: 'rgba(10,13,16,0.8)', padding: '2px 5px', borderRadius: 3, fontSize: 8, color: '#94A3B8', fontFamily: 'monospace', border: '1px solid #1E2736' }}>
              {labels[i]}
            </div>
          </Html>
        </group>
      ))}
      <Html position={[0, 3, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#94A3B8', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #1E2736' }}>
          Storage Bins
        </div>
      </Html>
    </group>
  );
}

function SteelFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]}>
      <planeGeometry args={[24, 16]} />
      <meshStandardMaterial color="#1C1917" metalness={0.1} roughness={0.9} />
    </mesh>
  );
}

export default function SteelScene() {
  const { selectEquipment } = useDigitalTwinStore();

  return (
    <Canvas
      camera={{ position: [6, 7, 10], fov: 50 }}
      shadows
      style={{ background: '#0A0D10' }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[10, 12, 5]} intensity={0.7} castShadow />
      <directionalLight position={[-5, 5, -3]} intensity={0.2} color="#F97316" />

      <OrbitControls enableDamping dampingFactor={0.05} minDistance={4} maxDistance={25} maxPolarAngle={Math.PI / 2.1} />

      <SteelFloor />

      <SlagCollectionArea onClick={() => selectEquipment('slag_pit')} />
      <CoolingArea onClick={() => selectEquipment('cooling_bed')} />
      <ConveyorBelt start={[-2.8, 0.8, 0]} end={[-1.8, 1.5, 0]} label="Primary Conveyor" />
      <CrusherUnit onClick={() => selectEquipment('crusher')} />
      <ConveyorBelt start={[-0.2, 0.5, 0]} end={[1.2, 0.8, 0]} label="Secondary Conveyor" />
      <ScreeningUnit onClick={() => selectEquipment('screen')} />
      <ConveyorBelt start={[3, 0.5, 0]} end={[4.5, 0.5, 0]} />
      <StorageBins onClick={() => selectEquipment('storage_bins')} />

      <Environment preset="warehouse" />
    </Canvas>
  );
}
