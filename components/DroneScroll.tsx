'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CanvasSequence } from './CanvasSequence';

export const DroneScroll: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Non-overlapping scroll keyframes for crisp phase separation
  const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.16], [1, 1, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.16], [1, 0.96]);
  const titleVisibility = useTransform(titleOpacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));

  const block1Opacity = useTransform(scrollYProgress, [0.24, 0.32, 0.48, 0.56], [0, 1, 1, 0]);
  const block1Y = useTransform(scrollYProgress, [0.24, 0.32, 0.56], [40, 0, -40]);
  const block1Visibility = useTransform(block1Opacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));

  const block2Opacity = useTransform(scrollYProgress, [0.66, 0.74, 0.88, 0.96], [0, 1, 1, 0]);
  const block2Y = useTransform(scrollYProgress, [0.66, 0.74, 0.96], [40, 0, -40]);
  const block2Visibility = useTransform(block2Opacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));

  return (
    <div ref={containerRef} className="relative h-[260vh] bg-white">
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <CanvasSequence
          sequenceId="drone-landing"
          folderPath="/dronesequence"
          frameCount={108}
          filePrefix="ezgif-frame-"
          fileExtension="webp"
          padDigits={3}
          scrollProgress={scrollYProgress}
          fallbackImageUrl="/img/falcon-heavy.webp"
        />

        {/* Landing title DART: Pure Black on white sequence */}
        <motion.div
          style={{ opacity: titleOpacity, scale: titleScale, visibility: titleVisibility }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-5 pt-[80px] pb-14 pointer-events-none z-10"
        >
          <span className="text-[9px] sm:text-xs md:text-sm font-mono text-black tracking-[0.16em] sm:tracking-[0.35em] pl-[0.16em] sm:pl-[0.35em] uppercase mb-3 sm:mb-4 max-w-[330px] sm:max-w-none leading-relaxed [text-wrap:balance]">
            DRONES, AEROMODELLING &amp; ROBOTIC TECH
          </span>
          <h1 className="text-[54px] sm:text-7xl md:text-9xl font-black tracking-[0.14em] sm:tracking-[0.18em] pl-[0.14em] sm:pl-[0.18em] uppercase text-black leading-none">
            DART
          </h1>
          <div className="absolute bottom-7 md:bottom-12 flex flex-col items-center font-mono text-[9px] sm:text-[10px] tracking-[0.25em] pl-[0.25em] text-black">
            <span>SCROLL TO EXPLORE</span>
          </div>
        </motion.div>

        {/* Drones & Rovers Block: Strictly Left Margin, Pure Black */}
        <motion.div
          style={{ opacity: block1Opacity, y: block1Y, visibility: block1Visibility }}
          className="absolute left-5 md:left-12 top-1/2 -translate-y-1/2 w-[calc(100%-2.5rem)] max-w-[300px] md:max-w-[340px] flex flex-col items-start text-left pointer-events-none z-10"
        >
          <span className="text-[10px] font-mono text-black tracking-[0.28em] uppercase mb-2">
            TEAM DART · VAYU &amp; VEDA
          </span>
          <h2 className="text-xl md:text-2xl font-bold tracking-wide text-black uppercase mb-3 leading-tight [text-wrap:balance]">
            DUAL-DRONE &amp; ROVERS
          </h2>
          <p className="text-xs md:text-sm text-black leading-relaxed text-left [text-wrap:pretty]">
            Team DART built VAYU (VTOL autonomous scouting drone) and VEDA (autonomous aid-delivery drone) for disaster response, alongside ground rovers for navigation and robotics challenges.
          </p>
        </motion.div>

        {/* Achievement Block: Strictly Right Margin, Pure Black */}
        <motion.div
          style={{ opacity: block2Opacity, y: block2Y, visibility: block2Visibility }}
          className="absolute right-5 md:right-12 top-1/2 -translate-y-1/2 w-[calc(100%-2.5rem)] max-w-[300px] md:max-w-[340px] flex flex-col items-end text-right pointer-events-none z-10"
        >
          <span className="text-[10px] font-mono text-black tracking-[0.28em] uppercase mb-2">
            NIDAR 2025–26 GOLD
          </span>
          <h2 className="text-xl md:text-2xl font-bold tracking-wide text-black uppercase mb-3 leading-tight [text-wrap:balance]">
            TOP 10 · ₹2.1L PRIZES
          </h2>
          <p className="text-xs md:text-sm text-black leading-relaxed text-right [text-wrap:pretty]">
            Won Gold for Outstanding Business Strategy in Disaster Management among 600+ teams nationwide, earning ₹60,000 cash plus ₹1.5 lakh in PDRL indigenous flight controllers.
          </p>
        </motion.div>
      </div>
    </div>
  );
};
