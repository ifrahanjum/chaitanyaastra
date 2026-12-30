'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface SplineDroneProps {
  title?: string;
  subtitle?: string;
  parallax?: boolean;
}

export const SplineDrone: React.FC<SplineDroneProps> = ({
  title,
  subtitle,
  parallax = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsCompact(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const maxScale = prefersReducedMotion || !parallax ? 1 : isCompact ? 1.25 : 1.85;
  const maxY = prefersReducedMotion || !parallax ? '0%' : isCompact ? '4%' : '8%';

  const scale = useTransform(scrollYProgress, [0, 1], [1, maxScale]);
  const y = useTransform(scrollYProgress, [0, 1], ['0%', maxY]);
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

  const stage = (
    <motion.div
      style={{ scale, y, opacity }}
      className="w-full aspect-[16/10] max-h-[70svh] md:aspect-auto md:max-h-none md:h-full origin-center will-change-transform bg-black"
    >
      <iframe
        ref={iframeRef}
        src="/spline/drone.html"
        sandbox="allow-scripts"
        referrerPolicy="strict-origin-when-cross-origin"
        width="100%"
        height="100%"
        title="Spline 3D Drone Intro"
        className="border-0 block w-full h-full pointer-events-none md:pointer-events-auto"
        style={{ backgroundColor: '#000000' }}
      />
    </motion.div>
  );

  if (parallax) {
    return (
      <div ref={containerRef} className="relative w-full h-[145vh] md:h-[220vh] bg-black">
        <section className="sticky top-0 w-full h-[100svh] bg-black overflow-hidden flex items-center justify-center pt-[80px] md:pt-0">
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
      className="relative w-full h-[100svh] bg-black overflow-hidden flex items-center justify-center pt-[80px] md:pt-0"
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
