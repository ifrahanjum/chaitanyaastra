'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CanvasSequence } from './CanvasSequence';

interface HeroScrollProps {
  sequenceId?: string;
  folderPath?: string;
  frameCount?: number;
  fallbackImageUrl?: string;
  tone?: 'dark' | 'light';
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  scrollHint?: string;
  block1Label?: string;
  block1Title?: string;
  block1Body?: string;
  block2Label?: string;
  block2Title?: string;
  block2Body?: string;
  heroSlot?: React.ReactNode;
}

export const HeroScroll: React.FC<HeroScrollProps> = ({
  sequenceId = 'hero-rocket-launch',
  folderPath = '/homesequence',
  frameCount = 263,
  fallbackImageUrl = '/img/section-a.webp',
  tone = 'dark',
  eyebrow = 'CHAITANYA ASTRA · CBIT · EST. 2022',
  title = 'ASTRA',
  subtitle = 'Aerospace Technologies and Research Applications',
  scrollHint = 'SCROLL TO EXPLORE',
  block1Label = 'OUR MISSION',
  block1Title = 'BUILD FOR SPACE',
  block1Body = 'To turn students into innovators by building real aerospace systems (rockets, satellites, and drones that actually fly) and give students a hands-on path from classroom theory to hardware that leaves the ground.',
  block2Label = 'OUR VISION',
  block2Title = 'NEXT-GEN LAUNCHPAD',
  block2Body = "To become the team every young engineer wants to build with, and to be the launchpad where India's next generation of aerospace engineers takes off.",
  heroSlot,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isLight = tone === 'light';
  const textColor = isLight ? 'text-black' : 'text-white';
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Non-overlapping scroll keyframes for crisp phase separation
  const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.16], [1, 1, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.16], [1, 0.96]);
  const titlePointerEvents = useTransform(scrollYProgress, (v) => (v > 0.14 ? 'none' : 'auto'));
  const titleVisibility = useTransform(titleOpacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));

  const block1Opacity = useTransform(scrollYProgress, [0.24, 0.32, 0.48, 0.56], [0, 1, 1, 0]);
  const block1Y = useTransform(scrollYProgress, [0.24, 0.32, 0.56], [40, 0, -40]);
  const block1Visibility = useTransform(block1Opacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));

  const block2Opacity = useTransform(scrollYProgress, [0.66, 0.74, 0.88, 0.96], [0, 1, 1, 0]);
  const block2Y = useTransform(scrollYProgress, [0.66, 0.74, 0.96], [40, 0, -40]);
  const block2Visibility = useTransform(block2Opacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));

  return (
    <div ref={containerRef} className={isLight ? 'relative h-[260vh] bg-white' : 'relative h-[260vh] bg-black'}>
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        {/* Render Canvas Image Sequence */}
        <CanvasSequence
          sequenceId={sequenceId}
          folderPath={folderPath}
          frameCount={frameCount}
          filePrefix="ezgif-frame-"
          fileExtension="webp"
          padDigits={3}
          scrollProgress={scrollYProgress}
          fallbackImageUrl={fallbackImageUrl}
        />

        {/* Ambient scrim only on dark sequences so white typography stays legible over bright plumes/fuselage */}
        {!isLight && (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50 pointer-events-none" />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 90% 52% at 50% 50%, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.28) 58%, rgba(0,0,0,0) 100%)',
              }}
            />
          </>
        )}

        {/* 1. Landing Introduction */}
        <motion.div 
          style={{
            opacity: titleOpacity,
            scale: titleScale,
            pointerEvents: titlePointerEvents,
            visibility: titleVisibility,
          }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-5 pt-[80px] pb-14 z-10"
        >
          <div className={`text-[9px] sm:text-xs md:text-sm font-mono ${textColor} tracking-[0.2em] sm:tracking-[0.35em] pl-[0.2em] sm:pl-[0.35em] uppercase mb-3 sm:mb-4 whitespace-nowrap`}>
            {eyebrow}
          </div>
          <h1 className={`text-[54px] sm:text-7xl md:text-9xl font-black tracking-[0.14em] sm:tracking-[0.18em] pl-[0.14em] sm:pl-[0.18em] uppercase ${textColor} leading-none`}>
            {title}
          </h1>
          <div className={`text-[10px] sm:text-xs md:text-sm font-mono ${textColor} tracking-[0.16em] sm:tracking-[0.22em] pl-[0.16em] sm:pl-[0.22em] uppercase mt-3 sm:mt-5 max-w-[310px] sm:max-w-xl leading-relaxed [text-wrap:balance]`}>
            {subtitle}
          </div>

          {heroSlot}

          <div className={`absolute bottom-7 md:bottom-12 flex flex-col items-center font-mono text-[9px] sm:text-[10px] tracking-[0.25em] pl-[0.25em] ${textColor}`}>
            <span>{scrollHint}</span>
          </div>
        </motion.div>

        {/* 2. Scroll Block 1: Strictly Left Margin */}
        <motion.div 
          style={{ opacity: block1Opacity, y: block1Y, visibility: block1Visibility }}
          className="absolute left-5 md:left-12 top-1/2 -translate-y-1/2 w-[calc(100%-2.5rem)] max-w-[300px] md:max-w-[340px] flex flex-col items-start text-left pointer-events-none z-10"
        >
          <span className={`text-[10px] font-mono ${textColor} tracking-[0.28em] uppercase mb-2`}>{block1Label}</span>
          <h2 className={`text-xl md:text-2xl font-bold tracking-wide ${textColor} uppercase mb-3 leading-tight [text-wrap:balance]`}>
            {block1Title}
          </h2>
          <div className={`text-xs md:text-sm ${textColor} leading-relaxed text-left [text-wrap:pretty]`}>
            {block1Body}
          </div>
        </motion.div>

        {/* 3. Scroll Block 2: Strictly Right Margin */}
        <motion.div 
          style={{ opacity: block2Opacity, y: block2Y, visibility: block2Visibility }}
          className="absolute right-5 md:right-12 top-1/2 -translate-y-1/2 w-[calc(100%-2.5rem)] max-w-[300px] md:max-w-[340px] flex flex-col items-end text-right pointer-events-none z-10"
        >
          <span className={`text-[10px] font-mono ${textColor} tracking-[0.28em] uppercase mb-2`}>{block2Label}</span>
          <h2 className={`text-xl md:text-2xl font-bold tracking-wide ${textColor} uppercase mb-3 leading-tight [text-wrap:balance]`}>
            {block2Title}
          </h2>
          <div className={`text-xs md:text-sm ${textColor} leading-relaxed text-right [text-wrap:pretty]`}>
            {block2Body}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
