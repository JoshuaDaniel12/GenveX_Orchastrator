'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useIoTStore } from '@/stores/iotStore';
import { useDigitalTwinStore } from '@/stores/digitalTwinStore';
import { useIndustrialTelemetry } from '@/hooks/useIndustrialTelemetry';
import {
  AgitatedReactor,
  ControlCabinet,
  ControlValve,
  Foundation,
  HeatExchanger,
  IndustrialFloor,
  IndustrialLighting,
  IndustrialPipe,
  IndustrialSilo,
  InstrumentPanel,
  PalletStack,
  PipeRack,
  Platform,
  PressureVessel,
  ThermoelectricModule,
} from '../IndustrialParts';

function ThermoelectricPlant() {
  const { emergencyStop } = useIoTStore();
  const { speed, selectedEquipment, selectEquipment } = useDigitalTwinStore();
  const { benchmark, values, active } = useIndustrialTelemetry('thermoelectric');
  if (!benchmark) return null;

  const accent = emergencyStop ? '#C95252' : '#FF0080';

  return (
    <group>
      <IndustrialFloor accentColor={accent} label="Thermoelectric Energy Harvesting · TE-900" width={22} depth={12} />

      <PipeRack position={[0, 0, -4.3]} length={16} depth={1.0} height={3.6} bays={5} />

      {/* 1 · Hot side heat source / thermal mass */}
      <PressureVessel
        position={[-5.8, 0, -0.5]}
        radius={0.9}
        height={2.2}
        color="#4A4A4A"
        accentColor={accent}
        label="HS-901"
        sublabel="Thermal heat source"
        active={active}
        selected={selectedEquipment === 'heat_source' }
        onClick={() => selectEquipment('heat_source') }
        level={0.7}
      />

      {/* 2 · Cold side heat sink / cooling mass */}
      <PressureVessel
        position={[5.8, 0, -0.5]}
        radius={0.9}
        height={2.2}
        color="#3A3A3A"
        accentColor={accent}
        label="CS-901"
        sublabel="Thermal cooling sink"
        active={active}
        selected={selectedEquipment === 'cool_sink'}
        onClick={() => selectEquipment('cool_sink')}
        level={0.7}
      />

      {/* 3 · Thermoelectric couple array module */}
      <Foundation position={[-1.5, 0.22, 0.0]} width={3.0} depth={2.0} height={0.18} />
      <ThermoelectricModule
        position={[-1.5, 0.35, 0.0]}
        label="TE-901"
        sublabel="Couple array · p-n junctions"
        active={active}
        selected={selectedEquipment === 'module'}
        onClick={() => selectEquipment('module')}
        accentColor={accent}
        temperatureHot={values.temperature_hot ?? 120}
        temperatureCold={values.temperature_cold ?? 25}
        voltageOutput={values.voltage_output ?? 0.5}
        currentOutput={values.current_output ?? 0.2}
      />

      {/* 4 · DC power conditioning & regulation */}
      <Foundation position={[1.5, 0, 2.0]} width={2.4} depth={1.5} height={0.16} />
      <ControlCabinet
        position={[1.5, 0, 2.8]}
        label="TE-900 LOCAL"
        active={active}
        alarm={emergencyStop}
      />

      {/* 5 · Energy output & storage buffer */}
      <IndustrialSilo
        position={[4.5, 0, -1.0]}
        radius={0.8}
        height={2.0}
        color="#5A5A5A"
        accentColor={accent}
        label="EB-901"
        sublabel="Energy buffer storage"
        active={active}
        selected={selectedEquipment === 'storage'}
        onClick={() => selectEquipment('storage')}
        level={0.6}
      />

      {/* 6 · Thermal transfer lines between hot/cold sides */}
      <IndustrialPipe
        points={[
          [-5.8, 1.5, -0.5],
          [-3.5, 2.0, -0.8],
          [-1.8, 2.2, 0.1],
        ]}
        radius={0.08}
        color="#A7A9AC"
        flowColor="#FF0080"
        active={active}
        speed={speed}
      />
      <IndustrialPipe
        points={[
          [5.8, 1.5, -0.5],
          [3.5, 2.0, -0.8],
          [1.8, 2.2, 0.1],
        ]}
        radius={0.08}
        color="#A7A9AC"
        flowColor="#FF0080"
        active={active}
        speed={speed}
      />

      {/* 7 · Electrical output connections */}
      <IndustrialPipe
        points={[
          [-1.5, 0.5, 1.8],
          [-1.2, 1.2, 2.0],
          [-0.8, 1.5, 2.1],
        ]}
        radius={0.06}
        color="#2D3142"
        flowColor="#FF0080"
        active={active}
        speed={speed}
        supports={false}
      />
      <IndustrialPipe
        points={[
          [1.5, 0.5, 1.8],
          [1.2, 1.2, 2.0],
          [0.8, 1.5, 2.1],
        ]}
        radius={0.06}
        color="#2D3142"
        flowColor="#FF0080"
        active={active}
        speed={speed}
        supports={false}
      />

      {/* Field control station */}
      <ControlCabinet position={[-2.5, 0, 3.5]} label="TE-900 CONTROL" active={active} alarm={emergencyStop} />

      <InstrumentPanel
        position={[0.5, 0, 5.0]}
        title={benchmark.title}
        code={benchmark.tag}
        instruments={benchmark.instruments}
        values={values}
        accent={accent}
        emergency={emergencyStop}
      />
    </group>
  );
}

export default function ThermolectricScene() {
  return (
    <Canvas
      shadows
      camera={{ position: [0.5, 6.4, 15.4], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <IndustrialLighting accentColor="#FF0080" />
      <ThermoelectricPlant />
      <OrbitControls enablePan enableZoom enableDamping target={[0, 1.6, 0]} minDistance={5} maxDistance={30} maxPolarAngle={Math.PI / 2 - 0.05} />
    </Canvas>
  );
}