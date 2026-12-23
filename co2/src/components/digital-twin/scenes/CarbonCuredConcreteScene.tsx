'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useIoTStore } from '@/stores/iotStore';
import { useDigitalTwinStore } from '@/stores/digitalTwinStore';
import { useIndustrialTelemetry } from '@/hooks/useIndustrialTelemetry';
import {
  Autoclave,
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
  PalletStack,
} from '../IndustrialParts';

function ConcreteCuringPlant() {
  const { co2_ppm, approval, emergencyStop } = useIoTStore();
  const { speed, selectedEquipment, selectEquipment } = useDigitalTwinStore();
  const { benchmark, values, active } = useIndustrialTelemetry('carbon_cured_concrete');
  if (!benchmark) return null;

  const accent = emergencyStop ? '#C95252' : '#3B9E78';

  return (
    <group>
      <IndustrialFloor accentColor={accent} label="Carbon-Cured Concrete · CC-400" width={22} depth={12} />

      {/* CO₂ dosing / buffer silo */}
      <IndustrialSilo
        position={[-6.3, 0, -0.8]}
        radius={0.9}
        height={2.6}
        color="#3E4B53"
        accentColor={accent}
        label="S-401"
        sublabel={co2_ppm !== null ? `CO₂ dosing · ${co2_ppm} ppm` : 'CO₂ dosing silo'}
        active={active}
        selected={selectedEquipment === 'co2_source'}
        onClick={() => selectEquipment('co2_source')}
        level={0.58}
      />

      {/* Dosing pump */}
      <Foundation position={[-3.7, 0, 0.6]} width={2.3} depth={1.5} height={0.16} />
      <CentrifugalPump
        position={[-3.7, 0.16, 0.6]}
        active={active}
        emergency={emergencyStop}
        label="P-401"
        name="CO₂ dosing pump"
        onClick={() => selectEquipment('pump')}
      />

      {/* Main CO₂ injection valve */}
      <ControlValve
        position={[-2.8, 1.95, 0.2]}
        isOpen={approval && !emergencyStop}
        actuator="electric"
        label="FV-401"
        onClick={() => selectEquipment('valve_1')}
      />

      {/* Curing autoclave */}
      <Foundation position={[1.0, 0, 0.2]} width={5.4} depth={2.4} height={0.16} />
      <Autoclave
        position={[1.0, 0.16, 0.2]}
        active={active}
        label="AC-401"
        name="CO₂ curing autoclave"
        selected={selectedEquipment === 'reactor'}
        onClick={() => selectEquipment('reactor')}
        accentColor={accent}
        length={4.4}
        radius={1.12}
      />
      <HazardStripe position={[1.0, 0.02, 2.05]} length={4.8} width={0.4} segments={12} />

      {/* Pallet transfer conveyor on the loading side */}
      <ConveyorSystem
        position={[5.2, 0, 1.45]}
        length={3.2}
        active={active}
        speed={speed}
        color="#8E9BA6"
        label="CV-401"
        name="Pallet transfer conveyor"
      />

      {/* Staged raw pallets and cured dispatch pallets */}
      <PalletStack position={[-1.9, 0, 2.6]} layers={3} color="#8E979D" active={active} label="RAW" />
      <PalletStack position={[6.9, 0, -1.7]} layers={4} color="#A6AFB5" active={active} label="CURED" />

      <ControlCabinet position={[3.7, 0, 3.0]} label="CC-400 LOCAL" active={active} alarm={emergencyStop} />

      <InstrumentPanel
        position={[-0.2, 0, 4.8]}
        title={benchmark.title}
        code={benchmark.tag}
        instruments={benchmark.instruments}
        values={values}
        accent={accent}
        emergency={emergencyStop}
      />

      {/* CO₂ supply to dosing pump */}
      <IndustrialPipe
        points={[
          [-5.4, 1.2, -0.8],
          [-4.6, 1.0, -0.2],
          [-4.15, 0.9, 0.5],
        ]}
        radius={0.085}
        color="#64717A"
        flowColor="#43D18B"
        active={active}
        speed={speed}
      />
      {/* Pump discharge to injection valve and autoclave manifold */}
      <IndustrialPipe
        points={[
          [-3.2, 0.95, 0.6],
          [-2.85, 1.85, 0.25],
          [-2.2, 2.0, 0.1],
          [-1.2, 2.0, 0.1],
          [-0.6, 2.75, 0.2],
        ]}
        radius={0.075}
        color="#83909A"
        flowColor="#5CB896"
        active={active && approval}
        speed={speed}
      />
      {/* Autoclave condensate / vent */}
      <IndustrialPipe
        points={[
          [2.0, 3.0, 0.2],
          [2.5, 3.4, -1.2],
          [2.1, 3.6, -2.6],
        ]}
        radius={0.06}
        color="#A7B2BA"
        flowColor="#8FA8B8"
        active={active}
        speed={speed}
        supports={false}
        insulated
      />
    </group>
  );
}

export default function CarbonCuredConcreteScene() {
  return (
    <Canvas
      shadows
      camera={{ position: [0.3, 6.0, 15.0], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <IndustrialLighting accentColor="#3B9E78" />
      <ConcreteCuringPlant />
      <OrbitControls enablePan enableZoom enableDamping target={[0, 1.5, 0]} minDistance={5} maxDistance={30} maxPolarAngle={Math.PI / 2 - 0.05} />
    </Canvas>
  );
}
