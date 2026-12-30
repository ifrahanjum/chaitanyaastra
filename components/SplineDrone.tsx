'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface SplineDroneProps {
  title?: string;
  subtitle?: string;
  parallax?: boolean;
}

// Spline camera is framed for a desktop landscape viewport (1280x720)
const DESKTOP_REF_WIDTH = 1280;
const DESKTOP_REF_HEIGHT = 720;

export const SplineDrone: React.FC<SplineDroneProps> = ({
  title,
  subtitle,
  parallax = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [viewportWidth, setViewportWidth] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const update = () => setViewportWidth(window.innerWidth);
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  const isScaledViewport = viewportWidth !== null && viewportWidth < 1024;
  // Inside the 1280x720 Spline scene, the "ASTRA" wordmark spans ~x=154..845 (center ~x=500, width ~691px)
  const fitScale = isScaledViewport
    ? Math.min(1, viewportWidth / 900)
    : 1;
  const scaledW = isScaledViewport ? Math.round(DESKTOP_REF_WIDTH * fitScale) : 0;
  const scaledH = isScaledViewport ? Math.round(DESKTOP_REF_HEIGHT * fitScale) : 0;
  const sceneCenterOffsetX = isScaledViewport ? Math.round(500 * fitScale) : 0;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion || !parallax ? [1, 1] : isScaledViewport ? [1, 1.15] : [1, 1.85]
  );
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion || !parallax ? ['0%', '0%'] : isScaledViewport ? ['0%', '3%'] : ['0%', '8%']
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.82, 1],
    prefersReducedMotion || !parallax ? [1, 1, 1] : [1, 1, 0]
  );

  // Listen for forwarded wheel events from the sandboxed Spline iframe to scroll the main page smoothly
  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.source !== iframeRef.current?.contentWindow) return;
      if (e.origin !== window.location.origin && e.origin !== 'null') return;
      if (!e.data || e.data.type !== 'wheel') return;

      let deltaY = Number(e.data.deltaY);
      let deltaX = Number(e.data.deltaX ?? 0);
      if (!Number.isFinite(deltaY) || !Number.isFinite(deltaX)) return;

      deltaY = Math.max(-500, Math.min(500, deltaY));
      deltaX = Math.max(-500, Math.min(500, deltaX));

      const wheelEvent = new WheelEvent('wheel', {
        deltaY,
        deltaX,
        bubbles: true,
        cancelable: true,
      });
      window.dispatchEvent(wheelEvent);
    };

    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  const iframeEl = (
    <iframe
      ref={iframeRef}
      src="/spline/drone.html"
      sandbox="allow-scripts"
      referrerPolicy="strict-origin-when-cross-origin"
      width={isScaledViewport ? DESKTOP_REF_WIDTH : '100%'}
      height={isScaledViewport ? DESKTOP_REF_HEIGHT : '100%'}
      title="Spline 3D Drone Intro"
      className="border-0 block pointer-events-none lg:pointer-events-auto"
      style={
        isScaledViewport
          ? {
              width: `${DESKTOP_REF_WIDTH}px`,
              height: `${DESKTOP_REF_HEIGHT}px`,
              transform: `scale(${fitScale})`,
              transformOrigin: '0 0',
              backgroundColor: '#000000',
              // Crush Spline's near-black (#0b0b0b) WebGL backdrop to pure #000000 with no box edge
              filter: 'brightness(0.92) contrast(1.22)',
            }
          : {
              width: '100%',
              height: '100%',
              backgroundColor: '#000000',
              filter: 'brightness(0.92) contrast(1.22)',
            }
      }
    />
  );

  const stage = isScaledViewport ? (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: `${scaledW}px`,
        height: `${scaledH}px`,
        marginLeft: `${-sceneCenterOffsetX}px`,
        marginTop: `${-scaledH / 2 + 40}px`,
        overflow: 'hidden',
        backgroundColor: '#000000',
      }}
    >
      <motion.div
        style={{ scale, y, opacity }}
        className="w-full h-full origin-center will-change-transform bg-black"
      >
        {iframeEl}
      </motion.div>
    </div>
  ) : (
    <motion.div
      style={{ scale, y, opacity }}
      className="w-full h-full origin-center will-change-transform bg-black"
    >
      {iframeEl}
    </motion.div>
  );

  if (parallax) {
    return (
      <div ref={containerRef} className="relative w-full h-[140vh] lg:h-[220vh] bg-black">
        <section className="sticky top-0 w-full h-[100svh] bg-black overflow-hidden">
          {stage}

          {(title || subtitle) && (
            <div className="section-inner-center pointer-events-none">
              {title && <h3>{title}</h3>}
              {subtitle && <p>{subtitle}</p>}
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[100svh] bg-black overflow-hidden"
    >
      {stage}

      {(title || subtitle) && (
        <div className="section-inner-center pointer-events-none">
          {title && <h3>{title}</h3>}
          {subtitle && <p>{subtitle}</p>}
        </div>
      )}
    </section>
  );
};
