'use client';

import React, { useRef, useMemo, useState } from 'react';
import { MotionValue } from 'framer-motion';
import { useImagePreloader } from '@/hooks/useImagePreloader';
import { useCanvasSequence } from '@/hooks/useCanvasSequence';
import RunwayLoader from '@/components/ui/runway-loader';

interface CanvasSequenceProps {
  sequenceId: string;
  folderPath: string;
  frameCount: number;
  filePrefix?: string;
  fileExtension?: string;
  padDigits?: number;
  scrollProgress: number | MotionValue<number>;
  className?: string;
  fallbackImageUrl?: string;
}

export const CanvasSequence: React.FC<CanvasSequenceProps> = ({
  sequenceId,
  folderPath,
  frameCount,
  filePrefix = 'ezgif-frame-',
  fileExtension = 'jpg',
  padDigits = 3,
  scrollProgress,
  className = '',
  fallbackImageUrl = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [retryKey, setRetryKey] = useState(0);

  const options = useMemo(
    () => ({
      frameCount,
      sequenceId,
      folderPath,
      filePrefix,
      fileExtension,
      padDigits,
      retryKey,
    }),
    [frameCount, sequenceId, folderPath, filePrefix, fileExtension, padDigits, retryKey]
  );

  const { images, progress, loaded } = useImagePreloader(options);

  useCanvasSequence(canvasRef, images, scrollProgress);

  const percent = Math.round(progress * 100);
  const hasFrames = loaded && images.length > 0;
  const failedToLoad = loaded && images.length === 0;

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-cover bg-center ${className}`}
      style={{
        backgroundImage: fallbackImageUrl && !hasFrames ? `url("${fallbackImageUrl}")` : 'none',
      }}
    >
      {!loaded && (
        <div
          role="progressbar"
          aria-label="Loading animation frames"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          className="absolute inset-0 z-50 transition-opacity duration-700"
        >
          <RunwayLoader progress={percent} />
        </div>
      )}

      {failedToLoad && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 border border-white bg-black px-4 py-2 text-white">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
            Animation unavailable
          </span>
          <button
            type="button"
            onClick={() => setRetryKey((k) => k + 1)}
            className="border border-white bg-white text-black px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] cursor-pointer hover:bg-black hover:text-white transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      <canvas
        ref={canvasRef}
        role="img"
        aria-label={sequenceId.replace(/-/g, ' ')}
        className={`w-full h-full block transition-opacity duration-500 ${hasFrames ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
};
