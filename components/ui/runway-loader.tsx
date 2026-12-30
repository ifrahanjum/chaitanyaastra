'use client';

import { motion, AnimatePresence } from 'framer-motion';

function Airplane() {
  return (
    <svg
      className="w-[56px] sm:w-[76px] h-auto"
      viewBox="-2 -1 76 48"
      fill="none"
      aria-hidden="true"
    >
      {/* Swept delta main wings: sharp faceted polygons with black edge for contrast over white fill */}
      <polygon
        points="50,20 19,2 13,2 21,20"
        fill="#ffffff"
        stroke="#000000"
        strokeWidth="1.25"
        strokeLinejoin="miter"
      />
      <polygon
        points="50,26 19,44 13,44 21,26"
        fill="#ffffff"
        stroke="#000000"
        strokeWidth="1.25"
        strokeLinejoin="miter"
      />

      {/* Angular horizontal tail stabilizers */}
      <polygon
        points="15,20 4,11 1,11 6,21"
        fill="#ffffff"
        stroke="#000000"
        strokeWidth="1.25"
        strokeLinejoin="miter"
      />
      <polygon
        points="15,26 4,35 1,35 6,25"
        fill="#ffffff"
        stroke="#000000"
        strokeWidth="1.25"
        strokeLinejoin="miter"
      />

      {/* Chined stealth fuselage with razor nose */}
      <polygon
        points="71,23 53,18 14,19.5 6,21 6,25 14,26.5 53,28"
        fill="#ffffff"
        stroke="#000000"
        strokeWidth="1.25"
        strokeLinejoin="miter"
      />

      {/* Faceted cockpit canopy */}
      <polygon points="62,23 56,21.2 47,21.8 47,24.2 56,24.8" fill="#000000" />

      {/* Center dorsal seam line */}
      <line x1="46" y1="23" x2="8" y2="23" stroke="#000000" strokeWidth="1" />
    </svg>
  );
}

export interface RunwayLoaderProps {
  /** Real loading progress from 0 to 100. */
  progress: number;
}

const WALL_PCT = 91;

export default function RunwayLoader({ progress }: RunwayLoaderProps) {
  const clamped = Math.min(100, Math.max(0, progress));
  const planePct = Math.min(clamped, WALL_PCT);
  const isTakeoff = clamped >= WALL_PCT;

  const statusLabel = isTakeoff
    ? 'Taking off!'
    : clamped > 60
      ? 'Cleared for takeoff'
      : 'Preparing for takeoff';

  return (
    <div className="flex h-full w-full items-center justify-center bg-black">
      <div className="flex w-full max-w-[440px] flex-col items-center gap-4 px-4 sm:gap-6 sm:px-6">
        <div
          className="relative h-11 w-full overflow-visible border border-white sm:h-14"
          style={{ background: '#000000' }}
        >
          <div
            className="pointer-events-none absolute top-1/2 -translate-y-px"
            style={{
              left: 18,
              right: 18,
              height: 2,
              backgroundImage:
                'repeating-linear-gradient(to right, #ffffff 0, #ffffff 10px, transparent 10px, transparent 24px)',
            }}
          />

          <div
            className="absolute inset-y-0 left-0 transition-[width] duration-200 ease-out"
            style={{
              width: `${clamped}%`,
              background: '#ffffff',
            }}
          />

          {!isTakeoff && clamped > 30 && (
            <div
              className="pointer-events-none absolute top-1/2 -translate-y-1/2"
              style={{
                right: `calc(${100 - planePct}% + 26px)`,
                width: Math.min(((clamped - 30) / 70) * 56, 56),
                height: 16,
                background: '#ffffff',
              }}
            />
          )}

          <AnimatePresence>
            <div
              className="pointer-events-none absolute top-1/2 z-20 transition-[left] duration-200 ease-out"
              style={{
                left: `${planePct}%`,
                transform: 'translateX(-50%) translateY(-50%)',
              }}
            >
              {!isTakeoff ? (
                <Airplane />
              ) : (
                <motion.div
                  initial={{ opacity: 1, x: 0, scale: 1 }}
                  animate={{ opacity: 0, x: 120, scale: 1.8 }}
                  transition={{ duration: 0.7, ease: 'easeIn' }}
                >
                  <Airplane />
                </motion.div>
              )}
            </div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col items-center gap-1">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold tabular-nums text-white sm:text-[28px]">
              {Math.round(clamped)}
            </span>
            <span className="text-sm font-semibold text-white sm:text-base">
              %
            </span>
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-white sm:text-[11px]">
            {statusLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
