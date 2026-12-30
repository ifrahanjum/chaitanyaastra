'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface StatsCounterProps {
  target: number;
  duration?: number;
  label: string;
  suffix?: string;
}

export const StatsCounter: React.FC<StatsCounterProps> = ({
  target,
  duration = 2.0,
  label,
  suffix = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let active = true;
    let startTime: number | null = null;
    const durationMs = prefersReducedMotion ? 0 : Math.max(duration, 0) * 1000;

    const animateCount = (timestamp: number) => {
      if (!active) return;
      if (durationMs === 0) {
        setCount(target);
        return;
      }

      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / durationMs, 1);

      // Easing curve (easeOutExpo)
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      setCount(Math.floor(easeProgress * target));

      if (progress < 1) {
        rafId = requestAnimationFrame(animateCount);
      } else {
        setCount(target);
      }
    };

    rafId = requestAnimationFrame(animateCount);

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
    };
  }, [isInView, target, duration]);

  return (
    <div ref={ref}>
      <span className="counter">
        {count}
        {suffix}
      </span>
      <h4>{label}</h4>
    </div>
  );
};
