import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center px-5 pt-28 pb-16 bg-black">
      <div className="glass-panel max-w-xl w-full text-center">
        <div className="text-xs font-mono text-white tracking-[0.35em] uppercase mb-4">
          SIGNAL LOST // 404
        </div>
        <h1 className="text-4xl sm:text-5xl font-black tracking-wider uppercase text-white mb-4">
          Off Trajectory
        </h1>
        <p className="card-desc mb-8">
          The route you requested could not be found in ASTRA telemetry. Return to mission control or explore our technical wings.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/" className="btn btn-solid">
            <div className="hover" />
            <span>Mission Control</span>
          </Link>
          <Link href="/work#projects" className="btn">
            <div className="hover" />
            <span>View Our Work</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
