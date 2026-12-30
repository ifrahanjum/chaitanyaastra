'use client';

import React from 'react';
import StackingCards, { StackingCardItem } from '@/components/ui/stacking-cards';

export interface SubsystemCardData {
  tag: string;
  title: string;
  description: string;
}

interface SubsystemStackProps {
  heading?: string;
  eyebrow?: string;
  items: SubsystemCardData[];
}

export const SubsystemStack: React.FC<SubsystemStackProps> = ({
  eyebrow = 'SUBSYSTEM ARCHITECTURE',
  heading = 'Core Disciplines',
  items,
}) => {
  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-6 pt-20 pb-24">
      <div className="text-center mb-14">
        <div className="text-xs font-mono text-white tracking-[0.4em] uppercase mb-3">
          {eyebrow}
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-wider uppercase text-white [text-wrap:balance]">
          {heading}
        </h2>
      </div>

      <StackingCards totalCards={items.length} scaleMultiplier={0.04} className="pb-20">
        {items.map((item, idx) => (
          <StackingCardItem key={item.title} index={idx}>
            <div className="rounded-none border border-white bg-black p-6 sm:p-8 md:p-12 min-h-[220px] flex flex-col justify-between">
              <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
                <span className="font-mono text-xs text-white tracking-[0.28em] uppercase">
                  {item.tag}
                </span>
                <span className="font-mono text-xs text-white tracking-[0.2em] tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
              </div>
              <div>
                <h3 className="text-2xl md:text-4xl font-bold uppercase tracking-wide text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-white leading-relaxed max-w-2xl [text-wrap:pretty]">
                  {item.description}
                </p>
              </div>
            </div>
          </StackingCardItem>
        ))}
      </StackingCards>
    </div>
  );
};
