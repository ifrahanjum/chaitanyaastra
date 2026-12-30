'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error digest only in production-safe form without leaking internals to the UI
    console.error('Unhandled route error:', error.digest ?? error.name);
  }, [error]);

  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center px-5 pt-28 pb-16 bg-black">
      <div className="glass-panel max-w-xl w-full text-center" role="alert">
        <div className="text-xs font-mono text-white tracking-[0.35em] uppercase mb-4">
          TELEMETRY FAULT
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-wider uppercase text-white mb-4">
          Something Went Wrong
        </h1>
        <p className="card-desc mb-8">
          An unexpected error occurred while rendering this page. Please retry or return home.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button type="button" onClick={reset} className="btn btn-solid">
            <div className="hover" />
            <span>Retry</span>
          </button>
          <Link href="/" className="btn">
            <div className="hover" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
