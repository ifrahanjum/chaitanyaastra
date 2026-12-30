import { useEffect, useState } from 'react';

interface PreloadOptions {
  frameCount: number;
  sequenceId: string;
  folderPath: string; // e.g. '/satellitesequencev2'
  filePrefix?: string;  // e.g. 'ezgif-frame-'
  fileExtension?: string; // e.g. 'jpg'
  padDigits?: number;   // e.g. 3 for ezgif-frame-001.jpg
  retryKey?: number;
}

const sequenceCache: Record<string, HTMLImageElement[]> = {};
const MAX_CONCURRENT_PRELOADS = 8;

export function useImagePreloader(options: PreloadOptions) {
  const {
    frameCount,
    sequenceId,
    folderPath,
    filePrefix = 'ezgif-frame-',
    fileExtension = 'jpg',
    padDigits = 3,
    retryKey = 0,
  } = options;

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const step = isMobile ? 2 : 1; // Skip alternate frames on mobile
  const cacheKey = `${sequenceId}|${folderPath}|${filePrefix}|${fileExtension}|${padDigits}|${frameCount}|${step}`;
  const cachedImages = sequenceCache[cacheKey];

  const [state, setState] = useState<{
    key: string;
    images: HTMLImageElement[];
    progress: number;
    loaded: boolean;
  }>(() =>
    cachedImages
      ? { key: cacheKey, images: cachedImages, progress: 1, loaded: true }
      : { key: cacheKey, images: [], progress: 0, loaded: false }
  );

  useEffect(() => {
    // Cache hits are returned directly during render below; no synchronous setState needed
    if (sequenceCache[cacheKey]) {
      return;
    }

    let active = true;
    let loadedCount = 0;
    let lastReportedPercent = -1;
    let nextCursor = 0;
    const loadedImages: (HTMLImageElement | undefined)[] = [];
    const createdImages: HTMLImageElement[] = [];

    const actualFrames: number[] = [];

    for (let i = 1; i <= frameCount; i += step) {
      actualFrames.push(i);
    }
    const targetCount = actualFrames.length;

    const reportProgress = () => {
      if (!active) return;
      const ratio = loadedCount / targetCount;
      const rounded = Math.round(ratio * 100);
      if (loadedCount === targetCount) {
        const denseImages = loadedImages.filter(
          (image): image is HTMLImageElement => Boolean(image)
        );
        // Never poison the cache with an empty array when all frames fail (e.g., transient offline state)
        if (denseImages.length > 0) {
          sequenceCache[cacheKey] = denseImages;
        }
        setState({
          key: cacheKey,
          images: denseImages,
          progress: 1,
          loaded: true,
        });
        return;
      }

      // Throttle React re-renders to whole-percentage steps (max 100 updates)
      if (rounded !== lastReportedPercent) {
        lastReportedPercent = rounded;
        setState({
          key: cacheKey,
          images: [],
          progress: ratio,
          loaded: false,
        });
      }
    };

    if (targetCount === 0) {
      queueMicrotask(() => {
        if (!active) return;
        setState({ key: cacheKey, images: [], progress: 1, loaded: true });
      });
      return () => {
        active = false;
      };
    }

    const loadNext = () => {
      if (!active) return;
      const idx = nextCursor++;
      if (idx >= targetCount) return;

      const frameIndex = actualFrames[idx];
      const img = new Image();
      createdImages.push(img);
      const frameStr = String(frameIndex).padStart(padDigits, '0');
      img.src = `${folderPath}/${filePrefix}${frameStr}.${fileExtension}`;

      const advance = () => {
        loadedCount++;
        reportProgress();
        loadNext();
      };

      img.onload = async () => {
        if (!active) return;

        // Decode off-thread on GPU if supported
        try {
          if ('decode' in img) {
            await img.decode();
          }
        } catch (e) {
          console.warn(`GPU decode skipped for frame ${frameIndex}:`, e);
        }

        if (!active) return;
        loadedImages[idx] = img;
        advance();
      };

      img.onerror = () => {
        if (!active) return;
        advance();
      };
    };

    const workers = Math.min(MAX_CONCURRENT_PRELOADS, targetCount);
    for (let i = 0; i < workers; i++) {
      loadNext();
    }

    return () => {
      active = false;
      createdImages.forEach((img) => {
        img.onload = null;
        img.onerror = null;
        // Abort in-flight downloads when switching wings or unmounting
        img.removeAttribute('src');
      });
    };
  }, [cacheKey, frameCount, folderPath, filePrefix, fileExtension, padDigits, step, retryKey]);

  if (cachedImages) {
    return { images: cachedImages, progress: 1, loaded: true };
  }

  if (state.key !== cacheKey) {
    return { images: [], progress: 0, loaded: false };
  }

  return { images: state.images, progress: state.progress, loaded: state.loaded };
}
