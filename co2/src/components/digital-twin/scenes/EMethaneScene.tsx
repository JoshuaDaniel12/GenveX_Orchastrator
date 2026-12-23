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
  ElectrolyzerStack,
  Foundation,
  HeatExchanger,
  IndustrialFloor,
  IndustrialLighting,
  IndustrialPipe,
  InstrumentPanel,
  PipeRack,
  StorageSphere,
} from '../IndustrialParts';

function EMethanePlant() {
  const { co2_ppm, emergencyStop } = useIoTStore();
  const { speed, selectedEquipment, selectEquipment } = useDigitalTwinStore();
  const { benchmark, values, active } = useIndustrialTelemetry('e_methane');
  if (!benchmark) return null;

  const accent = emergencyStop ? '#C95252' : '#5B8FB9';

  return (
    <group>
      <IndustrialFloor accentColor={accent} label="E-Methane · EM-300" width={22} depth={12} />
      <PipeRack position={[0, 0, -4.3]} length={16} depth={1.0} height={3.7} bays={5} />

      {/* PEM electrolyser hall */}
      <Foundation position={[-5.8, 0, -0.4]} width={4.0} depth={2.0} height={0.18} />
      <ElectrolyzerStack
        position={[-5.8, 0.18, -0.4]}
        active={active}
        label="EL-301"
        name="PEM electrolyser"
        selected={selectedEquipment === 'pem_electrolyzer'}
        onClick={() => selectEquipment('pem_electrolyzer')}
        accentColor={accent}
      />

      {/* H₂ compressor */}
      <Foundation position={[-2.5, 0, 0.6]} width={3.2} depth={1.8} height={0.18} />
      <Compressor
        position={[-2.5, 0.18, 0.6]}
        active={active}
        emergency={emergencyStop}
        label="K-301"
        name="H₂ recycle compressor"
        onClick={() => selectEquipment('gas_pipeline')}
      />

      {/* Feed / effluent exchanger */}
      <HeatExchanger
        position={[0.3, 0, -1.0]}
        length={2.8}
        radius={0.5}
        active={active}
        label="E-301"
        name="Methanation exchanger"
        onClick={() => selectEquipment('gas_pipeline')}
      />

      {/* Electro-methanation reactor */}
      <Foundation position={[2.5, 0, 0.2]} width={3.0} depth={3.0} height={0.2} />
      <AgitatedReactor
        position={[2.5, 0.2, 0.2]}
        label="R-301"
        sublabel="Electro-methanation"
        active={active}
        selected={selectedEquipment === 'emethane_reactor'}
        speed={speed}
        onClick={() => selectEquipment('emethane_reactor')}
        radius={1.05}
        height={2.55}
        accentColor={accent}
        jacketColor="#3C4B55"
      />

      {/* Cryogenic cold box / liquefaction */}
      <HeatExchanger
        position={[5.2, 0, -0.5]}
        length={2.7}
        radius={0.5}
        active={active}
        label="E-302"
        name="Cryogenic cold box"
        onClick={() => selectEquipment('gas_pipeline')}
      />

      {/* E-LNG storage sphere */}
      <StorageSphere
        position={[7.1, 0, -2.4]}
        radius={1.0}
        active={active}
        label="V-302"
        name="E-LNG storage"
        accentColor={accent}
        onClick={() => selectEquipment('collector')}
      />

      <ControlCabinet position={[4.2, 0, 2.9]} label="EM-300 LOCAL" active={active} alarm={emergencyStop} />

      <InstrumentPanel
        position={[0, 0, 4.7]}
        title={benchmark.title}
        code={benchmark.tag}
        instruments={benchmark.instruments}
        values={values}
        accent={accent}
        emergency={emergencyStop}
      />

      {/* Electrolyser oxygen / hydrogen headers */}
      <IndustrialPipe
        points={[
          [-3.4, 1.9, -0.4],
          [-3.1, 1.2, 0.15],
          [-2.7, 1.1, 0.55],
        ]}
        radius={0.08}
        color="#83909A"
        flowColor="#5B8FB9"
        active={active}
        speed={speed}
      />
      {/* Compressed H₂ to exchanger */}
      <IndustrialPipe
        points={[
          [-1.2, 1.2, 0.6],
          [-0.6, 1.15, 0.0],
          [-0.1, 1.25, -0.95],
        ]}
        radius={0.09}
        color="#7A8892"
        flowColor="#6FC0E8"
        active={active}
        speed={speed}
      />
      {/* CO₂ feed (legacy sensor) */}
      <IndustrialPipe
        points={[
          [-2.0, 3.4, -3.9],
          [-1.1, 2.3, -1.6],
          [0.0, 1.7, -0.95],
        ]}
        radius={0.075}
        color="#64717A"
        flowColor="#43D18B"
        active={active && co2_ppm !== null}
        speed={speed}
        supports={false}
      />
      {/* Reactor product to cold box */}
      <IndustrialPipe
        points={[
          [3.65, 2.2, 0.2],
          [4.35, 1.6, -0.1],
          [4.8, 1.3, -0.4],
        ]}
        radius={0.1}
        color="#83909A"
        flowColor="#D9A521"
        active={active}
        speed={speed}
      />
      {/* Cold box to E-LNG storage */}
      <IndustrialPipe
        points={[
          [6.1, 1.25, -0.6],
          [6.7, 1.3, -1.5],
          [7.0, 2.0, -2.25],
        ]}
        radius={0.08}
        color="#A7B2BA"
        flowColor="#6FC0E8"
        active={active}
        speed={speed}
        insulated
      />
      {/* Cooling water return */}
      <IndustrialPipe
        points={[
          [5.8, 3.45, -3.8],
          [3.8, 2.5, -2.1],
          [1.0, 1.7, -1.2],
        ]}
        radius={0.06}
        color="#3D6A86"
        flowColor="#5B8FB9"
        active={active}
        speed={speed}
        supports={false}
      />
    </group>
  );
}

export default function EMethaneScene() {
  return (
    <Canvas
      shadows
      camera={{ position: [0.5, 6.4, 15.4], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <IndustrialLighting accentColor="#5B8FB9" />
      <EMethanePlant />
      <OrbitControls enablePan enableZoom enableDamping target={[0, 1.6, 0]} minDistance={5} maxDistance={30} maxPolarAngle={Math.PI / 2 - 0.05} />
    </Canvas>
  );
}
