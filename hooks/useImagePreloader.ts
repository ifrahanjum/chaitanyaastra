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
const DECODE_TIMEOUT_MS = 2000;

function decodeWithTimeout(img: HTMLImageElement, timeoutMs: number): Promise<void> {
  if (!('decode' in img) || typeof img.decode !== 'function') {
    return Promise.resolve();
  }
  let timer: ReturnType<typeof setTimeout> | undefined;
  return Promise.race([
    img.decode().catch(() => {
      // Fall back to the already-loaded HTMLImageElement if GPU decode fails
    }),
    new Promise<void>((resolve) => {
      timer = setTimeout(resolve, timeoutMs);
    }),
  ]).finally(() => {
    if (timer !== undefined) clearTimeout(timer);
  });
}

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
      let settled = false;

      const advance = () => {
        if (!active || settled) return;
        settled = true;
        loadedCount++;
        reportProgress();
        loadNext();
      };

      const finishWithImage = async () => {
        if (!active || settled) return;
        await decodeWithTimeout(img, DECODE_TIMEOUT_MS);
        if (!active || settled) return;
        if (img.naturalWidth > 0) {
          loadedImages[idx] = img;
        }
        advance();
      };

      // Attach handlers BEFORE setting src so instant cache hits never miss onload
      img.onload = finishWithImage;
      img.onerror = advance;

      const frameStr = String(frameIndex).padStart(padDigits, '0');
      img.src = `${folderPath}/${filePrefix}${frameStr}.${fileExtension}`;

      if (img.complete && img.naturalWidth > 0) {
        void finishWithImage();
      }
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
        // Only abort genuinely in-flight downloads when switching wings or unmounting
        if (!img.complete) {
          img.removeAttribute('src');
        }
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
