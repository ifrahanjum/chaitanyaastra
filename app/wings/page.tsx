import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Wings',
  description:
    'Explore Chaitanya ASTRA technical wings: RPL (Rocket Propulsion Laboratory), Team Satellite (ASTRASAT), and Team DART.',
};

const wings = [
  {
    code: 'RPL',
    name: 'Rocket Propulsion Laboratory',
    href: '/rpl',
    description:
      'Designs and launches model rockets through the full cycle (design, build, and flight-ready testing), advancing Project ARKA to the launch pad at the IN-SPACe Narayani Rocketry Cup 2026.',
  },
  {
    code: 'SAT',
    name: 'Team Satellite',
    href: '/sat',
    description:
      'Team ASTRASAT builds CanSat and CubeSat systems for real missions, completing its IN-SPACe CanSat launch and winning 1st Place at Ignitia Aerofest 2026.',
  },
  {
    code: 'DART',
    name: 'Drones, Aeromodelling & Robotic Tech',
    href: '/dart',
    description:
      'Builds autonomous drones (VAYU & VEDA) and rovers for disaster management and robotics challenges, winning Gold at NIDAR 2025–26 (Top 10 among 600+ teams).',
  },
];

export default function WingsPage() {
  return (
    <div className="bg-black min-h-screen">
      <div className="max-w-5xl mx-auto px-6 pt-32 pb-20">
        <div className="text-center mb-12">
          <div className="font-mono text-[11px] text-white tracking-[0.4em] uppercase mb-2">
            CHAITANYA ASTRA
          </div>
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-wider text-white">
            Technical Wings
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {wings.map((team) => (
            <div
              key={team.code}
              className="border border-white bg-black p-6 flex flex-col items-start text-left"
            >
              <div className="inline-flex items-center justify-center px-3 py-1.5 border border-white bg-black text-white font-mono text-xs font-bold tracking-[0.2em] mb-4">
                {team.code}
              </div>
              <h2 className="text-base font-bold uppercase tracking-wide text-white mb-2">
                {team.name}
              </h2>
              <p className="text-xs md:text-sm text-white leading-relaxed mb-6 flex-grow [text-wrap:pretty]">
                {team.description}
              </p>
              <Link
                href={team.href}
                className="btn btn-sm"
              >
                <div className="hover" />
                <span>Explore {team.code}</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
