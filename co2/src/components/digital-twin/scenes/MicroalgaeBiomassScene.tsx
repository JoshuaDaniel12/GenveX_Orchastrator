'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useIoTStore } from '@/stores/iotStore';
import { useDigitalTwinStore } from '@/stores/digitalTwinStore';

/* ============================================================
   MICROALGAE BIOMASS — TUBULAR PHOTOBIOREACTOR (PBR)
   Process: CO₂ Biofixation + Photosynthesis → High-Value Bio-Lipids & Protein
   3D Scene: Borosilicate glass tube arrays, full-spectrum LED panels,
   CO₂ micro-sparger bubbling, nutrient dosing & disc-stack centrifuge.
   ============================================================ */

function TubularPhotobioreactorArray({ onClick }: { onClick: () => void }) {
  const { co2_ppm, pump, emergencyStop } = useIoTStore();
  const bubblesRef = useRef<THREE.InstancedMesh>(null!);
  const count = 36;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const tubePositions = [-1.5, -0.9, -0.3, 0.3, 0.9, 1.5];

  const bubbles = useRef(
    Array.from({ length: count }, () => ({
      tubeIdx: Math.floor(Math.random() * tubePositions.length),
      y: Math.random() * 3,
      speed: 0.5 + Math.random() * 0.6,
      scale: 0.02 + Math.random() * 0.03,
    }))
  );

  useFrame((_, delta) => {
    if (!bubblesRef.current) return;
    const active = pump && !emergencyStop;
    const intensity = co2_ppm ? Math.min(co2_ppm / 900, 1.5) : 0.8;

    bubbles.current.forEach((b, i) => {
      if (active) {
        b.y += delta * b.speed * intensity;
        if (b.y > 3.0) b.y = 0.2;
      }
      const x = tubePositions[b.tubeIdx];
      dummy.position.set(-1.8 + x, 0.4 + b.y, (Math.random() - 0.5) * 0.1);
      dummy.scale.setScalar(active ? b.scale : 0);
      dummy.updateMatrix();
      bubblesRef.current.setMatrixAt(i, dummy.matrix);
    });
    bubblesRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group position={[-1.8, 0, 0]} onClick={onClick}>
      {/* Borosilicate Glass Tubes Array */}
      {tubePositions.map((x, i) => (
        <group key={i} position={[x, 1.8, 0]}>
          {/* Glass Outer Shell */}
          <mesh>
            <cylinderGeometry args={[0.22, 0.22, 3.2, 20]} />
            <meshStandardMaterial
              color="#22C55E"
              roughness={0.1}
              metalness={0.1}
              transparent
              opacity={0.45}
            />
          </mesh>
          {/* Inner Dense Algal Broth Core */}
          <mesh>
            <cylinderGeometry args={[0.18, 0.18, 3.1, 16]} />
            <meshStandardMaterial
              color="#15803D"
              roughness={0.4}
              metalness={0.0}
              transparent
              opacity={0.8}
            />
          </mesh>
        </group>
      ))}

      {/* Top & Bottom U-Bend Manifolds */}
      <mesh position={[0, 3.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.1, 3.6, 12]} />
        <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.2, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.12, 0.12, 3.6, 12]} />
        <meshStandardMaterial color="#00FF50" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* CO2 Micro-Bubbles */}
      <instancedMesh ref={bubblesRef} args={[undefined, undefined, count]}>
        <sphereGeometry args={[1, 6, 6]} />
        <meshStandardMaterial color="#86EFAC" transparent opacity={0.8} />
      </instancedMesh>

      <Html position={[0, 4.2, 0]} center>
        <div style={{ background: 'rgba(15,23,42,0.95)', padding: '4px 10px', borderRadius: 4, fontSize: 10, color: '#22C55E', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #22C55E55', textAlign: 'center' }}>
          <div>Tubular Photobioreactor (PBR)</div>
          <div style={{ fontSize: 8, color: '#86EFAC' }}>CO₂ Biofixation &bull; Chlorella Vulgaris</div>
        </div>
      </Html>
    </group>
  );
}

function LEDSpectrumGrowPanels({ onClick }: { onClick: () => void }) {
  const { pump, emergencyStop } = useIoTStore();
  const ledGlowRef = useRef<THREE.PointLight>(null!);

  useFrame(({ clock }) => {
    if (ledGlowRef.current) {
      const active = pump && !emergencyStop;
      ledGlowRef.current.intensity = active ? 2.2 + Math.sin(clock.elapsedTime * 3) * 0.3 : 0.2;
    }
  });

  return (
    <group position={[-1.8, 1.8, -0.6]} onClick={onClick}>
      {/* Vertical LED Stanchions */}
      {[-1.2, 0, 1.2].map((x) => (
        <mesh key={x} position={[x, 0, 0]}>
          <boxGeometry args={[0.4, 3.0, 0.08]} />
          <meshStandardMaterial color="#EC4899" emissive="#DB2777" emissiveIntensity={pump && !emergencyStop ? 1.4 : 0.1} />
        </mesh>
      ))}

      <pointLight ref={ledGlowRef} position={[0, 0, 0.4]} color="#EC4899" distance={5} />
    </group>
  );
}

