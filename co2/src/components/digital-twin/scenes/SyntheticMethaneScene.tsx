'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useIoTStore } from '@/stores/iotStore';
import { useDigitalTwinStore } from '@/stores/digitalTwinStore';

/* ============================================================
   SYNTHETIC METHANE — SABATIER CATALYTIC METHANATION REACTOR
   Reaction: CO₂ + 4H₂ → CH₄ + 2H₂O + 165 kJ/mol (at 350-450°C)
   Unique 3D scene: Dual gas mixer, multi-tubular fixed catalyst
   bed, exothermic cooling jacket, steam condenser & twin Horton spheres.
   ============================================================ */

function GasInflowMixer({ onClick }: { onClick: () => void }) {
  const { co2_ppm, pump, emergencyStop } = useIoTStore();
  const particleCount = 20;
  const particlesRef = useRef<THREE.InstancedMesh>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useRef(
    Array.from({ length: particleCount }, () => ({
      t: Math.random(),
      speed: 0.4 + Math.random() * 0.4,
      isH2: Math.random() > 0.5,
    }))
  );

  useFrame((_, delta) => {
    if (!particlesRef.current) return;
    const active = pump && !emergencyStop;

    particles.current.forEach((p, i) => {
      if (active) {
        p.t = (p.t + delta * p.speed) % 1;
      }
      // Path from dual inlets to mixer
      const x = p.isH2 ? -6 + p.t * 2 : -6 + p.t * 2;
      const y = p.isH2 ? 2.2 - p.t * 0.7 : 0.8 + p.t * 0.7;
      const z = p.isH2 ? 0.6 - p.t * 0.6 : -0.6 + p.t * 0.6;

      dummy.position.set(x, y, z);
      dummy.scale.setScalar(active ? 0.04 : 0);
      dummy.updateMatrix();
      particlesRef.current.setMatrixAt(i, dummy.matrix);
    });
    particlesRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group position={[-5, 0, 0]} onClick={onClick}>
      {/* CO2 Inflow Pipe */}
      <mesh position={[-1, 0.8, -0.6]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 2, 12]} />
        <meshStandardMaterial color="#00FF50" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* H2 Inflow Pipe */}
      <mesh position={[-1, 2.2, 0.6]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 2, 12]} />
        <meshStandardMaterial color="#00E5FF" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* High-Pressure Gas Mixer Chamber */}
      <mesh position={[1, 1.5, 0]}>
        <sphereGeometry args={[0.45, 24, 24]} />
        <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Gas flow particles */}
      <instancedMesh ref={particlesRef} args={[undefined, undefined, particleCount]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.8} />
      </instancedMesh>

      <Html position={[1, 2.3, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.92)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#00F0FF', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #00F0FF44' }}>
          Stoichiometric Mixer (CO₂:4H₂)
        </div>
      </Html>
    </group>
  );
}

function CatalyticMethanationReactor({ onClick }: { onClick: () => void }) {
  const { co2_ppm, pump, emergencyStop } = useIoTStore();
  const heatGlowRef = useRef<THREE.PointLight>(null!);
  const intensity = co2_ppm ? Math.min(co2_ppm / 1000, 1.5) : 0.6;

  useFrame(({ clock }) => {
    if (heatGlowRef.current) {
      const active = pump && !emergencyStop;
      heatGlowRef.current.intensity = active ? (1.5 + Math.sin(clock.elapsedTime * 4) * 0.4) * intensity : 0.1;
    }
  });

  return (
    <group position={[-1.8, 0, 0]} onClick={onClick}>
      {/* Heavy Insulated Reactor Shell */}
      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[0.85, 0.85, 3.2, 24]} />
        <meshStandardMaterial color="#1E293B" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Top Cap */}
      <mesh position={[0, 3.8, 0]}>
        <sphereGeometry args={[0.85, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Bottom Funnel */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.85, 0.3, 0.8, 24]} />
        <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Internal Catalyst Window */}
      <mesh position={[0, 2.2, 0.75]}>
        <boxGeometry args={[0.4, 1.6, 0.2]} />
        <meshStandardMaterial color="#FF6B00" emissive="#FF4500" emissiveIntensity={pump && !emergencyStop ? 1.2 : 0.1} transparent opacity={0.85} />
      </mesh>

      {/* Catalyst Heat Glow */}
      <pointLight ref={heatGlowRef} position={[0, 2.2, 0]} color="#FF5500" distance={6} />

      {/* External Cooling Spiral Coil (Exothermic Heat Recovery) */}
      <mesh position={[0, 2.2, 0]}>
        <torusGeometry args={[0.95, 0.04, 12, 48]} />
        <meshStandardMaterial color="#F59E0B" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 2.6, 0]}>
        <torusGeometry args={[0.95, 0.04, 12, 48]} />
        <meshStandardMaterial color="#F59E0B" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.8, 0]}>
        <torusGeometry args={[0.95, 0.04, 12, 48]} />
        <meshStandardMaterial color="#F59E0B" metalness={0.7} roughness={0.3} />
      </mesh>

      <Html position={[0, 4.4, 0]} center>
        <div style={{ background: 'rgba(15,23,42,0.92)', padding: '4px 10px', borderRadius: 4, fontSize: 10, color: '#FF7700', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #FF550055', textAlign: 'center' }}>
          <div>Sabatier Reactor (400°C)</div>
          <div style={{ fontSize: 8, color: '#94A3B8' }}>CO₂ + 4H₂ → CH₄ + 2H₂O</div>
        </div>
      </Html>
    </group>
  );
}

