import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DART',
  description:
    'Team DART (Drones, Aeromodelling & Robotic Tech) at Chaitanya ASTRA: VAYU, VEDA, rovers, and GN&C.',
};

export default function DartLayout({ children }: { children: React.ReactNode }) {
  return children;
}