function CentrifugeSeparator({ onClick }: { onClick: () => void }) {
  const { pump, emergencyStop } = useIoTStore();
  const rotorRef = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (rotorRef.current && pump && !emergencyStop) {
      rotorRef.current.rotation.y += delta * 12;
    }
  });

  return (
    <group position={[2.2, 0, 0]} onClick={onClick}>
      {/* Disc-Stack Centrifuge Body */}
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.7, 0.5, 1.8, 24]} />
        <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Top Inlet Dome */}
      <mesh position={[0, 2.4, 0]}>
        <sphereGeometry args={[0.5, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.9} roughness={0.15} />
      </mesh>
      {/* Spinning Internal Rotor Spindle (Visible through glass window) */}
      <mesh ref={rotorRef} position={[0, 1.4, 0.45]}>
        <boxGeometry args={[0.3, 0.6, 0.1]} />
        <meshStandardMaterial color="#10B981" metalness={0.9} roughness={0.2} />
      </mesh>

      <Html position={[0, 3.1, 0]} center>
        <div style={{ background: 'rgba(15,23,42,0.92)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#34D399', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #05966955' }}>
          Disc-Stack Centrifuge
        </div>
      </Html>
    </group>
  );
}

function AlgaeBiomassSilo({ onClick }: { onClick: () => void }) {
  return (
    <group position={[5.2, 0, 0]} onClick={onClick}>
      {/* Stainless Biomass Storage Silo */}
      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[0.9, 0.9, 2.8, 24]} />
        <meshStandardMaterial color="#059669" metalness={0.8} roughness={0.25} />
      </mesh>
      {/* Top Cone */}
      <mesh position={[0, 3.9, 0]}>
        <coneGeometry args={[0.9, 0.6, 24]} />
        <meshStandardMaterial color="#047857" metalness={0.8} roughness={0.25} />
      </mesh>
      {/* Bottom Discharge Chute */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.9, 0.3, 0.6, 24]} />
        <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Support Legs */}
      {[-0.7, 0.7].map((x) =>
        [-0.7, 0.7].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.4, z]}>
            <cylinderGeometry args={[0.05, 0.05, 1.2, 8]} />
            <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
          </mesh>
        ))
      )}

      <Html position={[0, 4.6, 0]} center>
        <div style={{ background: 'rgba(15,23,42,0.95)', padding: '4px 10px', borderRadius: 4, fontSize: 10, color: '#34D399', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #05966977', textAlign: 'center' }}>
          <div>Algal Biomass & Bio-Lipids</div>
          <div style={{ fontSize: 8, color: '#A7F3D0' }}>Protein & SAF Biofuel Feedstock</div>
        </div>
      </Html>
    </group>
  );
}

function ConnectivePipelines() {
  const points = useMemo(
    () => [
      new THREE.Vector3(-5, 0.2, 0),
      new THREE.Vector3(-3.8, 0.2, 0),
      new THREE.Vector3(-1.8, 0.2, 0),
    ],
    []
  );
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);
  const tubeGeom = useMemo(() => new THREE.TubeGeometry(curve, 16, 0.08, 8, false), [curve]);

  const points2 = useMemo(
    () => [
      new THREE.Vector3(0, 3.5, 0),
      new THREE.Vector3(1.2, 3.5, 0),
      new THREE.Vector3(1.2, 2.4, 0),
      new THREE.Vector3(2.2, 2.4, 0),
    ],
    []
  );
  const curve2 = useMemo(() => new THREE.CatmullRomCurve3(points2), [points2]);
  const tubeGeom2 = useMemo(() => new THREE.TubeGeometry(curve2, 16, 0.08, 8, false), [curve2]);

  const points3 = useMemo(
    () => [
      new THREE.Vector3(2.8, 1.4, 0),
      new THREE.Vector3(4, 1.4, 0),
      new THREE.Vector3(4, 2.2, 0),
      new THREE.Vector3(5.2, 2.2, 0),
    ],
    []
  );
  const curve3 = useMemo(() => new THREE.CatmullRomCurve3(points3), [points3]);
  const tubeGeom3 = useMemo(() => new THREE.TubeGeometry(curve3, 16, 0.08, 8, false), [curve3]);

  return (
    <group>
      {/* CO2 Gas Inflow Line */}
      <mesh geometry={tubeGeom}>
        <meshStandardMaterial color="#00FF50" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Algae Culture Broth Line */}
      <mesh geometry={tubeGeom2}>
        <meshStandardMaterial color="#22C55E" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Concentrated Biomass Line */}
      <mesh geometry={tubeGeom3}>
        <meshStandardMaterial color="#059669" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]}>
      <planeGeometry args={[22, 16]} />
      <meshStandardMaterial color="#080D10" metalness={0.15} roughness={0.85} />
    </mesh>
  );
}

export default function MicroalgaeBiomassScene() {
  const { selectEquipment } = useDigitalTwinStore();
  const { emergencyStop } = useIoTStore();

  return (
    <Canvas
      camera={{ position: [5.5, 5.5, 8.5], fov: 48 }}
      shadows
      style={{ background: '#050A0E' }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[9, 12, 6]} intensity={0.85} castShadow />
      <directionalLight position={[-6, 6, -4]} intensity={0.4} color="#22C55E" />

      {emergencyStop && (
        <pointLight position={[0, 6, 0]} color="#EF4444" intensity={4} distance={20} />
      )}

      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={3}
        maxDistance={22}
        maxPolarAngle={Math.PI / 2.1}
      />

      <Floor />
      <ConnectivePipelines />
      <LEDSpectrumGrowPanels onClick={() => selectEquipment('valve_1')} />
      <TubularPhotobioreactorArray onClick={() => selectEquipment('reactor')} />
      <CentrifugeSeparator onClick={() => selectEquipment('pump')} />
      <AlgaeBiomassSilo onClick={() => selectEquipment('collector')} />

      <Environment preset="forest" />
    </Canvas>
  );
}
