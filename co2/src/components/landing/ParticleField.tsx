'use client';

import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 140;

function WasteToResourceField() {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors, speeds } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);
    const spd = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const x = (Math.random() - 0.5) * 6.5;
      const y = (Math.random() - 0.5) * 3.4;
      const z = (Math.random() - 0.5) * 3.2;
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      spd[i] = 0.35 + Math.random() * 0.7;

      const t = THREE.MathUtils.clamp((x + 3.25) / 6.5, 0, 1);
      const wasteColor = new THREE.Color('#64717C');
      const resourceColor = new THREE.Color('#3B9E78');
      const mixed = wasteColor.lerp(resourceColor, t);
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }

    return { positions: pos, colors: col, speeds: spd };
  }, []);

  const lineGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const lineVerts: number[] = [];
    for (let i = 0; i < 38; i++) {
      const a = (i * 3) % PARTICLE_COUNT;
      const b = (i * 7 + 5) % PARTICLE_COUNT;
      lineVerts.push(
        positions[a * 3],
        positions[a * 3 + 1],
        positions[a * 3 + 2],
        positions[b * 3],
        positions[b * 3 + 1],
        positions[b * 3 + 2]
      );
    }
    geo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));
    return geo;
  }, [positions]);

  useFrame(({ pointer }, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.25,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.15,
        0.05
      );
    }

    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.getAttribute('position') as THREE.BufferAttribute;
    const colAttr = pointsRef.current.geometry.getAttribute('color') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const cArr = colAttr.array as Float32Array;

    const wasteColor = new THREE.Color('#64717C');
    const resourceColor = new THREE.Color('#5CB896');

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      arr[i * 3] += delta * speeds[i] * 0.6;
      if (arr[i * 3] > 3.25) {
        arr[i * 3] = -3.25;
      }
      arr[i * 3 + 1] += Math.sin(arr[i * 3] * 1.5 + i) * 0.0018;

      const t = THREE.MathUtils.clamp((arr[i * 3] + 3.25) / 6.5, 0, 1);
      const mixed = wasteColor.clone().lerp(resourceColor, t);
      cArr[i * 3] = mixed.r;
      cArr[i * 3 + 1] = mixed.g;
      cArr[i * 3 + 2] = mixed.b;
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.08} vertexColors transparent opacity={0.9} sizeAttenuation />
      </points>

      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#5B8FB9" transparent opacity={0.22} />
      </lineSegments>

      <mesh>
        <icosahedronGeometry args={[0.72, 1]} />
        <meshStandardMaterial
          color="#222930"
          emissive="#3B9E78"
          emissiveIntensity={0.28}
          wireframe
        />
      </mesh>
    </group>
  );
}

export default function ParticleField() {
  return (
    <div className="relative h-[360px] w-full overflow-hidden rounded-xl border border-[#2E3740] bg-[#191F24] sm:h-[430px]">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-[#2E3740] bg-[#222930]/90 px-4 py-2.5 font-mono text-[10px] tracking-widest text-[#8E9BA6]">
        <span>3D WASTE-TO-VALUE STREAM</span>
        <span className="text-[#5CB896]">LIVE TOPOLOGY</span>
      </div>
      <Canvas camera={{ position: [0, 0, 5.2], fov: 48 }} dpr={[1, 1.5]}>
        <color attach="background" args={['#151A1E']} />
        <ambientLight intensity={0.6} />
        <pointLight position={[3, 3, 4]} intensity={1.2} color="#5CB896" />
        <pointLight position={[-3, -2, -2]} intensity={0.7} color="#5B8FB9" />
        <WasteToResourceField />
      </Canvas>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between border-t border-[#2E3740] bg-[#222930]/90 px-4 py-2.5 font-mono text-[10px] text-[#8E9BA6]">
        <span>INPUT: INDUSTRIAL STREAM</span>
        <span className="text-[#5CB896]">OUTPUT: RECOVERED RESOURCE</span>
      </div>
    </div>
  );
}
