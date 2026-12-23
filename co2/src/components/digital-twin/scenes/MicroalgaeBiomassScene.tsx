'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useIoTStore } from '@/stores/iotStore';
import { useDigitalTwinStore } from '@/stores/digitalTwinStore';
import { useIndustrialTelemetry } from '@/hooks/useIndustrialTelemetry';
import {
  CentrifugalPump,
  Centrifuge,
  ControlCabinet,
  ControlValve,
  Foundation,
  HazardStripe,
  HmiScreen,
  IndustrialFloor,
  IndustrialLighting,
  IndustrialPipe,
  IndustrialSilo,
  InstrumentPanel,
  PipeRack,
  Platform,
  PressureVessel,
  PhotobioreactorArray,
  StorageSphere,
} from '../IndustrialParts';

function PhotobioreactorPlant() {
  const { co2_ppm, emergencyStop } = useIoTStore();
  const { speed, selectedEquipment, selectEquipment } = useDigitalTwinStore();
  const { benchmark, values, active } = useIndustrialTelemetry('microalgae_biomass');
  if (!benchmark) return null;

  const accent = emergencyStop ? '#C95252' : '#43D18B';
  const ph = values.culture_ph ?? 7.6;
  const temp = values.culture_temp ?? 25;
  const density = values.biomass_density ?? 1.6;

  return (
    <group>
      <IndustrialFloor accentColor={accent} label="Microalgae Biomass · MB-500" width={22} depth={12} />

      <PipeRack position={[0, 0, -4.3]} length={15} depth={0.9} height={3.4} bays={5} />

      {/* 1 · CO₂ sparging / feed buffer */}
      <PressureVessel
        position={[-6.4, 0, -0.6]}
        radius={0.9}
        height={2.3}
        color="#3A464E"
        accentColor={accent}
        label="V-501"
        sublabel={co2_ppm !== null ? `CO₂ sparger feed · ${co2_ppm} ppm` : 'CO₂ sparger feed'}
        active={active}
        selected={selectedEquipment === 'co2_source'}
        onClick={() => selectEquipment('co2_source')}
        level={0.6}
      />
      <HazardStripe position={[-6.4, 0.02, 1.2]} length={2.2} width={0.32} segments={6} />

      {/* 2 · Culture circulation pump skid */}
      <Foundation position={[-4.0, 0, 0.9]} width={2.3} depth={1.5} height={0.16} />
      <CentrifugalPump
        position={[-4.0, 0.16, 0.9]}
        active={active}
        emergency={emergencyStop}
        label="P-501"
        name="Culture circulation pump"
        onClick={() => selectEquipment('pump')}
      />
      <ControlValve
        position={[-5.2, 1.7, 0.1]}
        isOpen={active}
        actuator="pneumatic"
        label="FV-501"
        onClick={() => selectEquipment('valve_1')}
      />

      {/* 3 · Vertical tubular photobioreactor bank */}
      <Foundation position={[0.7, 0, 0.0]} width={5.6} depth={2.0} height={0.18} />
      <PhotobioreactorArray
        position={[0.7, 0.18, 0.0]}
        active={active}
        label="PBR-501"
        name="Tubular photobioreactor bank"
        selected={selectedEquipment === 'reactor'}
        onClick={() => selectEquipment('reactor')}
        accentColor={accent}
        tubes={9}
      />
      <Platform position={[0.7, 0, -2.3]} width={3.4} depth={1.3} height={2.4} />

      {/* 4 · Harvest dewatering centrifuge */}
      <Foundation position={[4.9, 0, 0.6]} width={2.6} depth={1.7} height={0.16} />
      <Centrifuge
        position={[4.9, 0.16, 0.6]}
        active={active}
        label="CF-501"
        name="Biomass dewatering centrifuge"
        selected={selectedEquipment === 'collector'}
        onClick={() => selectEquipment('collector')}
        accentColor={accent}
      />

      {/* 5 · Harvested biomass / extract storage */}
      <IndustrialSilo
        position={[7.2, 0, -1.5]}
        radius={0.9}
        height={2.1}
        color="#354047"
        accentColor={accent}
        label="S-501"
        sublabel="Biomass / extract storage"
        active={active}
        selected={selectedEquipment === 'collector'}
        onClick={() => selectEquipment('collector')}
        level={0.54}
      />
      <Platform position={[7.2, 0, 1.7]} width={2.2} depth={1.3} height={1.6} />

      {/* Nutrient / CO₂ recovery buffer */}
      <StorageSphere
        position={[-6.2, 0, 2.6]}
        radius={0.8}
        active={active}
        label="V-502"
        name="CO₂ recovery buffer"
        accentColor="#6FC0E8"
        onClick={() => selectEquipment('gas_pipeline')}
      />

      {/* Local control and live process board */}
      <ControlCabinet position={[3.6, 0, 3.0]} label="MB-500 LOCAL" active={active} alarm={emergencyStop} />
      <HmiScreen
        position={[2.55, 1.05, 3.01]}
        width={0.62}
        height={0.4}
        values={[ph / 10, temp / 45, density / 3, (values.dissolved_o2 ?? 12) / 30]}
        accent={accent}
      />

      <InstrumentPanel
        position={[0.0, 0, 4.9]}
        title={benchmark.title}
        code={benchmark.tag}
        instruments={benchmark.instruments}
        values={values}
        accent={accent}
        emergency={emergencyStop}
      />

      {/* CO₂ feed to sparger */}
      <IndustrialPipe
        points={[
          [-5.55, 1.2, -0.6],
          [-5.3, 1.7, 0.0],
          [-5.2, 1.75, 0.2],
        ]}
        radius={0.07}
        color="#64717A"
        flowColor="#43D18B"
        active={active}
        speed={speed}
      />
      {/* Sparger to circulation pump */}
      <IndustrialPipe
        points={[
          [-5.5, 0.8, -0.5],
          [-4.8, 0.7, 0.2],
          [-4.3, 0.8, 0.85],
        ]}
        radius={0.1}
        color="#55636E"
        flowColor="#5CB896"
        active={active}
        speed={speed}
      />
      {/* Pump to photobioreactor header */}
      <IndustrialPipe
        points={[
          [-3.1, 0.95, 0.9],
          [-2.2, 1.3, 0.7],
          [-1.3, 1.6, 0.35],
          [-0.6, 1.7, 0.15],
        ]}
        radius={0.09}
        color="#83909A"
        flowColor="#2E8C58"
        active={active}
        speed={speed}
      />
      {/* PBR harvest to centrifuge */}
      <IndustrialPipe
        points={[
          [3.0, 1.5, 0.1],
          [3.8, 1.4, 0.3],
          [4.3, 1.2, 0.55],
        ]}
        radius={0.085}
        color="#7E8A93"
        flowColor="#8ED9A6"
        active={active}
        speed={speed}
      />
      {/* Centrifuge cake to storage */}
      <IndustrialPipe
        points={[
          [5.5, 1.1, 0.5],
          [6.2, 1.4, -0.3],
          [6.7, 1.9, -1.15],
        ]}
        radius={0.075}
        color="#8B979F"
        flowColor="#D9A521"
        active={active}
        speed={speed}
      />
      {/* Nutrient dosing header */}
      <IndustrialPipe
        points={[
          [-6.1, 2.4, 2.5],
          [-4.0, 2.7, 1.6],
          [-1.5, 2.9, 0.6],
          [0.6, 3.0, 0.0],
        ]}
        radius={0.05}
        color="#3D6A86"
        flowColor="#6FC0E8"
        active={active}
        speed={speed}
        supports={false}
      />
    </group>
  );
}

export default function MicroalgaeBiomassScene() {
  return (
    <Canvas
      shadows
      camera={{ position: [0.4, 6.2, 15.2], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <IndustrialLighting accentColor="#43D18B" />
      <PhotobioreactorPlant />
      <OrbitControls enablePan enableZoom enableDamping target={[0, 1.6, 0]} minDistance={5} maxDistance={30} maxPolarAngle={Math.PI / 2 - 0.05} />
    </Canvas>
  );
}