function CondenserSeparator({ onClick }: { onClick: () => void }) {
  const { pump, emergencyStop } = useIoTStore();
  const dropletsRef = useRef<THREE.InstancedMesh>(null!);
  const count = 15;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const droplets = useRef(
    Array.from({ length: count }, () => ({
      y: Math.random() * 2,
      speed: 0.8 + Math.random() * 0.8,
    }))
  );

  useFrame((_, delta) => {
    if (!dropletsRef.current) return;
    const active = pump && !emergencyStop;

    droplets.current.forEach((d, i) => {
      if (active) {
        d.y -= delta * d.speed;
        if (d.y < 0) d.y = 2;
      }
      dummy.position.set(1.2, 0.4 + d.y * 0.8, 0);
      dummy.scale.setScalar(active ? 0.035 : 0);
      dummy.updateMatrix();
      dropletsRef.current.setMatrixAt(i, dummy.matrix);
    });
    dropletsRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group position={[1.2, 0, 0]} onClick={onClick}>
      {/* Condenser Column */}
      <mesh position={[0, 1.8, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 2.6, 20]} />
        <meshStandardMaterial color="#0EA5E9" metalness={0.4} roughness={0.2} transparent opacity={0.5} />
      </mesh>
      {/* Water Discharge Sump */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.55, 0.4, 0.6, 20]} />
        <meshStandardMaterial color="#1E293B" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Condensing water droplets */}
      <instancedMesh ref={dropletsRef} args={[undefined, undefined, count]}>
        <sphereGeometry args={[1, 6, 6]} />
        <meshStandardMaterial color="#60A5FA" transparent opacity={0.7} />
      </instancedMesh>

      <Html position={[0, 3.4, 0]} center>
        <div style={{ background: 'rgba(10,13,16,0.92)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#38BDF8', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #0284C755' }}>
          Steam Condenser & Water Trap
        </div>
      </Html>
    </group>
  );
}

function SyntheticMethaneSpheres({ onClick }: { onClick: () => void }) {
  const { pump, emergencyStop } = useIoTStore();
  const gasGlowRef = useRef<THREE.PointLight>(null!);

  useFrame(({ clock }) => {
    if (gasGlowRef.current) {
      gasGlowRef.current.intensity = (pump && !emergencyStop ? 1.8 : 0.4) + Math.sin(clock.elapsedTime * 3) * 0.2;
    }
  });

  return (
    <group position={[4.5, 0, 0]} onClick={onClick}>
      {/* Horton Sphere 1 */}
      <group position={[0, 2, -1]}>
        <mesh>
          <sphereGeometry args={[1.3, 32, 32]} />
          <meshStandardMaterial color="#0284C7" metalness={0.7} roughness={0.25} />
        </mesh>
        {/* Support Legs */}
        {[-0.9, 0.9].map((x) =>
          [-0.9, 0.9].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, -1, z]}>
              <cylinderGeometry args={[0.06, 0.06, 2, 8]} />
              <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
            </mesh>
          ))
        )}
      </group>

      {/* Horton Sphere 2 */}
      <group position={[0.8, 1.8, 1.4]}>
        <mesh>
          <sphereGeometry args={[1.1, 32, 32]} />
          <meshStandardMaterial color="#0284C7" metalness={0.7} roughness={0.25} />
        </mesh>
        {/* Support Legs */}
        {[-0.7, 0.7].map((x) =>
          [-0.7, 0.7].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, -0.9, z]}>
              <cylinderGeometry args={[0.05, 0.05, 1.8, 8]} />
              <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
            </mesh>
          ))
        )}
      </group>

      <pointLight ref={gasGlowRef} position={[0, 2, 0]} color="#38BDF8" distance={7} />

      <Html position={[0.4, 3.7, 0]} center>
        <div style={{ background: 'rgba(15,23,42,0.95)', padding: '4px 10px', borderRadius: 4, fontSize: 10, color: '#38BDF8', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #0284C777', textAlign: 'center' }}>
          <div>Synthetic Methane (CH₄)</div>
          <div style={{ fontSize: 8, color: '#4ADE80' }}>Purity: &gt;98.5% | Pressurized</div>
        </div>
      </Html>
    </group>
  );
}

