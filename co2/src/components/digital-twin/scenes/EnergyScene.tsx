'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useIoTStore } from '@/stores/iotStore';
import { useDigitalTwinStore } from '@/stores/digitalTwinStore';
import { useIndustrialTelemetry } from '@/hooks/useIndustrialTelemetry';
import {
  AgitatedReactor,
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
  PipeRack,
  Platform,
} from '../IndustrialParts';

function EnergyAshPlant() {
  const { emergencyStop } = useIoTStore();
  const { speed, outputScenario, selectedEquipment, selectEquipment } = useDigitalTwinStore();
  const { benchmark, values, active } = useIndustrialTelemetry('ash_valorization');
  if (!benchmark) return null;

  const accent = emergencyStop ? '#C95252' : '#C99A3B';
  const product =
    outputScenario === 'bricks'
      ? 'Geopolymer bricks'
      : outputScenario === 'stabilizer'
        ? 'Soil stabilizer'
        : 'Low-carbon concrete';

  return (
    <group>
      <IndustrialFloor accentColor={accent} label="Fly Ash Valorization · AV-700" width={22} depth={12} />

      <PipeRack position={[0, 0, -4.3]} length={16} depth={1.0} height={3.6} bays={5} />

      {/* 1 · ESP ash collection hopper */}
      <IndustrialSilo
        position={[-6.6, 0, -0.6]}
        radius={1.05}
        height={2.4}
        color="#42484C"
        accentColor={accent}
        label="ESP-701"
        sublabel="ESP fly ash hopper"
        active={active}
        selected={selectedEquipment === 'thermal_plant' || selectedEquipment === 'esp_hopper'}
        onClick={() => selectEquipment('esp_hopper')}
        level={0.7}
      />
      <HazardStripe position={[-6.6, 0.02, 1.3]} length={2.4} width={0.34} segments={7} />

      {/* 2 · Fly ash storage silo with aeration */}
      <IndustrialSilo
        position={[-3.7, 0, -0.4]}
        radius={0.95}
        height={2.6}
        color="#4A4740"
        accentColor={accent}
        label="S-701"
        sublabel="Conditioned ash silo"
        active={active}
        selected={selectedEquipment === 'ash_silo'}
        onClick={() => selectEquipment('ash_silo')}
        level={0.62}
      />

      {/* 3 · Batching conveyor into the mixer */}
      <ConveyorSystem
        position={[-1.05, 0, 0.25]}
        length={3.4}
        active={active}
        speed={speed}
        color="#B7A98D"
        label="CV-701"
        name="Ash batching conveyor"
      />

      {/* 4 · Geopolymer mixing reactor */}
      <Foundation position={[1.85, 0, 0.15]} width={3.1} depth={3.0} height={0.22} />
      <AgitatedReactor
        position={[1.85, 0.22, 0.15]}
        label="MX-701"
        sublabel={`Geopolymer mixer · ${product}`}
        active={active}
        selected={selectedEquipment === 'mixer'}
        speed={speed}
        onClick={() => selectEquipment('mixer')}
        radius={1.05}
        height={2.4}
        accentColor={accent}
        jacketColor="#4A4A44"
      />

      {/* 5 · Binder / water dosing pump skid */}
      <Foundation position={[-0.4, 0, 2.5]} width={2.3} depth={1.5} height={0.16} />
      <CentrifugalPump
        position={[-0.4, 0.16, 2.5]}
        active={active}
        emergency={emergencyStop}
        label="P-701"
        name="Binder dosing pump"
        onClick={() => selectEquipment('mixer')}
      />
      <ControlValve
        position={[0.9, 1.6, 2.2]}
        isOpen={active}
        actuator="electric"
        label="FV-701"
        onClick={() => selectEquipment('mixer')}
      />

      {/* 6 · Product forming / CO₂ curing chamber */}
      <Foundation position={[5.0, 0, 0.2]} width={3.6} depth={2.6} height={0.16} />
      <Autoclave
        position={[5.0, 0.16, 0.2]}
        active={active}
        label="FM-701"
        name="Curing / forming chamber"
        selected={selectedEquipment === 'forming_unit'}
        onClick={() => selectEquipment('forming_unit')}
        accentColor={accent}
        length={2.8}
        radius={0.85}
      />
      <Platform position={[5.0, 0, -2.0]} width={2.6} depth={1.3} height={2.0} />

      {/* 7 · Cured product pallets staged for dispatch */}
      <PalletStack position={[7.2, 0, -1.9]} layers={4} color="#A6AFB5" active={active} label="CURED" />
      <PalletStack position={[7.0, 0, 1.9]} layers={2} color="#8E979D" active={active} label="FORMED" />

      {/* Field station + benchmark board */}
      <ControlCabinet position={[2.6, 0, 3.1]} label="AV-700 LOCAL" active={active} alarm={emergencyStop} />

      <InstrumentPanel
        position={[0.4, 0, 4.9]}
        title={benchmark.title}
        code={benchmark.tag}
        instruments={benchmark.instruments}
        values={values}
        accent={accent}
        emergency={emergencyStop}
      />

      {/* ESP hopper to storage silo */}
      <IndustrialPipe
        points={[
          [-5.7, 0.9, -0.55],
          [-5.0, 1.4, -0.5],
          [-4.6, 2.3, -0.4],
        ]}
        radius={0.11}
        color="#83909A"
        flowColor="#C99A3B"
        active={active}
        speed={speed}
      />
      {/* Silo discharge to batching conveyor */}
      <IndustrialPipe
        points={[
          [-3.7, 2.4, -0.4],
          [-3.5, 1.7, 0.0],
          [-3.0, 1.35, 0.25],
        ]}
        radius={0.1}
        color="#7E8A93"
        flowColor="#B7A98D"
        active={active}
        speed={speed}
      />
      {/* Mixer to forming / curing chamber */}
      <IndustrialPipe
        points={[
          [2.9, 2.2, 0.15],
          [3.7, 1.7, 0.2],
          [4.2, 1.35, 0.2],
        ]}
        radius={0.11}
        color="#7E8A93"
        flowColor="#8ED9A6"
        active={active}
        speed={speed}
      />
      {/* CO₂ / steam utility header to curing chamber */}
      <IndustrialPipe
        points={[
          [-4.4, 3.4, -3.9],
          [-1.0, 2.6, -2.2],
          [3.0, 2.4, -1.0],
          [4.7, 2.3, 0.0],
        ]}
        radius={0.075}
        color="#A7B2BA"
        flowColor="#8FA8B8"
        active={active}
        speed={speed}
        insulated
        supports={false}
      />
      {/* Binder dosing line */}
      <IndustrialPipe
        points={[
          [-0.4, 0.95, 2.5],
          [0.3, 1.55, 2.3],
          [0.9, 1.6, 1.2],
          [1.15, 1.8, 0.5],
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

export default function EnergyScene() {
  return (
    <Canvas
      shadows
      camera={{ position: [0.5, 6.4, 15.4], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <IndustrialLighting accentColor="#C99A3B" />
      <EnergyAshPlant />
      <OrbitControls enablePan enableZoom enableDamping target={[0, 1.6, 0]} minDistance={5} maxDistance={30} maxPolarAngle={Math.PI / 2 - 0.05} />
    </Canvas>
  );
}
