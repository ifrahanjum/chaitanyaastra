import type { Metadata } from 'next';
import Link from 'next/link';
import { ScrollArrow } from '@/components/ScrollArrow';

export const metadata: Metadata = {
  title: 'Sponsors',
  description:
    'Back Chaitanya ASTRA across national-level competitions, technical events, rockets, drones, satellites, and ground systems.',
};

const previousSponsors = [
  {
    name: 'Rajapushpa Properties Pvt. Ltd',
    src: '/img/sponsor-rajapushpa.webp',
    bg: '#ffffff',
  },
  {
    name: 'Ansys',
    src: '/img/sponsor-ansys.webp',
    bg: '#ffffff',
  },
  {
    name: 'SolidWorks',
    src: '/img/sponsor-solidworks.webp',
    bg: '#ffffff',
  },
  {
    name: 'GMR Aero School of Aviation',
    src: '/img/sponsor-gmr.webp',
    bg: '#ffffff',
  },
  {
    name: 'DSR Builders & Developers',
    src: '/img/sponsor-dsr.webp',
    bg: '#ffffff',
  },
  {
    name: 'Regal 3D Systems',
    src: '/img/sponsor-regal.webp',
    bg: '#000000',
  },
];

export default function SponsorsPage() {
  return (
    <div className="bg-black">
      <section className="hero-banner section-animate bg-sponsors">
        <div className="section-inner-center">
          <h1>Sponsors</h1>
          <p>Backing Future Engineers, Innovators &amp; Aerospace Hardware</p>
        </div>
        <ScrollArrow targetId="sponsor-info" label="Scroll to sponsorship details" />
      </section>

      <div className="max-w-5xl mx-auto px-5 sm:px-6 py-20 space-y-10">
        <div
          id="sponsor-info"
          className="glass-panel text-center scroll-mt-24"
        >
          <h2 className="text-2xl md:text-4xl font-black uppercase tracking-wider text-white mb-5">
            Sponsor Chaitanya ASTRA
          </h2>
          <p className="card-desc max-w-2xl mx-auto mb-9 text-sm sm:text-base">
            Backing ASTRA puts your brand across national-level competitions, technical events, and our digital platforms, in front of future engineers, innovators, and industry professionals. Your name travels on our rockets, drones, satellites, and ground systems, on our team apparel, and across every campaign we run.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-4">
            <a
              href="/brochure/final-brochure-astra.pdf"
              download="ASTRA-Sponsorship-Brochure.pdf"
              className="btn btn-solid"
            >
              <div className="hover" />
              <span>Download Brochure PDF</span>
            </a>
            <Link href="/contact" className="btn">
              <div className="hover" />
              <span>Contact Us</span>
            </Link>
          </div>
        </div>

        <div className="glass-panel text-center">
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-wider text-white mb-8">
            Previous Sponsors
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {previousSponsors.map((sponsor) => (
              <div
                key={sponsor.name}
                className="border border-white p-7 flex items-center justify-center min-h-[144px]"
                style={{ background: sponsor.bg }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={sponsor.src}
                  alt={sponsor.name}
                  className="max-w-full max-h-[84px] w-auto h-auto object-contain block"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