function ConnectivePipelines() {
  const points = useMemo(
    () => [
      new THREE.Vector3(-4, 1.5, 0),
      new THREE.Vector3(-2.8, 1.5, 0),
      new THREE.Vector3(-2.8, 2.2, 0),
      new THREE.Vector3(-1.8, 2.2, 0),
    ],
    []
  );
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);
  const tubeGeom = useMemo(() => new THREE.TubeGeometry(curve, 16, 0.08, 8, false), [curve]);

  const points2 = useMemo(
    () => [
      new THREE.Vector3(-1, 2.2, 0),
      new THREE.Vector3(0, 2.2, 0),
      new THREE.Vector3(0, 1.8, 0),
      new THREE.Vector3(1.2, 1.8, 0),
    ],
    []
  );
  const curve2 = useMemo(() => new THREE.CatmullRomCurve3(points2), [points2]);
  const tubeGeom2 = useMemo(() => new THREE.TubeGeometry(curve2, 16, 0.08, 8, false), [curve2]);

  const points3 = useMemo(
    () => [
      new THREE.Vector3(1.7, 2.4, 0),
      new THREE.Vector3(3, 2.4, 0),
      new THREE.Vector3(3.5, 2, -0.5),
      new THREE.Vector3(4.5, 2, -1),
    ],
    []
  );
  const curve3 = useMemo(() => new THREE.CatmullRomCurve3(points3), [points3]);
  const tubeGeom3 = useMemo(() => new THREE.TubeGeometry(curve3, 16, 0.08, 8, false), [curve3]);

  return (
    <group>
      <mesh geometry={tubeGeom}>
        <meshStandardMaterial color="#64748B" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh geometry={tubeGeom2}>
        <meshStandardMaterial color="#64748B" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh geometry={tubeGeom3}>
        <meshStandardMaterial color="#0284C7" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]}>
      <planeGeometry args={[22, 16]} />
      <meshStandardMaterial color="#0B0F17" metalness={0.15} roughness={0.85} />
    </mesh>
  );
}

export default function SyntheticMethaneScene() {
  const { selectEquipment } = useDigitalTwinStore();
  const { emergencyStop } = useIoTStore();

  return (
    <Canvas
      camera={{ position: [6, 6, 9], fov: 48 }}
      shadows
      style={{ background: '#070A0E' }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[10, 12, 6]} intensity={0.9} castShadow />
      <directionalLight position={[-6, 6, -4]} intensity={0.4} color="#0284C7" />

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
      <GasInflowMixer onClick={() => selectEquipment('co2_source')} />
      <ConnectivePipelines />
      <CatalyticMethanationReactor onClick={() => selectEquipment('reactor')} />
      <CondenserSeparator onClick={() => selectEquipment('valve_1')} />
      <SyntheticMethaneSpheres onClick={() => selectEquipment('collector')} />

      <Environment preset="city" />
    </Canvas>
  );
}
