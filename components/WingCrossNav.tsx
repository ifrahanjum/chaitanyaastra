import React from 'react';
import Link from 'next/link';
import { MoveUpRight } from 'lucide-react';

type WingId = 'rpl' | 'sat' | 'dart';

interface WingMeta {
  id: WingId;
  code: string;
  name: string;
  href: string;
}

const ALL_WINGS: WingMeta[] = [
  {
    id: 'rpl',
    code: 'RPL',
    name: 'Rocket Propulsion Laboratory',
    href: '/rpl',
  },
  {
    id: 'sat',
    code: 'SAT',
    name: 'Team Satellite',
    href: '/sat',
  },
  {
    id: 'dart',
    code: 'DART',
    name: 'Drones, Aeromodelling & Robotic Tech',
    href: '/dart',
  },
];

interface WingCrossNavProps {
  current: WingId;
}

export const WingCrossNav: React.FC<WingCrossNavProps> = ({ current }) => {
  const others = ALL_WINGS.filter((w) => w.id !== current);

  return (
    <div className="border-t border-white bg-black">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 py-16 sm:py-20">
        <div className="text-center mb-8 sm:mb-10">
          <div className="font-mono text-[11px] text-white tracking-[0.35em] uppercase mb-2">
            CONTINUE EXPLORING
          </div>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-white">
            Other Technical Wings
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {others.map((wing) => (
            <Link
              key={wing.id}
              href={wing.href}
              className="group border border-white bg-black p-6 sm:p-8 flex items-center justify-between gap-4 hover:bg-white hover:text-black transition-colors duration-200"
            >
              <div className="min-w-0 text-left">
                <div className="font-mono text-xs font-bold tracking-[0.25em] uppercase mb-1.5">
                  {wing.code}
                </div>
                <div className="text-sm sm:text-base font-bold uppercase tracking-wide leading-snug">
                  Explore {wing.name}
                </div>
              </div>
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-11 h-11 border border-current shrink-0"
              >
                <MoveUpRight className="w-5 h-5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
