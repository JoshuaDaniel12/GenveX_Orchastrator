'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useIoTStore } from '@/stores/iotStore';
import { useDigitalTwinStore } from '@/stores/digitalTwinStore';
import { useIndustrialTelemetry } from '@/hooks/useIndustrialTelemetry';
import {
  AgitatedReactor,
  CentrifugalPump,
  ControlCabinet,
  ControlValve,
  CycloneSeparator,
  Foundation,
  HazardStripe,
  HeatExchanger,
  IndustrialFloor,
  IndustrialLighting,
  IndustrialPipe,
  IndustrialSilo,
  InstrumentPanel,
  PipeRack,
  Platform,
  ScrubberColumn,
} from '../IndustrialParts';

function CarbonationPlant() {
  const { co2_ppm, approval, emergencyStop, toggleApproval, togglePump } = useIoTStore();
  const { speed, selectedEquipment, selectEquipment } = useDigitalTwinStore();
  const { benchmark, values, active } = useIndustrialTelemetry('mineral_carbonation');
  if (!benchmark) return null;

  const accent = emergencyStop ? '#C95252' : '#3B9E78';

  return (
    <group>
      <IndustrialFloor accentColor={accent} label="Mineral Carbonation · MC-100" width={22} depth={12} />

      {/* Utilities spine behind the process line */}
      <PipeRack position={[0, 0, -4.2]} length={15} depth={1.0} height={3.6} bays={5} />

      {/* 1 · Flue gas absorption / scrubbing column */}
      <ScrubberColumn
        position={[-6.3, 0, -0.4]}
        label="T-101"
        sublabel="Flue gas scrubber"
        active={co2_ppm !== null && !emergencyStop}
        selected={selectedEquipment === 'co2_source'}
        onClick={() => selectEquipment('co2_source')}
        height={4.8}
        radius={0.8}
        accentColor={accent}
      />

      {/* 2 · Feed pump skid */}
      <Foundation position={[-3.5, 0, 0.8]} width={2.4} depth={1.5} height={0.18} />
      <CentrifugalPump
        position={[-3.5, 0.18, 0.8]}
        active={active}
        emergency={emergencyStop}
        label="P-101"
        name="Slurry feed pump"
        onClick={() => {
          selectEquipment('pump');
          if (!emergencyStop) void togglePump();
        }}
      />

      {/* 3 · CO₂ isolation valve on the feed line */}
      <ControlValve
        position={[-4.95, 2.05, 0.2]}
        isOpen={approval && !emergencyStop}
        actuator="pneumatic"
        label="FV-101"
        onClick={() => {
          selectEquipment('valve_1');
          if (!emergencyStop) void toggleApproval();
        }}
      />
      <HazardStripe position={[-4.95, 0.02, 1.2]} length={1.3} width={0.32} segments={6} />

      {/* 4 · Mineral carbonation CSTR with access platform */}
      <Foundation position={[-0.9, 0, 0.15]} width={3.2} depth={3.2} height={0.22} />
      <AgitatedReactor
        position={[-0.9, 0.22, 0.15]}
        label="R-101"
        sublabel="Carbonation CSTR"
        active={active}
        selected={selectedEquipment === 'reactor'}
        speed={speed}
        onClick={() => selectEquipment('reactor')}
        radius={1.15}
        height={2.6}
        accentColor={accent}
        jacketColor="#46545D"
      />
      <Platform position={[2.1, 0, -1.2]} width={2.2} depth={1.5} height={2.25} />

      {/* 5 · Slurry cooler / heat recovery */}
      <HeatExchanger
        position={[2.6, 0, -1.2]}
        length={2.9}
        radius={0.5}
        active={active}
        label="E-101"
        name="Slurry cooler"
        onClick={() => selectEquipment('gas_pipeline')}
      />

      {/* 6 · CaCO₃ hydrocyclone and product silo */}
      <CycloneSeparator
        position={[5.0, 0, 0.4]}
        label="CY-101"
        sublabel="CaCO₃ hydrocyclone"
        active={active}
        selected={selectedEquipment === 'collector'}
        onClick={() => selectEquipment('collector')}
        radius={0.75}
        accentColor={accent}
      />
      <IndustrialSilo
        position={[7.0, 0, -1.4]}
        radius={1.0}
        height={2.5}
        color="#3E4B53"
        accentColor={accent}
        label="S-101"
        sublabel="CaCO₃ product silo"
        active={active}
        selected={selectedEquipment === 'collector'}
        onClick={() => selectEquipment('collector')}
        level={0.68}
      />

      {/* Field control station + local HMI */}
      <ControlCabinet position={[1.7, 0, 2.7]} label="MC-100 LOCAL" active={active} alarm={emergencyStop} />

      {/* Operator instrument board (live benchmark values) */}
      <InstrumentPanel
        position={[-0.4, 0, 4.6]}
        title={benchmark.title}
        code={benchmark.tag}
        instruments={benchmark.instruments}
        values={values}
        accent={accent}
        emergency={emergencyStop}
      />

      {/* CO₂ feed from scrubber to reactor */}
      <IndustrialPipe
        points={[
          [-5.5, 1.0, -0.4],
          [-4.95, 1.9, 0.2],
          [-4.0, 2.0, 0.2],
          [-2.4, 2.0, 0.15],
          [-1.8, 2.75, 0.15],
        ]}
        radius={0.09}
        color="#64717A"
        flowColor="#43D18B"
        active={active && approval}
        speed={speed}
      />
      {/* Scrubber bottoms to feed pump */}
      <IndustrialPipe
        points={[
          [-5.7, 0.75, -0.55],
          [-4.6, 0.6, 0.3],
          [-3.9, 0.78, 0.8],
        ]}
        radius={0.1}
        color="#55636E"
        flowColor="#5CB896"
        active={active}
        speed={speed}
      />
      {/* Reactor to cooler to hydrocyclone */}
      <IndustrialPipe
        points={[
          [0.3, 1.5, 0.15],
          [1.3, 1.25, -0.5],
          [2.0, 1.0, -0.8],
          [4.2, 1.0, -0.1],
          [4.55, 1.6, 0.25],
        ]}
        radius={0.1}
        color="#7E8A93"
        flowColor="#8ED9A6"
        active={active}
        speed={speed}
      />
      {/* Hydrocyclone overflow to silo */}
      <IndustrialPipe
        points={[
          [5.45, 2.4, 0.25],
          [6.2, 2.5, -0.6],
          [6.7, 2.9, -1.1],
        ]}
        radius={0.08}
        color="#8B979F"
        flowColor="#D9A521"
        active={active}
        speed={speed}
      />
      {/* Utility water / wash line */}
      <IndustrialPipe
        points={[
          [-2.8, 3.35, -3.85],
          [-2.2, 2.4, -1.5],
          [-1.6, 2.1, 0.2],
        ]}
        radius={0.055}
        color="#3D6A86"
        flowColor="#5B8FB9"
        active={active}
        speed={speed}
        supports={false}
      />
    </group>
  );
}

export default function CO2Scene() {
  return (
    <Canvas
      shadows
      camera={{ position: [0.5, 6.4, 15.2], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <IndustrialLighting accentColor="#3B9E78" />
      <CarbonationPlant />
      <OrbitControls enablePan enableZoom enableDamping target={[0, 1.6, 0]} minDistance={5} maxDistance={30} maxPolarAngle={Math.PI / 2 - 0.05} />
    </Canvas>
  );
}
