'use client';

import React from 'react';
import { HeroScroll } from '@/components/HeroScroll';
import { SubsystemStack } from '@/components/SubsystemStack';
import { WingCrossNav } from '@/components/WingCrossNav';

const rplSubsystems = [
  {
    tag: 'RPL · SUBSYSTEM 01',
    title: 'Structures',
    description:
      'Airframe architecture, aerodynamic body design, structural integration, and mechanical recovery systems for safe flight and retrieval.',
  },
  {
    tag: 'RPL · SUBSYSTEM 02',
    title: 'Propulsion',
    description:
      'The systems that generate thrust, from rocket motors to the design and testing behind them.',
  },
  {
    tag: 'RPL · SUBSYSTEM 03',
    title: 'Avionics',
    description:
      'The electronics that keep a vehicle alive in flight: flight computers, sensors, and onboard control systems.',
  },
];

export default function RplPage() {
  return (
    <div>
      {/* Cinematic Rocket Launch Scroll Sequence (shared & cached with home page) */}
      <HeroScroll
        eyebrow="ROCKET PROPULSION LABORATORY"
        title="RPL"
        subtitle="Designs and launches rockets · Project ARKA"
        scrollHint="SCROLL TO EXPLORE"
        block1Label="IN-SPACe NARAYANI ROCKETRY CUP 2026"
        block1Title="PROJECT ARKA"
        block1Body="Cleared PDR, CDR, and FRR and reached the launch pad at Kushinagar with ARKA, featuring a custom mechanical ejection system for CanSat deployment, earning a Bengaluru Space Expo 2026 invite and praise from astronaut Shubhanshu Shukla."
        block2Label="FULL-CYCLE ENGINEERING"
        block2Title="DESIGN. BUILD. TEST."
        block2Body="Students take rockets through the full cycle (design, build, and flight-ready testing), turning classroom theory into real aerospace hardware that leaves the ground."
      />

      <SubsystemStack eyebrow="RPL DOMAINS" heading="Rocketry Disciplines" items={rplSubsystems} />
      <WingCrossNav current="rpl" />
    </div>
  );
}
