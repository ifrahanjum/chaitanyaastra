'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

export const LenisProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    // Initialize Lenis smooth scroll with live scrollHeight checks so wheel scrolling never hits a stale limit
    const lenis = new Lenis({
      duration: 0.55,
      easing: (t) => 1 - Math.pow(1 - t, 3), // crisp easeOutCubic
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.6,
      touchMultiplier: 1.5,
      infinite: false,
      naiveDimensions: true,
    });

    lenisRef.current = lenis;

    // Keep Lenis paused whenever a modal or mobile drawer locks scrolling via body.stop-scrolling
    const syncScrollLock = () => {
      if (document.body.classList.contains('stop-scrolling')) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    syncScrollLock();

    const bodyObserver = new MutationObserver(syncScrollLock);
    bodyObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ['class'],
    });

    // Connect Lenis RAF loop
    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Cleanup
    return () => {
      bodyObserver.disconnect();
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Re-measure scroll bounds after Next.js client-side route transitions
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    const rafId = requestAnimationFrame(() => {
      lenis.resize();
    });
    return () => cancelAnimationFrame(rafId);
  }, [pathname]);

  return <>{children}</>;
};
