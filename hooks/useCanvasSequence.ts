import { useEffect, useRef } from 'react';
import { MotionValue } from 'framer-motion';

export function useCanvasSequence(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  images: HTMLImageElement[],
  scrollProgress: number | MotionValue<number>,
  lerpAmount = 0.28
) {
  const currentProgressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Snap progress when image sequence swaps (e.g., switching wings) so old frames never flash
    const initialProgress = Math.min(
      1,
      Math.max(0, typeof scrollProgress === 'number' ? scrollProgress : scrollProgress.get())
    );
    targetProgressRef.current = initialProgress;
    currentProgressRef.current = initialProgress;

    const render = () => {
      // Lerp current progress to target progress, snapping when very close so endpoints are exact
      const diff = targetProgressRef.current - currentProgressRef.current;
      if (Math.abs(diff) <= 0.0001) {
        currentProgressRef.current = targetProgressRef.current;
      } else {
        currentProgressRef.current += diff * lerpAmount;
      }

      const clampedProgress = Math.min(1, Math.max(0, currentProgressRef.current));
      const frameIndex = Math.min(
        images.length - 1,
        Math.max(0, Math.round(clampedProgress * (images.length - 1)))
      );

      const img = images[frameIndex];
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (img && img.complete && width > 0 && height > 0) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetWidth = Math.round(width * dpr);
        const targetHeight = Math.round(height * dpr);

        if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
          canvas.width = targetWidth;
          canvas.height = targetHeight;
        }

        ctx.resetTransform();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, width, height);

        const imgWidth = img.naturalWidth || img.width;
        const imgHeight = img.naturalHeight || img.height;
        if (imgWidth > 0 && imgHeight > 0) {
          const imgRatio = imgWidth / imgHeight;
          const canvasRatio = width / height;

          let drawWidth = width;
          let drawHeight = height;
          let x = 0;
          let y = 0;

          if (canvasRatio > imgRatio) {
            drawHeight = width / imgRatio;
            y = (height - drawHeight) / 2;
          } else {
            drawWidth = height * imgRatio;
            x = (width - drawWidth) / 2;
          }

          ctx.drawImage(img, x, y, drawWidth, drawHeight);
        }
      }

      // Continue animating until we have reached the target
      if (Math.abs(targetProgressRef.current - currentProgressRef.current) > 0.0001) {
        animationFrameId.current = requestAnimationFrame(render);
      } else {
        animationFrameId.current = null;
      }
    };

    // Subscriptions helper to trigger animation
    const triggerAnimation = (newTarget: number) => {
      targetProgressRef.current = Math.min(1, Math.max(0, newTarget));
      if (animationFrameId.current === null) {
        animationFrameId.current = requestAnimationFrame(render);
      }
    };

    // Redraw cleanly if canvas container resizes
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            if (animationFrameId.current === null) {
              animationFrameId.current = requestAnimationFrame(render);
            }
          })
        : null;
    resizeObserver?.observe(canvas);

    // Bind to scroll progress updates
    let unsubscribe: (() => void) | null = null;
    if (typeof scrollProgress === 'number') {
      triggerAnimation(scrollProgress);
    } else {
      // Subscribe to the Framer Motion MotionValue
      unsubscribe = scrollProgress.on('change', (latestVal) => {
        triggerAnimation(latestVal);
      });
      // Draw initial frame
      triggerAnimation(scrollProgress.get());
    }

    return () => {
      if (unsubscribe) unsubscribe();
      resizeObserver?.disconnect();
      if (animationFrameId.current !== null) {
        cancelAnimationFrame(animationFrameId.current);
        animationFrameId.current = null;
      }
    };
  }, [images, scrollProgress, lerpAmount, canvasRef]);
}
