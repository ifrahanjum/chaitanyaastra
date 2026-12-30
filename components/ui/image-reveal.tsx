'use client';

import React, {
  useState,
  useRef,
  useCallback,
  useEffect,
  useSyncExternalStore,
} from 'react';
import Image from 'next/image';
import { MoveUpRight, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ImageRevealItem {
  id: string;
  title: string;
  subtitle?: string;
  tag?: string;
  bullets?: string[];
  src: string;
  alt: string;
}

const DESKTOP_HOVER_QUERY = '(min-width: 1024px) and (hover: hover)';

const subscribeDesktop = (callback: () => void) => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }
  const mq = window.matchMedia(DESKTOP_HOVER_QUERY);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
};

const getDesktopSnapshot = () =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia(DESKTOP_HOVER_QUERY).matches
    : false;

const getServerSnapshot = () => false;

const useIsDesktop = () =>
  useSyncExternalStore(subscribeDesktop, getDesktopSnapshot, getServerSnapshot);

export interface ImageRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  items: ImageRevealItem[];
  size?: 'default' | 'compact' | 'expanded';
}

const PREVIEW_WIDTH = 300;
const PREVIEW_HEIGHT = 200;
const VIEWPORT_MARGIN = 16;
const NAVBAR_SAFE_TOP = 96;

function clampPreviewPosition(rawX: number, rawY: number) {
  if (typeof window === 'undefined') {
    return { x: rawX, y: rawY };
  }
  const maxX = Math.max(VIEWPORT_MARGIN, window.innerWidth - PREVIEW_WIDTH - VIEWPORT_MARGIN);
  const maxY = Math.max(NAVBAR_SAFE_TOP, window.innerHeight - PREVIEW_HEIGHT - VIEWPORT_MARGIN);
  return {
    x: Math.min(maxX, Math.max(VIEWPORT_MARGIN, rawX)),
    y: Math.min(maxY, Math.max(NAVBAR_SAFE_TOP, rawY)),
  };
}

