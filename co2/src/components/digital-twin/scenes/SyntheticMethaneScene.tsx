'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useIoTStore } from '@/stores/iotStore';
import { useDigitalTwinStore } from '@/stores/digitalTwinStore';
import { useIndustrialTelemetry } from '@/hooks/useIndustrialTelemetry';
import {
  AgitatedReactor,
  Compressor,
  ControlCabinet,
  Foundation,
  HeatExchanger,
  IndustrialFloor,
  IndustrialLighting,
  IndustrialPipe,
  InstrumentPanel,
  PipeRack,
  PressureVessel,
  StorageSphere,
} from '../IndustrialParts';

function SabatierPlant() {
  const { co2_ppm, emergencyStop } = useIoTStore();
  const { speed, selectedEquipment, selectEquipment } = useDigitalTwinStore();
  const { benchmark, values, active } = useIndustrialTelemetry('synthetic_methane');
  if (!benchmark) return null;

  const accent = emergencyStop ? '#C95252' : '#3B9E78';

  return (
    <group>
      <IndustrialFloor accentColor={accent} label="Synthetic Methane · SM-200" width={22} depth={12} />
      <PipeRack position={[0, 0, -4.3]} length={16} depth={1.0} height={3.7} bays={5} />

      {/* CO₂ and H₂ battery-limit buffer vessels */}
      <PressureVessel
        position={[-6.4, 0, -1.5]}
        radius={0.85}
        height={2.5}
        color="#46545D"
        accentColor={accent}
        label="V-201"
        sublabel={co2_ppm !== null ? `CO₂ feed · ${co2_ppm} ppm` : 'CO₂ feed buffer'}
        active={active}
        selected={selectedEquipment === 'co2_source'}
        onClick={() => selectEquipment('co2_source')}
        level={0.62}
      />
      <PressureVessel
        position={[-6.4, 0, 1.5]}
        radius={0.78}
        height={2.3}
        color="#3C4F5E"
        accentColor="#5B8FB9"
        label="V-202"
        sublabel="H₂ feed buffer"
        active={active}
        selected={selectedEquipment === 'gas_pipeline'}
        onClick={() => selectEquipment('gas_pipeline')}
        level={0.72}
      />

      {/* Feed compressor package */}
      <Foundation position={[-3.4, 0, 0]} width={3.2} depth={1.8} height={0.18} />
      <Compressor
        position={[-3.4, 0.18, 0]}
        active={active}
        emergency={emergencyStop}
        label="K-201"
        name="Syngas compressor"
        onClick={() => selectEquipment('pump')}
      />

      {/* Feed / effluent exchanger */}
      <HeatExchanger
        position={[-0.2, 0, -1.1]}
        length={3.0}
        radius={0.52}
        active={active}
        label="E-201"
        name="Feed / effluent exchanger"
        onClick={() => selectEquipment('gas_pipeline')}
      />

      {/* Sabatier methanation reactor */}
      <Foundation position={[2.3, 0, 0.2]} width={3.0} depth={3.0} height={0.2} />
      <AgitatedReactor
        position={[2.3, 0.2, 0.2]}
        label="R-201"
        sublabel="Sabatier reactor"
        active={active}
        selected={selectedEquipment === 'reactor'}
        speed={speed}
        onClick={() => selectEquipment('reactor')}
        radius={1.05}
        height={2.5}
        accentColor={accent}
        jacketColor="#4A555B"
      />

      {/* Product condenser / knock-out */}
      <HeatExchanger
        position={[5.1, 0, -0.4]}
        length={2.6}
        radius={0.46}
        active={active}
        label="E-202"
        name="Product condenser"
        onClick={() => selectEquipment('collector')}
      />

      {/* CH₄ product storage sphere */}
      <StorageSphere
        position={[7.0, 0, -2.2]}
        radius={1.05}
        active={active}
        label="V-203"
        name="CH₄ product storage"
        accentColor={accent}
        onClick={() => selectEquipment('collector')}
      />

      <ControlCabinet position={[4.0, 0, 2.9]} label="SM-200 LOCAL" active={active} alarm={emergencyStop} />

      <InstrumentPanel
        position={[0, 0, 4.6]}
        title={benchmark.title}
        code={benchmark.tag}
        instruments={benchmark.instruments}
        values={values}
        accent={accent}
        emergency={emergencyStop}
      />

      {/* CO₂ feed */}
      <IndustrialPipe
        points={[
          [-5.65, 1.1, -1.5],
          [-4.7, 1.0, -0.9],
          [-4.25, 1.0, -0.2],
          [-3.9, 1.0, 0.0],
        ]}
        radius={0.09}
        color="#64717A"
        flowColor="#43D18B"
        active={active}
        speed={speed}
      />
      {/* H₂ feed */}
      <IndustrialPipe
        points={[
          [-5.7, 1.0, 1.5],
          [-4.9, 0.95, 1.0],
          [-4.25, 0.95, 0.4],
          [-3.9, 1.0, 0.15],
        ]}
        radius={0.085}
        color="#7A8892"
        flowColor="#5B8FB9"
        active={active}
        speed={speed}
      />
      {/* Compressor to feed/effluent exchanger */}
      <IndustrialPipe
        points={[
          [-2.1, 1.15, 0.0],
          [-1.2, 1.1, -0.45],
          [-0.9, 1.15, -0.9],
        ]}
        radius={0.1}
        color="#83909A"
        flowColor="#8ED9A6"
        active={active}
        speed={speed}
      />
      {/* Reactor to condenser */}
      <IndustrialPipe
        points={[
          [3.45, 2.1, 0.2],
          [4.15, 1.6, -0.1],
          [4.6, 1.3, -0.35],
        ]}
        radius={0.1}
        color="#83909A"
        flowColor="#D9A521"
        active={active}
        speed={speed}
      />
      {/* Condenser to storage */}
      <IndustrialPipe
        points={[
          [6.0, 1.25, -0.6],
          [6.6, 1.4, -1.4],
          [6.9, 2.1, -2.05],
        ]}
        radius={0.08}
        color="#8B979F"
        flowColor="#43D18B"
        active={active}
        speed={speed}
      />
      {/* Steam / utility header */}
      <IndustrialPipe
        points={[
          [-5.5, 3.5, -3.9],
          [-2.5, 2.6, -1.5],
          [0.2, 2.0, -1.2],
        ]}
        radius={0.065}
        color="#C7CCD0"
        flowColor="#D9954A"
        active={active}
        speed={speed}
        insulated
      />
    </group>
  );
}

export default function SyntheticMethaneScene() {
  return (
    <Canvas
      shadows
      camera={{ position: [0.5, 6.4, 15.4], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <IndustrialLighting accentColor="#3B9E78" />
      <SabatierPlant />
      <OrbitControls enablePan enableZoom enableDamping target={[0, 1.6, 0]} minDistance={5} maxDistance={30} maxPolarAngle={Math.PI / 2 - 0.05} />
    </Canvas>
  );
}
