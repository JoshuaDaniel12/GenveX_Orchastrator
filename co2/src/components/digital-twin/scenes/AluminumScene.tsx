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
  ConveyorSystem,
  Foundation,
  HazardStripe,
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
  RotaryKiln,
} from '../IndustrialParts';

function AluminumRedMudPlant() {
  const { emergencyStop } = useIoTStore();
  const { speed, outputScenario, selectedEquipment, selectEquipment } = useDigitalTwinStore();
  const { benchmark, values, active } = useIndustrialTelemetry('red_mud_processing');
  if (!benchmark) return null;

  const accent = emergencyStop ? '#C95252' : '#C97A4B';
  const product =
    outputScenario === 'pigments'
      ? 'Paint pigments'
      : outputScenario === 'ceramic'
        ? 'Ceramic fillers'
        : 'Construction bricks';

  return (
    <group>
      <IndustrialFloor accentColor={accent} label="Red Mud Valorization · RM-800" width={22} depth={12} />

      <PipeRack position={[0, 0, -4.3]} length={16} depth={1.0} height={3.6} bays={5} />

      {/* 1 · Bayer process red mud storage / thickener */}
      <PressureVessel
        position={[-6.6, 0, -0.7]}
        radius={1.15}
        height={2.6}
        color="#523731"
        accentColor={accent}
        label="TK-801"
        sublabel="Red mud thickener"
        active={active}
        selected={selectedEquipment === 'storage_tank' || selectedEquipment === 'bayer_unit'}
        onClick={() => selectEquipment('storage_tank')}
        level={0.7}
      />
      <HazardStripe position={[-6.6, 0.02, 1.2]} length={2.5} width={0.36} segments={7} />

      {/* 2 · Mud transfer pump skid */}
      <Foundation position={[-4.2, 0, 1.0]} width={2.4} depth={1.6} height={0.16} />
      <CentrifugalPump
        position={[-4.2, 0.16, 1.0]}
        active={active}
        emergency={emergencyStop}
        label="P-801"
        name="Red mud transfer pump"
        onClick={() => selectEquipment('pump_system')}
      />

      {/* 3 · Acid neutralisation reactor */}
      <Foundation position={[-1.3, 0, 0.2]} width={3.1} depth={3.0} height={0.22} />
      <AgitatedReactor
        position={[-1.3, 0.22, 0.2]}
        label="R-801"
        sublabel="Acid neutralisation"
        active={active}
        selected={selectedEquipment === 'neutralizer'}
        speed={speed}
        onClick={() => selectEquipment('neutralizer')}
        radius={1.05}
        height={2.5}
        accentColor={accent}
        jacketColor="#4A403C"
      />

      {/* 4 · Filter press / dewatering package */}
      <Foundation position={[1.9, 0, -0.6]} width={3.2} depth={2.0} height={0.16} />
      <HeatExchanger
        position={[1.9, 0.16, -0.6]}
        length={2.6}
        radius={0.5}
        active={active}
        label="FP-801"
        name="Filter press / dewatering"
        onClick={() => selectEquipment('neutralizer')}
      />

      {/* 5 · Conditioning mixer for the target product */}
      <Foundation position={[2.4, 0, 2.1]} width={2.9} depth={2.2} height={0.18} />
      <AgitatedReactor
        position={[2.4, 0.18, 2.1]}
        label="MX-801"
        sublabel={`Conditioning mixer · ${product}`}
        active={active}
        selected={selectedEquipment === 'mixer'}
        speed={speed}
        onClick={() => selectEquipment('mixer')}
        radius={0.9}
        height={2.1}
        accentColor={accent}
        jacketColor="#4E4742"
      />

      {/* 6 · Product calcination / firing kiln */}
      <RotaryKiln
        position={[5.6, 0, -0.2]}
        length={4.4}
        radius={0.7}
        active={active}
        label="KL-801"
        name="Product calcination kiln"
        selected={selectedEquipment === 'forming'}
        onClick={() => selectEquipment('forming')}
        accentColor={accent}
      />
      <Platform position={[5.6, 0, 2.4]} width={2.6} depth={1.3} height={1.9} />

      {/* 7 · Fired product conveying and dispatch pallets */}
      <ConveyorSystem
        position={[4.0, 0, 2.0]}
        length={2.4}
        active={active}
        speed={speed}
        color="#B36A4A"
        label="CV-801"
        name="Fired product conveyor"
      />
      <PalletStack position={[7.1, 0, 1.9]} layers={4} color="#B98A6E" active={active} label="DISPATCH" />

      {/* Red mud conditioner / lime silo */}
      <IndustrialSilo
        position={[-3.6, 0, -1.4]}
        radius={0.8}
        height={2.0}
        color="#5A4B42"
        accentColor={accent}
        label="S-801"
        sublabel="Lime / conditioner silo"
        active={active}
        selected={selectedEquipment === 'pump_system'}
        onClick={() => selectEquipment('pump_system')}
        level={0.58}
      />

      {/* Field station + benchmark board */}
      <ControlCabinet position={[0.4, 0, 3.4]} label="RM-800 LOCAL" active={active} alarm={emergencyStop} />

      <InstrumentPanel
        position={[1.4, 0, 4.9]}
        title={benchmark.title}
        code={benchmark.tag}
        instruments={benchmark.instruments}
        values={values}
        accent={accent}
        emergency={emergencyStop}
      />

      {/* Thickener to pump */}
      <IndustrialPipe
        points={[
          [-5.6, 0.9, -0.55],
          [-5.0, 0.7, 0.2],
          [-4.7, 0.75, 0.95],
        ]}
        radius={0.12}
        color="#6E5B4F"
        flowColor="#C97A4B"
        active={active}
        speed={speed}
      />
      {/* Pump discharge to neutraliser */}
      <IndustrialPipe
        points={[
          [-3.55, 0.95, 1.0],
          [-2.9, 1.5, 0.8],
          [-2.35, 1.9, 0.35],
        ]}
        radius={0.1}
        color="#7E8A93"
        flowColor="#C99A3B"
        active={active}
        speed={speed}
      />
      {/* Neutraliser to filter press */}
      <IndustrialPipe
        points={[
          [-0.3, 1.7, 0.15],
          [0.5, 1.5, -0.3],
          [1.0, 1.2, -0.55],
        ]}
        radius={0.1}
        color="#83909A"
        flowColor="#8ED9A6"
        active={active}
        speed={speed}
      />
      {/* Filter cake to conditioning mixer */}
      <IndustrialPipe
        points={[
          [2.3, 1.5, -0.1],
          [2.7, 1.7, 1.0],
          [2.5, 1.9, 1.55],
        ]}
        radius={0.09}
        color="#8B979F"
        flowColor="#B36A4A"
        active={active}
        speed={speed}
      />
      {/* Conditioned product to kiln */}
      <IndustrialPipe
        points={[
          [3.2, 1.6, 2.1],
          [4.0, 1.5, 1.6],
          [4.7, 1.7, 0.9],
          [5.4, 2.0, 0.4],
        ]}
        radius={0.1}
        color="#7E8A93"
        flowColor="#D9A521"
        active={active}
        speed={speed}
      />
      {/* Acid dosing line */}
      <IndustrialPipe
        points={[
          [-3.6, 2.2, -1.4],
          [-2.7, 2.4, -0.8],
          [-1.9, 2.5, 0.0],
          [-1.4, 2.55, 0.35],
        ]}
        radius={0.055}
        color="#3D6A86"
        flowColor="#6FC0E8"
        active={active}
        speed={speed}
        supports={false}
      />
      {/* Kiln exhaust / dust duct */}
      <IndustrialPipe
        points={[
          [5.6, 3.4, -0.2],
          [4.2, 3.7, -1.4],
          [1.0, 3.6, -3.7],
        ]}
        radius={0.15}
        color="#A7B2BA"
        flowColor="#8C979E"
        active={active}
        speed={speed}
        supports={false}
        insulated
      />
    </group>
  );
}

export default function AluminumScene() {
  return (
    <Canvas
      shadows
      camera={{ position: [0.5, 6.4, 15.4], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <IndustrialLighting accentColor="#C97A4B" />
      <AluminumRedMudPlant />
      <OrbitControls enablePan enableZoom enableDamping target={[0, 1.6, 0]} minDistance={5} maxDistance={30} maxPolarAngle={Math.PI / 2 - 0.05} />
    </Canvas>
  );
}