const ImageReveal = React.forwardRef<HTMLDivElement, ImageRevealProps>(
  ({ items, size = 'default', className, ...props }, ref) => {
    const isDesktop = useIsDesktop();
    const [activeItem, setActiveItem] = useState<ImageRevealItem | null>(null);
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [cursorPosition, setCursorPosition] = useState({ x: VIEWPORT_MARGIN, y: NAVBAR_SAFE_TOP });
    const [opacity, setOpacity] = useState(0);
    const [scale, setScale] = useState(0.92);

    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const rafRef = useRef<number | null>(null);
    const hasPointerRef = useRef(false);
    const targetRef = useRef({ x: VIEWPORT_MARGIN, y: NAVBAR_SAFE_TOP });
    const currentRef = useRef({ x: VIEWPORT_MARGIN, y: NAVBAR_SAFE_TOP });

    useEffect(() => {
      if (!isDesktop) return;

      const prefersReduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const onMouseMove = (e: MouseEvent) => {
        hasPointerRef.current = true;
        targetRef.current = { x: e.clientX, y: e.clientY };
        if (prefersReduced) {
          currentRef.current = { x: e.clientX, y: e.clientY };
          setCursorPosition({ x: e.clientX, y: e.clientY });
          return;
        }
        if (rafRef.current !== null) return;
        rafRef.current = requestAnimationFrame(() => {
          const ease = 0.22;
          const nextX = currentRef.current.x + (targetRef.current.x - currentRef.current.x) * ease;
          const nextY = currentRef.current.y + (targetRef.current.y - currentRef.current.y) * ease;
          currentRef.current = { x: nextX, y: nextY };
          setCursorPosition({ x: nextX, y: nextY });
          rafRef.current = null;
        });
      };

      window.addEventListener('mousemove', onMouseMove, { passive: true });
      return () => {
        window.removeEventListener('mousemove', onMouseMove);
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
      };
    }, [isDesktop]);

    useEffect(() => {
      return () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
      };
    }, []);

    const handleHover = useCallback(
      (item: ImageRevealItem) => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        if (activeItem?.id !== item.id) {
          setActiveItem(item);
          timeoutRef.current = setTimeout(() => {
            setOpacity(1);
            setScale(1);
          }, 30);
        } else {
          setOpacity(1);
          setScale(1);
        }
      },
      [activeItem?.id]
    );

    const handleFocus = useCallback(
      (item: ImageRevealItem, target: HTMLElement) => {
        if (!isDesktop) return;
        // Anchor preview neatly inside the viewport on keyboard focus (even if mouse has never moved)
        const rect = target.getBoundingClientRect();
        const anchorX = rect.right - PREVIEW_WIDTH - 88;
        const anchorY = rect.top + rect.height / 2;
        if (!hasPointerRef.current) {
          currentRef.current = { x: anchorX - 28, y: anchorY };
          targetRef.current = { x: anchorX - 28, y: anchorY };
          setCursorPosition({ x: anchorX - 28, y: anchorY });
        }
        handleHover(item);
      },
      [isDesktop, handleHover]
    );

    const handleLeave = useCallback(() => {
      setOpacity(0);
      setScale(0.92);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setActiveItem(null);
      }, 240);
    }, []);

    const handleBlur = useCallback(
      (e: React.FocusEvent<HTMLDivElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          handleLeave();
        }
      },
      [handleLeave]
    );

    const toggleExpand = useCallback((id: string) => {
      setExpandedId((prev) => (prev === id ? null : id));
    }, []);

    const sizePadding = {
      default: 'py-6 px-5 md:py-8 md:px-8',
      compact: 'py-4 px-4 md:py-6 md:px-6',
      expanded: 'py-8 px-6 md:py-10 md:px-10',
    }[size];

    const titleSize = {
      default: 'text-xl sm:text-2xl md:text-4xl',
      compact: 'text-lg sm:text-xl md:text-3xl',
      expanded: 'text-2xl sm:text-3xl md:text-5xl',
    }[size];

    return (
      <div
        ref={ref}
        className={cn(
          'relative w-full rounded-none border border-white bg-black overflow-hidden divide-y divide-white',
          className
        )}
        onMouseLeave={handleLeave}
        onBlur={handleBlur}
        {...props}
      >
        {items.map((item, idx) => {
          const isActive = activeItem?.id === item.id;
          const isExpanded = expandedId === item.id;
          const panelId = `reveal-panel-${item.id}`;

          return (
            <div
              key={item.id}
              className="relative group transition-colors duration-200"
              onMouseEnter={() => isDesktop && handleHover(item)}
            >
              <button
                type="button"
                onClick={() => toggleExpand(item.id)}
                onFocus={(e) => handleFocus(item, e.currentTarget)}
                aria-expanded={isExpanded}
                aria-controls={panelId}
                className={cn(
                  'w-full text-left flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer bg-transparent border-0',
                  sizePadding
                )}
              >
                {!isDesktop && (
                  <div className="relative w-full h-48 rounded-none overflow-hidden border border-white bg-black">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      loading={idx === 0 ? 'eager' : undefined}
                      sizes="(max-width: 1023px) 100vw, 320px"
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="flex items-start md:items-center gap-4 md:gap-6 min-w-0">
                  <span className="font-mono text-xs text-white tracking-[0.2em] pt-1 md:pt-0 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    {item.tag && (
                      <div className="font-mono text-[10px] tracking-[0.25em] text-white uppercase mb-1.5">
                        {item.tag}
                      </div>
                    )}
                    <h3
                      className={cn(
                        'font-bold uppercase tracking-wide leading-tight text-white transition-colors duration-200',
                        titleSize
                      )}
                    >
                      {item.title}
                    </h3>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className={cn(
                    'hidden md:inline-flex items-center justify-center w-12 h-12 rounded-none border border-white shrink-0 transition-all duration-200',
                    isExpanded || isActive
                      ? 'bg-white text-black'
                      : 'bg-black text-white'
                  )}
                >
                  {isExpanded ? (
                    <ChevronDown className="w-5 h-5 rotate-180 transition-transform" />
                  ) : (
                    <MoveUpRight className="w-5 h-5" />
                  )}
                </span>
              </button>

              {isExpanded && (item.subtitle || (item.bullets && item.bullets.length > 0)) && (
                <div
                  id={panelId}
                  className="px-5 pb-6 md:px-8 md:pb-8 md:pl-[4.75rem] border-t border-white pt-5"
                >
                  {item.subtitle && (
                    <p className="card-desc mb-4 max-w-2xl">{item.subtitle}</p>
                  )}
                  {item.bullets && item.bullets.length > 0 && (
                    <ul className="bullet-list">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              <div
                aria-hidden="true"
                className={cn(
                  'h-[1px] bg-white absolute bottom-0 left-0 transition-all duration-300 ease-out pointer-events-none',
                  isActive || isExpanded ? 'w-full opacity-100' : 'w-0 opacity-0'
                )}
              />
            </div>
          );
        })}

        {isDesktop && activeItem && (() => {
          const clamped = clampPreviewPosition(
            cursorPosition.x + 28,
            cursorPosition.y - PREVIEW_HEIGHT / 2
          );
          return (
            <div
              aria-hidden="true"
              className="fixed pointer-events-none z-40 w-[300px] h-[200px] rounded-none overflow-hidden border border-white bg-black transition-[opacity,transform] duration-200 ease-out"
              style={{
                left: `${clamped.x}px`,
                top: `${clamped.y}px`,
                transform: `scale(${scale})`,
                opacity,
              }}
            >
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="300px"
                className="object-cover"
              />
            </div>
          );
        })()}
      </div>
    );
  }
);

ImageReveal.displayName = 'ImageReveal';

export default ImageReveal;
