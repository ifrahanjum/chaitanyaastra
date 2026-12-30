import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SAT',
  description:
    'Team Satellite (ASTRASAT) at Chaitanya ASTRA: CanSat and CubeSat missions, avionics, telemetry, and recovery.',
};

export default function SatLayout({ children }: { children: React.ReactNode }) {
  return children;
}
