'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useIoTStore } from '@/stores/iotStore';
import { useDigitalTwinStore } from '@/stores/digitalTwinStore';

/* ============================================================
   CARBON-CURED CONCRETE — CO₂ MINERALIZATION CURING AUTOCLAVE
   Process: CO₂ + Ca₂SiO₄ + H₂O → C-S-H + CaCO₃ (Permanent Mineralization)
   3D Scene: Heavy autoclave chamber, rail cart with precast blocks,
   overhead CO₂ injection fog, laser mineralization scanner & cured pallets.
   ============================================================ */

function AutoclaveChamber({ onClick }: { onClick: () => void }) {
  const { co2_ppm, pump, emergencyStop } = useIoTStore();
  const fogRef = useRef<THREE.InstancedMesh>(null!);
  const laserRef = useRef<THREE.Mesh>(null!);
  const count = 30;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useRef(
    Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 2.2,
      y: 0.4 + Math.random() * 1.6,
      z: (Math.random() - 0.5) * 1.4,
      speed: 0.2 + Math.random() * 0.3,
      scale: 0.05 + Math.random() * 0.08,
    }))
  );

  useFrame(({ clock }, delta) => {
    const active = pump && !emergencyStop;
    const intensity = co2_ppm ? Math.min(co2_ppm / 900, 1.5) : 0.6;

    // Laser scan animation
    if (laserRef.current) {
      if (active) {
        laserRef.current.position.x = -1.2 + Math.sin(clock.elapsedTime * 2) * 1.2;
      }
    }

    // CO2 curing mist animation
    if (fogRef.current) {
      particles.current.forEach((p, i) => {
        if (active) {
          p.y -= delta * p.speed * intensity;
          if (p.y < 0.3) p.y = 2.0;
        }
        dummy.position.set(-1.2 + p.x, p.y, p.z);
        dummy.scale.setScalar(active ? p.scale : 0);
        dummy.updateMatrix();
        fogRef.current.setMatrixAt(i, dummy.matrix);
      });
      fogRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group position={[-1.2, 0, 0]} onClick={onClick}>
      {/* Heavy Cylindrical Autoclave Shell */}
      <mesh position={[0, 1.4, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.5, 1.5, 3.8, 32]} />
        <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.3} side={THREE.DoubleSide} />
      </mesh>

      {/* Structural Reinforcing Girth Rings */}
      {[-1.2, 0, 1.2].map((x) => (
        <mesh key={x} position={[x, 1.4, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[1.55, 0.08, 12, 36]} />
          <meshStandardMaterial color="#F59E0B" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}

      {/* Overhead High-Pressure CO2 Manifold */}
      <mesh position={[0, 2.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, 3.4, 12]} />
        <meshStandardMaterial color="#00FF50" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Internal Motorized Rail Tracks */}
      <mesh position={[0, 0.25, -0.4]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 4.4, 8]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.25, 0.4]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 4.4, 8]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Curing CO2 Mist Particles */}
      <instancedMesh ref={fogRef} args={[undefined, undefined, count]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial color="#E2E8F0" transparent opacity={0.35} />
      </instancedMesh>

      {/* Mineralization Scanning Laser Plane */}
      <mesh ref={laserRef} position={[0, 1.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <planeGeometry args={[2.2, 1.4]} />
        <meshBasicMaterial color="#00FF50" transparent opacity={pump && !emergencyStop ? 0.3 : 0} side={THREE.DoubleSide} />
      </mesh>

      <Html position={[0, 3.3, 0]} center>
        <div style={{ background: 'rgba(15,23,42,0.95)', padding: '4px 10px', borderRadius: 4, fontSize: 10, color: '#00FF50', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #00FF5055', textAlign: 'center' }}>
          <div>CO₂ Curing Autoclave (1.5 Bar)</div>
          <div style={{ fontSize: 8, color: '#94A3B8' }}>Permanent Carbon Mineralization</div>
        </div>
      </Html>
    </group>
  );
}

function PrecastConcreteCart({ onClick }: { onClick: () => void }) {
  const { pump, emergencyStop } = useIoTStore();

  return (
    <group position={[-1.2, 0.35, 0]} onClick={onClick}>
      {/* Heavy Steel Rail Cart Bed */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[2.4, 0.12, 1.1]} />
        <meshStandardMaterial color="#1E293B" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Stacked Concrete Masonry Units (CMUs / Blocks) */}
      {[-0.8, -0.27, 0.27, 0.8].map((x, xi) =>
        [-0.3, 0.3].map((z, zi) =>
          [0.26, 0.58, 0.9].map((y, yi) => (
            <mesh key={`${xi}-${zi}-${yi}`} position={[x, y, z]}>
              <boxGeometry args={[0.48, 0.28, 0.48]} />
              <meshStandardMaterial
                color={pump && !emergencyStop ? '#78716C' : '#A8A29E'}
                roughness={0.95}
                metalness={0.05}
              />
            </mesh>
          ))
        )
      )}

      {/* Mineralization Percentage Tag */}
      <Html position={[0, 1.4, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.9)', padding: '2px 6px', borderRadius: 3, fontSize: 9, color: '#4ADE80', fontFamily: 'monospace', border: '1px solid #22C55E44' }}>
          {pump && !emergencyStop ? 'Curing: 89% Mineralized' : 'Precast Batch Loaded'}
        </div>
      </Html>
    </group>
  );
}

function CuredProductPalletizer({ onClick }: { onClick: () => void }) {
  return (
    <group position={[4.2, 0, 0]} onClick={onClick}>
      {/* Wooden / Composite Loading Pallet */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[1.8, 0.16, 1.4]} />
        <meshStandardMaterial color="#B45309" roughness={0.9} />
      </mesh>

      {/* Stack of Finished Green Concrete Blocks */}
      {[-0.5, 0.5].map((x) =>
        [-0.35, 0.35].map((z) =>
          [0.32, 0.68, 1.04, 1.4].map((y, yi) => (
            <mesh key={`${x}-${z}-${yi}`} position={[x, y, z]}>
              <boxGeometry args={[0.7, 0.32, 0.55]} />
              <meshStandardMaterial color="#44403C" roughness={0.85} metalness={0.1} />
            </mesh>
          ))
        )
      )}

      <Html position={[0, 2.0, 0]} center>
        <div style={{ background: 'rgba(15,23,42,0.95)', padding: '4px 10px', borderRadius: 4, fontSize: 10, color: '#E2E8F0', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #78716C77', textAlign: 'center' }}>
          <div>Carbon-Sequestered Concrete</div>
          <div style={{ fontSize: 8, color: '#22C55E' }}>Strength: 52 MPa | Net Negative</div>
        </div>
      </Html>
    </group>
  );
}

function ConnectivePipelines() {
  const points = useMemo(
    () => [
      new THREE.Vector3(-5.5, 2.2, 0),
      new THREE.Vector3(-3.5, 2.2, 0),
      new THREE.Vector3(-3.5, 2.5, 0),
      new THREE.Vector3(-1.2, 2.5, 0),
    ],
    []
  );
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);
  const tubeGeom = useMemo(() => new THREE.TubeGeometry(curve, 16, 0.08, 8, false), [curve]);

  return (
    <group>
      {/* CO2 Gas Feed Line */}
      <mesh geometry={tubeGeom}>
        <meshStandardMaterial color="#00FF50" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Supply Tank Valve */}
      <mesh position={[-5.5, 1.6, 0]}>
        <cylinderGeometry args={[0.7, 0.7, 3, 20]} />
        <meshStandardMaterial color="#1E293B" metalness={0.85} roughness={0.2} />
      </mesh>
    </group>
  );
}

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]}>
      <planeGeometry args={[22, 16]} />
      <meshStandardMaterial color="#0C0E12" metalness={0.1} roughness={0.9} />
    </mesh>
  );
}

export default function CarbonCuredConcreteScene() {
  const { selectEquipment } = useDigitalTwinStore();
  const { emergencyStop } = useIoTStore();

  return (
    <Canvas
      camera={{ position: [5.5, 6, 8.5], fov: 48 }}
      shadows
      style={{ background: '#080A0E' }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[9, 12, 6]} intensity={0.9} castShadow />
      <directionalLight position={[-6, 6, -4]} intensity={0.4} color="#00FF50" />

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
      <AutoclaveChamber onClick={() => selectEquipment('reactor')} />
      <PrecastConcreteCart onClick={() => selectEquipment('valve_1')} />
      <CuredProductPalletizer onClick={() => selectEquipment('collector')} />

      <Environment preset="city" />
    </Canvas>
  );
}
