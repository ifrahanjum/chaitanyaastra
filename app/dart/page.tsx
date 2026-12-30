'use client';

import React from 'react';
import { DroneScroll } from '@/components/DroneScroll';
import { SubsystemStack } from '@/components/SubsystemStack';
import { WingCrossNav } from '@/components/WingCrossNav';

const dartSubsystems = [
  {
    tag: 'DOMAIN · VAYU (VTOL)',
    title: 'VAYU',
    description:
      'Autonomous VTOL reconnaissance and scouting drone built for rapid disaster-management assessment at NIDAR 2025–26.',
  },
  {
    tag: 'DOMAIN · VEDA (DELIVERY)',
    title: 'VEDA',
    description:
      'Autonomous aid-delivery drone paired with VAYU as part of Team ASTRA’s dual-drone disaster response system.',
  },
  {
    tag: 'DOMAIN · ROVERS & GN&C',
    title: 'Rovers & GN&C',
    description:
      'Ground robots and Guidance, Navigation & Control systems built for real-world challenges, including the ISRO Robotics Challenge (IROC) 2025.',
  },
];

export default function DartPage() {
  return (
    <div>
      {/* White Drone Canvas Sequence (Spline moved to /team) */}
      <DroneScroll />

      <SubsystemStack eyebrow="TEAM DART DOMAINS" heading="Drones, Aeromodelling & Robotics" items={dartSubsystems} />
      <WingCrossNav current="dart" />
    </div>
  );
}
