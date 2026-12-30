import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'RPL',
  description:
    'Rocket Propulsion Laboratory at Chaitanya ASTRA: structures, propulsion, avionics, and Project ARKA.',
};

export default function RplLayout({ children }: { children: React.ReactNode }) {
  return children;
}
