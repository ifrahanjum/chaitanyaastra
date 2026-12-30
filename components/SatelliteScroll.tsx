'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CanvasSequence } from './CanvasSequence';

export const SatelliteScroll: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Non-overlapping scroll keyframes matching RPL (HeroScroll) & DART (DroneScroll)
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
    <div ref={containerRef} className="relative h-[260vh] bg-black">
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        {/* Render Canvas Image Sequence */}
        <CanvasSequence
          sequenceId="satellite-deployment"
          folderPath="/satellitesequencev2"
          frameCount={279}
          filePrefix="ezgif-frame-"
          fileExtension="webp"
          padDigits={3}
          scrollProgress={scrollYProgress}
          fallbackImageUrl="/img/dragon.webp"
        />

        {/* Ambient Dark Overlay to protect text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60 pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 90% 52% at 50% 50%, rgba(0,0,0,0.58) 0%, rgba(0,0,0,0.24) 58%, rgba(0,0,0,0) 100%)',
          }}
        />

        {/* 1. Header Overlay (Subsystem Title) */}
        <motion.div
          style={{
            opacity: titleOpacity,
            scale: titleScale,
            pointerEvents: titlePointerEvents,
            visibility: titleVisibility,
          }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-5 pt-[80px] pb-14 z-10"
        >
          <span className="text-[10px] sm:text-xs font-mono text-white tracking-[0.28em] sm:tracking-[0.4em] pl-[0.28em] sm:pl-[0.4em] uppercase mb-3 sm:mb-4 whitespace-nowrap">
            TEAM SATELLITE
          </span>
          <h1 className="text-[54px] sm:text-7xl md:text-8xl font-black tracking-[0.14em] sm:tracking-[0.18em] pl-[0.14em] sm:pl-[0.18em] uppercase text-white leading-none">
            SAT
          </h1>
          <p className="text-[10px] sm:text-xs md:text-sm font-mono text-white tracking-[0.18em] sm:tracking-[0.28em] pl-[0.18em] sm:pl-[0.28em] uppercase mt-3 sm:mt-5 max-w-[310px] sm:max-w-xl leading-relaxed [text-wrap:balance]">
            CanSat &amp; CubeSat Systems
          </p>
          <div className="absolute bottom-7 md:bottom-12 flex flex-col items-center font-mono text-[9px] sm:text-[10px] tracking-[0.25em] pl-[0.25em] text-white">
            <span>SCROLL TO EXPLORE</span>
          </div>
        </motion.div>

        {/* 2. Scroll Block 1: Strictly Left Margin */}
        <motion.div
          style={{ opacity: block1Opacity, y: block1Y, visibility: block1Visibility }}
          className="absolute left-5 md:left-12 top-1/2 -translate-y-1/2 w-[calc(100%-2.5rem)] max-w-[300px] md:max-w-[340px] flex flex-col items-start text-left pointer-events-none z-10"
        >
          <span className="text-[10px] font-mono text-white tracking-[0.28em] uppercase mb-2">IN-SPACe CANSAT FINALS</span>
          <h2 className="text-xl md:text-2xl font-bold tracking-wide text-white uppercase mb-3 leading-tight [text-wrap:balance]">
            LAUNCH COMPLETED
          </h2>
          <p className="text-xs md:text-sm text-white leading-relaxed text-left [text-wrap:pretty]">
            Team ASTRASAT cleared PDR, CDR, and FRR and successfully completed its CanSat launch, integrating payloads, onboard electronics, sensor fusion, recovery, and ground stations.
          </p>
        </motion.div>

        {/* 3. Scroll Block 2: Strictly Right Margin */}
        <motion.div
          style={{ opacity: block2Opacity, y: block2Y, visibility: block2Visibility }}
          className="absolute right-5 md:right-12 top-1/2 -translate-y-1/2 w-[calc(100%-2.5rem)] max-w-[300px] md:max-w-[340px] flex flex-col items-end text-right pointer-events-none z-10"
        >
          <span className="text-[10px] font-mono text-white tracking-[0.28em] uppercase mb-2">IGNITIA AEROFEST 2026</span>
          <h2 className="text-xl md:text-2xl font-bold tracking-wide text-white uppercase mb-3 leading-tight [text-wrap:balance]">
            1ST PLACE · KCG CANSAT
          </h2>
          <p className="text-xs md:text-sm text-white leading-relaxed text-right [text-wrap:pretty]">
            Won 1st Place with a modular multi-deck CanSat integrating LoRa telemetry, onboard data logging, BMP280 &amp; MPU6050 sensor fusion, and passive spill-hole parachute recovery.
          </p>
        </motion.div>
      </div>
    </div>
  );
};
