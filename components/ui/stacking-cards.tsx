'use client';

import {
  createContext,
  useContext,
  useRef,
  type HTMLAttributes,
  type PropsWithChildren,
} from 'react';
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
  type UseScrollOptions,
} from 'framer-motion';
import { cn } from '@/lib/utils';

interface StackingCardsContextValue {
  progress: MotionValue<number>;
  scaleMultiplier?: number;
  totalCards: number;
}

const StackingCardsContext = createContext<StackingCardsContextValue | null>(null);

export const useStackingCardsContext = () => {
  const context = useContext(StackingCardsContext);
  if (!context) {
    throw new Error('StackingCardItem must be used within StackingCards');
  }
  return context;
};

export interface StackingCardsProps
  extends PropsWithChildren,
    HTMLAttributes<HTMLDivElement> {
  scrollOptions?: UseScrollOptions;
  scaleMultiplier?: number;
  totalCards: number;
}

export default function StackingCards({
  children,
  className,
  scrollOptions,
  scaleMultiplier,
  totalCards,
  ...props
}: StackingCardsProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    offset: ['start start', 'end end'],
    ...scrollOptions,
    target: targetRef,
  });

  return (
    <StackingCardsContext.Provider
      value={{ progress: scrollYProgress, scaleMultiplier, totalCards }}
    >
      <div className={cn('relative', className)} ref={targetRef} {...props}>
        {children}
      </div>
    </StackingCardsContext.Provider>
  );
}

export interface StackingCardItemProps
  extends HTMLAttributes<HTMLDivElement>,
    PropsWithChildren {
  index: number;
  topPosition?: string;
}

export const StackingCardItem = ({
  index,
  topPosition,
  className,
  children,
  ...props
}: StackingCardItemProps) => {
  const { progress, scaleMultiplier, totalCards } = useStackingCardsContext();
  const safeTotal = Math.max(totalCards, 1);
  const scaleTo = Math.max(0.5, 1 - (safeTotal - index) * (scaleMultiplier ?? 0.035));
  const rangeStart = Math.min(index * (1 / safeTotal), 0.99);
  const scale = useTransform(progress, [rangeStart, 1], [1, scaleTo]);
  const top = topPosition ?? `calc(104px + ${index * 22}px)`;

  return (
    <div
      className={cn('sticky top-0 mb-8 last:mb-0', className)}
      style={{ zIndex: index + 1 }}
      {...props}
    >
      <motion.div
        className="origin-top relative will-change-transform"
        style={{ top, scale }}
      >
        {children}
      </motion.div>
    </div>
  );
};
