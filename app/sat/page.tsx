'use client';

import React from 'react';
import { SatelliteScroll } from '@/components/SatelliteScroll';
import { SubsystemStack } from '@/components/SubsystemStack';
import { WingCrossNav } from '@/components/WingCrossNav';

const satSubsystems = [
  {
    tag: 'TEAM ASTRASAT · MISSION',
    title: 'CanSat & CubeSat',
    description:
      'Modular multi-deck CanSat and CubeSat systems built for real-time flight data, stable descent, and safe recovery, completing launch at IN-SPACe finals.',
  },
  {
    tag: 'DOMAIN · AVIONICS',
    title: 'Avionics & Telemetry',
    description:
      'Integrates LoRa-based telemetry, onboard data logging, BMP280 and MPU6050 sensor fusion, power systems, and ground stations.',
  },
  {
    tag: 'DOMAIN · RECOVERY',
    title: 'Recovery & GN&C',
    description:
      'Passive spill-hole parachute recovery paired with Guidance, Navigation & Control to track position, orientation, and safe descent.',
  },
];

export default function SatPage() {
  return (
    <div>
      {/* Cinematic Satellite Scroll Sequence */}
      <SatelliteScroll />

      <SubsystemStack eyebrow="TEAM SATELLITE DOMAINS" heading="Satellite Disciplines" items={satSubsystems} />
      <WingCrossNav current="sat" />
    </div>
  );
}
