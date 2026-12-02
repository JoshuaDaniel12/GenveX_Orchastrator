'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useIoTStore } from '@/stores/iotStore';
import { useDigitalTwinStore } from '@/stores/digitalTwinStore';

/* ============================================================
   E-METHANE — ELECTROCHEMICAL POWER-TO-GAS / E-LNG
   Process: Renewable Power + PEM Electrolysis (Green H₂) +
   Direct CO₂ Electro-Methanation + Cryogenic Liquefaction (-162°C)
   ============================================================ */

function PEMElectrolyzerStack({ onClick }: { onClick: () => void }) {
  const { pump, emergencyStop } = useIoTStore();
  const sparkRef = useRef<THREE.PointLight>(null!);

  useFrame(({ clock }) => {
    if (sparkRef.current) {
      const active = pump && !emergencyStop;
      sparkRef.current.intensity = active ? 1.5 + Math.sin(clock.elapsedTime * 8) * 0.6 : 0.1;
    }
  });

  return (
    <group position={[-5.2, 0, 0]} onClick={onClick}>
      {/* Power Inverter Cabinet */}
      <mesh position={[-1, 1.4, -0.8]}>
        <boxGeometry args={[0.8, 2.6, 0.9]} />
        <meshStandardMaterial color="#0F172A" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Renewable Power Status Light */}
      <mesh position={[-0.58, 2.3, -0.8]}>
        <boxGeometry args={[0.04, 0.3, 0.5]} />
        <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={pump && !emergencyStop ? 1.5 : 0.1} />
      </mesh>

      {/* PEM Electrolyzer Cell Stack (Stacked Bipolar Plates) */}
      <group position={[0.4, 1.2, 0]}>
        {Array.from({ length: 9 }).map((_, i) => (
          <mesh key={i} position={[(i - 4) * 0.14, 0, 0]}>
            <boxGeometry args={[0.08, 1.8, 1.2]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#38BDF8' : '#1E293B'} metalness={0.95} roughness={0.15} />
          </mesh>
        ))}
      </group>

      {/* Green Hydrogen Glow */}
      <pointLight ref={sparkRef} position={[0.4, 1.2, 0]} color="#00F0FF" distance={5} />

      <Html position={[0, 2.8, 0]} center>
        <div style={{ background: 'rgba(15,23,42,0.92)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#00F0FF', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #00F0FF55' }}>
          PEM Electrolyzer (Green H₂)
        </div>
      </Html>
    </group>
  );
}

function DirectElectroMethanationColumn({ onClick }: { onClick: () => void }) {
  const { co2_ppm, pump, emergencyStop } = useIoTStore();
  const plasmaRef = useRef<THREE.PointLight>(null!);
  const intensity = co2_ppm ? Math.min(co2_ppm / 900, 1.6) : 0.8;

  useFrame(({ clock }) => {
    if (plasmaRef.current) {
      const active = pump && !emergencyStop;
      plasmaRef.current.intensity = active ? (2 + Math.sin(clock.elapsedTime * 5) * 0.5) * intensity : 0.2;
    }
  });

  return (
    <group position={[-1.2, 0, 0]} onClick={onClick}>
      {/* High-Pressure Catalytic Column Shell */}
      <mesh position={[0, 2.4, 0]}>
        <cylinderGeometry args={[0.75, 0.75, 3.6, 24]} />
        <meshStandardMaterial color="#047857" metalness={0.7} roughness={0.25} transparent opacity={0.4} />
      </mesh>
      {/* Core Plasma / Reaction Rod */}
      <mesh position={[0, 2.4, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 3.2, 16]} />
        <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={pump && !emergencyStop ? 1.4 : 0.1} />
      </mesh>
      {/* Top & Bottom Flanges */}
      <mesh position={[0, 4.25, 0]}>
        <cylinderGeometry args={[0.85, 0.85, 0.2, 24]} />
        <meshStandardMaterial color="#1E293B" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.85, 0.85, 0.2, 24]} />
        <meshStandardMaterial color="#1E293B" metalness={0.9} roughness={0.2} />
      </mesh>

      <pointLight ref={plasmaRef} position={[0, 2.4, 0]} color="#10B981" distance={6} />

      <Html position={[0, 4.8, 0]} center>
        <div style={{ background: 'rgba(15,23,42,0.95)', padding: '4px 10px', borderRadius: 4, fontSize: 10, color: '#10B981', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #10B98155', textAlign: 'center' }}>
          <div>Electro-Methanation Reactor</div>
          <div style={{ fontSize: 8, color: '#6EE7B7' }}>Power-to-Gas Synthetic Core</div>
        </div>
      </Html>
    </group>
  );
}

function CryogenicLiquefier({ onClick }: { onClick: () => void }) {
  const { pump, emergencyStop } = useIoTStore();
  const frostParticlesRef = useRef<THREE.InstancedMesh>(null!);
  const count = 18;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useRef(
    Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 0.8,
      y: Math.random() * 2,
      z: (Math.random() - 0.5) * 0.8,
      speed: 0.3 + Math.random() * 0.4,
    }))
  );

  useFrame((_, delta) => {
    if (!frostParticlesRef.current) return;
    const active = pump && !emergencyStop;

    particles.current.forEach((p, i) => {
      if (active) {
        p.y -= delta * p.speed;
        if (p.y < 0) p.y = 2;
      }
      dummy.position.set(1.8 + p.x, 0.5 + p.y, p.z);
      dummy.scale.setScalar(active ? 0.03 : 0);
      dummy.updateMatrix();
      frostParticlesRef.current.setMatrixAt(i, dummy.matrix);
    });
    frostParticlesRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group position={[1.8, 0, 0]} onClick={onClick}>
      {/* Cryogenic Cold Box Structure */}
      <mesh position={[0, 1.6, 0]}>
        <boxGeometry args={[1.2, 2.8, 1.2]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.95} roughness={0.1} />
      </mesh>
      {/* Cryogenic piping & chiller expansion valve */}
      <mesh position={[0, 3.1, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.4, 12]} />
        <meshStandardMaterial color="#0284C7" metalness={0.8} roughness={0.2} />
      </mesh>

      <instancedMesh ref={frostParticlesRef} args={[undefined, undefined, count]}>
        <sphereGeometry args={[1, 6, 6]} />
        <meshStandardMaterial color="#E0F2FE" transparent opacity={0.6} />
      </instancedMesh>

      <Html position={[0, 3.6, 0]} center>
        <div style={{ background: 'rgba(15,23,42,0.92)', padding: '3px 8px', borderRadius: 4, fontSize: 10, color: '#38BDF8', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #38BDF855' }}>
          Cryo-Liquefaction Unit (-162°C)
        </div>
      </Html>
    </group>
  );
}

function ELNGBulletTank({ onClick }: { onClick: () => void }) {
  const { pump, emergencyStop } = useIoTStore();
  const tankGlowRef = useRef<THREE.PointLight>(null!);

  useFrame(({ clock }) => {
    if (tankGlowRef.current) {
      tankGlowRef.current.intensity = pump && !emergencyStop ? 1.6 + Math.sin(clock.elapsedTime * 2) * 0.3 : 0.3;
    }
  });

  return (
    <group position={[5, 0, 0]} onClick={onClick}>
      {/* Horizontal Cryogenic Bullet Tank */}
      <group position={[0, 1.6, 0]} rotation={[0, 0, Math.PI / 2]}>
        <mesh>
          <cylinderGeometry args={[0.9, 0.9, 3.4, 32]} />
          <meshStandardMaterial color="#0284C7" metalness={0.85} roughness={0.15} />
        </mesh>
        {/* Rounded Dished Heads */}
        <mesh position={[0, 1.7, 0]}>
          <sphereGeometry args={[0.9, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#0284C7" metalness={0.85} roughness={0.15} />
        </mesh>
        <mesh position={[0, -1.7, 0]} rotation={[Math.PI, 0, 0]}>
          <sphereGeometry args={[0.9, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#0284C7" metalness={0.85} roughness={0.15} />
        </mesh>
      </group>

      {/* Concrete Saddle Foundations */}
      {[-1.1, 1.1].map((x) => (
        <mesh key={x} position={[x, 0.4, 0]}>
          <boxGeometry args={[0.4, 0.8, 2]} />
          <meshStandardMaterial color="#475569" metalness={0.3} roughness={0.8} />
        </mesh>
      ))}

      <pointLight ref={tankGlowRef} position={[0, 1.6, 0]} color="#38BDF8" distance={6} />

      <Html position={[0, 3.2, 0]} center>
        <div style={{ background: 'rgba(15,23,42,0.95)', padding: '4px 10px', borderRadius: 4, fontSize: 10, color: '#38BDF8', fontFamily: 'monospace', whiteSpace: 'nowrap', border: '1px solid #0284C777', textAlign: 'center' }}>
          <div>Electro-Methane (E-LNG) Bullet</div>
          <div style={{ fontSize: 8, color: '#22C55E' }}>Drop-in Synthetic Fuel | Net Zero</div>
        </div>
      </Html>
    </group>
  );
}

function ConnectivePipelines() {
  const points = useMemo(
    () => [
      new THREE.Vector3(-4.4, 1.2, 0),
      new THREE.Vector3(-2.8, 1.2, 0),
      new THREE.Vector3(-2.8, 2.4, 0),
      new THREE.Vector3(-1.2, 2.4, 0),
    ],
    []
  );
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);
  const tubeGeom = useMemo(() => new THREE.TubeGeometry(curve, 16, 0.08, 8, false), [curve]);

  const points2 = useMemo(
    () => [
      new THREE.Vector3(-0.4, 2.4, 0),
      new THREE.Vector3(0.8, 2.4, 0),
      new THREE.Vector3(0.8, 1.6, 0),
      new THREE.Vector3(1.8, 1.6, 0),
    ],
    []
  );
  const curve2 = useMemo(() => new THREE.CatmullRomCurve3(points2), [points2]);
  const tubeGeom2 = useMemo(() => new THREE.TubeGeometry(curve2, 16, 0.08, 8, false), [curve2]);

  const points3 = useMemo(
    () => [
      new THREE.Vector3(2.5, 1.6, 0),
      new THREE.Vector3(3.8, 1.6, 0),
      new THREE.Vector3(4.2, 1.6, 0),
      new THREE.Vector3(5, 1.6, 0),
    ],
    []
  );
  const curve3 = useMemo(() => new THREE.CatmullRomCurve3(points3), [points3]);
  const tubeGeom3 = useMemo(() => new THREE.TubeGeometry(curve3, 16, 0.09, 8, false), [curve3]);

  return (
    <group>
      <mesh geometry={tubeGeom}>
        <meshStandardMaterial color="#00F0FF" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh geometry={tubeGeom2}>
        <meshStandardMaterial color="#10B981" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh geometry={tubeGeom3}>
        <meshStandardMaterial color="#38BDF8" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]}>
      <planeGeometry args={[22, 16]} />
      <meshStandardMaterial color="#090D14" metalness={0.2} roughness={0.8} />
    </mesh>
  );
}

export default function EMethaneScene() {
  const { selectEquipment } = useDigitalTwinStore();
  const { emergencyStop } = useIoTStore();

  return (
    <Canvas
      camera={{ position: [5.5, 5.5, 8.5], fov: 48 }}
      shadows
      style={{ background: '#05080D' }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[9, 12, 6]} intensity={0.85} castShadow />
      <directionalLight position={[-6, 6, -4]} intensity={0.4} color="#10B981" />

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
      <PEMElectrolyzerStack onClick={() => selectEquipment('co2_source')} />
      <ConnectivePipelines />
      <DirectElectroMethanationColumn onClick={() => selectEquipment('reactor')} />
      <CryogenicLiquefier onClick={() => selectEquipment('pump')} />
      <ELNGBulletTank onClick={() => selectEquipment('collector')} />

      <Environment preset="night" />
    </Canvas>
  );
}
