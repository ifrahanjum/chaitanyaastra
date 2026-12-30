'use client';

import React from 'react';

interface ScrollArrowProps {
  targetId: string;
  label?: string;
}

export const ScrollArrow: React.FC<ScrollArrowProps> = ({
  targetId,
  label = 'Scroll to next section',
}) => {
  const handleClick = () => {
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <button
      type="button"
      className="scroll-arrow"
      aria-label={label}
      onClick={handleClick}
    >
      <svg width="30px" height="20px" aria-hidden="true">
        <path
          stroke="#ffffff"
          fill="none"
          strokeWidth="2px"
          d="M2.000,5.000 L15.000,18.000 L28.000,5.000 "
        />
      </svg>
    </button>
  );
};
