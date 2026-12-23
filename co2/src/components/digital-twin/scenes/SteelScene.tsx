'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useIoTStore } from '@/stores/iotStore';
import { useDigitalTwinStore } from '@/stores/digitalTwinStore';
import { useIndustrialTelemetry } from '@/hooks/useIndustrialTelemetry';
import {
  CentrifugalPump,
  ControlCabinet,
  ControlValve,
  ConveyorSystem,
  Foundation,
  HazardStripe,
  IndustrialFloor,
  IndustrialLighting,
  IndustrialPipe,
  IndustrialSilo,
  InstrumentPanel,
  JawCrusher,
  PipeRack,
  Platform,
  VibratingScreen,
} from '../IndustrialParts';

function SteelSlagPlant() {
  const { emergencyStop } = useIoTStore();
  const { speed, selectedEquipment, selectEquipment } = useDigitalTwinStore();
  const { benchmark, values, active } = useIndustrialTelemetry('slag_processing');
  if (!benchmark) return null;

  const accent = emergencyStop ? '#C95252' : '#C97A4B';

  return (
    <group>
      <IndustrialFloor accentColor={accent} label="Steel Slag Processing · SP-600" width={22} depth={12} />

      {/* Utilities / dust-suppression spine along the rear of the plant */}
      <PipeRack position={[0, 0, -4.3]} length={16} depth={1.0} height={3.6} bays={5} />

      {/* 1 · Slag reception hopper with vibrating grizzly feeder */}
      <IndustrialSilo
        position={[-6.6, 0, -0.2]}
        radius={1.05}
        height={2.2}
        color="#4B4540"
        accentColor={accent}
        label="HO-601"
        sublabel="Slag reception hopper"
        active={active}
        selected={selectedEquipment === 'slag_pit'}
        onClick={() => selectEquipment('slag_pit')}
        level={0.74}
      />
      <HazardStripe position={[-6.6, 0.02, 1.7]} length={2.4} width={0.36} segments={7} />

      {/* 2 · Primary feed conveyor out of the hopper */}
      <ConveyorSystem
        position={[-3.6, 0, 0.15]}
        length={4.4}
        active={active}
        speed={speed}
        color="#8A7A6D"
        label="CV-601"
        name="Slag feed conveyor"
      />

      {/* 3 · Jaw crusher with dust hood and drive */}
      <Foundation position={[-0.2, 0, 0.2]} width={3.6} depth={3.0} height={0.22} />
      <JawCrusher
        position={[-0.2, 0.22, 0.2]}
        active={active}
        speed={speed}
        label="CR-601"
        name="Primary jaw crusher"
        selected={selectedEquipment === 'crusher'}
        onClick={() => selectEquipment('crusher')}
        accentColor={accent}
      />
      <Platform position={[-0.2, 0, -2.0]} width={2.8} depth={1.4} height={2.2} />

      {/* 4 · Transfer conveyor to the sizing deck */}
      <ConveyorSystem
        position={[2.05, 0, 0.2]}
        length={2.4}
        active={active}
        speed={speed}
        color="#6E7D84"
        label="CV-602"
        name="Crusher discharge conveyor"
      />

      {/* 5 · Inclined vibrating screen */}
      <Foundation position={[4.35, 0, 0.2]} width={3.4} depth={2.4} height={0.18} />
      <VibratingScreen
        position={[4.35, 0.18, 0.2]}
        active={active}
        label="SC-601"
        name="Vibrating sizing screen"
        selected={selectedEquipment === 'screen'}
        onClick={() => selectEquipment('screen')}
        accentColor={accent}
      />

      {/* 6 · Graded aggregate storage bins */}
      <IndustrialSilo
        position={[7.0, 0, -1.0]}
        radius={1.15}
        height={2.4}
        color="#3E4B53"
        accentColor={accent}
        label="SB-601"
        sublabel="Graded aggregate bin"
        active={active}
        selected={selectedEquipment === 'storage_bins'}
        onClick={() => selectEquipment('storage_bins')}
        level={0.66}
      />

      {/* 7 · Water spray / dust knock-out pump skid */}
      <Foundation position={[-5.4, 0, 2.4]} width={2.4} depth={1.6} height={0.18} />
      <CentrifugalPump
        position={[-5.4, 0.18, 2.4]}
        active={active}
        emergency={emergencyStop}
        label="P-601"
        name="Dust suppression pump"
        onClick={() => selectEquipment('cooling_bed')}
      />
      <ControlValve
        position={[-3.6, 1.55, 2.2]}
        isOpen={active}
        actuator="pneumatic"
        label="FV-601"
        onClick={() => selectEquipment('cooling_bed')}
      />

      {/* Field control station and live benchmark board */}
      <ControlCabinet position={[1.9, 0, 3.1]} label="SP-600 LOCAL" active={active} alarm={emergencyStop} />

      <InstrumentPanel
        position={[0.2, 0, 4.9]}
        title={benchmark.title}
        code={benchmark.tag}
        instruments={benchmark.instruments}
        values={values}
        accent={accent}
        emergency={emergencyStop}
      />

      {/* Hopper to feed conveyor discharge */}
      <IndustrialPipe
        points={[
          [-5.9, 0.55, -0.2],
          [-5.2, 0.45, 0.05],
          [-4.9, 0.9, 0.15],
        ]}
        radius={0.13}
        color="#5C5852"
        flowColor="#C97A4B"
        active={active}
        speed={speed}
        supports={false}
      />
      {/* Crusher dust hood to bag filter */}
      <IndustrialPipe
        points={[
          [-0.2, 3.35, 0.2],
          [-0.2, 3.6, -1.2],
          [-0.2, 3.6, -3.9],
        ]}
        radius={0.16}
        color="#83909A"
        flowColor="#8C979E"
        active={active}
        speed={speed}
        supports={false}
      />
      {/* Screen undersize to aggregate bin */}
      <IndustrialPipe
        points={[
          [4.35, 1.6, -0.3],
          [5.4, 1.9, -0.6],
          [6.3, 2.1, -0.95],
        ]}
        radius={0.11}
        color="#7E8A93"
        flowColor="#8ED9A6"
        active={active}
        speed={speed}
      />
      {/* Dust-suppression water header */}
      <IndustrialPipe
        points={[
          [-4.6, 0.95, 2.4],
          [-3.4, 1.5, 2.2],
          [-2.2, 2.1, 1.5],
          [-0.6, 2.6, 0.9],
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

export default function SteelScene() {
  return (
    <Canvas
      shadows
      camera={{ position: [0.5, 6.4, 15.4], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <IndustrialLighting accentColor="#C97A4B" />
      <SteelSlagPlant />
      <OrbitControls enablePan enableZoom enableDamping target={[0, 1.6, 0]} minDistance={5} maxDistance={30} maxPolarAngle={Math.PI / 2 - 0.05} />
    </Canvas>
  );
}
