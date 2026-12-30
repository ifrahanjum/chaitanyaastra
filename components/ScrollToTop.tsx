'use client';

import React, { useEffect, useState } from 'react';

export const ScrollToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      // Show when user has scrolled near the bottom of the page
      setVisible(maxScroll > 200 && scrolled >= maxScroll - 400);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      title="Back to top"
      className="scroll-to-top-btn"
    >
      <svg width="20px" height="14px" viewBox="0 0 30 20" aria-hidden="true">
        <path
          stroke="currentColor"
          fill="none"
          strokeWidth="2.5px"
          d="M2.000,15.000 L15.000,2.000 L28.000,15.000"
        />
      </svg>
    </button>
  );
};
