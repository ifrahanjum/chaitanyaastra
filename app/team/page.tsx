import type { Metadata } from 'next';
import Link from 'next/link';
import { SplineDrone } from '@/components/SplineDrone';

export const metadata: Metadata = {
  title: 'Team',
  description:
    'Chaitanya ASTRA Core Committee and student-led aerospace team at CBIT, Hyderabad.',
};

const coreCommittee = [
  { initials: 'SS', name: 'G Sai Srinivas', role: 'President' },
  { initials: 'VR', name: 'Vaibhav Reddyshetty', role: 'Vice President' },
  { initials: 'SM', name: 'Sushumna Malladi', role: 'General Secretary' },
  { initials: 'PN', name: 'Prerana N.', role: 'Executive Secretary' },
  { initials: 'YS', name: 'Yedla Sriram', role: 'Head, RPL' },
  { initials: 'JP', name: 'Jahnavi Paineni', role: 'Director of Research · Head, Satellite' },
  { initials: 'MM', name: 'Madhuri Madipadiga', role: 'Director of Ind. Relations · Head, DART' },
  { initials: 'PM', name: 'Prachi Mishra', role: 'Director of Operations' },
];

export default function TeamPage() {
  return (
    <div className="bg-black">
      <SplineDrone parallax />

      {/* Core Committee 2026-27 */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-24 pb-12">
        <div className="text-center mb-12">
          <div className="font-mono text-xs text-white tracking-[0.4em] uppercase mb-3">
            2026 – 2027 LEADERSHIP
          </div>
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-wider text-white">
            Core Committee
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {coreCommittee.map((member) => (
            <div
              key={member.name}
              className="border border-white bg-black p-6 text-center flex flex-col items-center"
            >
              <div
                className="w-16 h-16 border-2 border-white mb-4 flex items-center justify-center bg-black text-white font-mono text-lg font-bold tracking-wider"
                aria-hidden="true"
              >
                {member.initials}
              </div>
              <h2 className="text-base font-bold uppercase tracking-wide text-white mb-2">
                {member.name}
              </h2>
              <p className="font-mono text-[11px] text-white tracking-[0.08em] uppercase leading-relaxed">
                {member.role}
              </p>
            </div>
          ))}
        </div>

        <p className="text-center font-mono text-[11px] text-white tracking-[0.14em] uppercase leading-relaxed [text-wrap:balance]">
          Faculty Coordinators: Dr. Ravi Degala &amp; Dr. Rahul &bull; Previous Leads: T. Jai Sai Deepesh &amp; U. Harshith Varma
        </p>
      </div>

      {/* Team Overview Card */}
      <div className="max-w-5xl mx-auto px-5 sm:px-6 pt-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-8 items-center border border-white bg-black p-5 sm:p-6 md:p-10">
          <div className="border border-white bg-black overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/team-group.webp"
              alt="Chaitanya ASTRA team with banner, drone, and ARKA rocket at CBIT"
              className="w-full max-h-[520px] object-cover object-top block"
            />
          </div>
          <div className="flex flex-col items-start text-left">
            <span className="font-mono text-xs text-white tracking-[0.3em] uppercase mb-3">
              CHAITANYA ASTRA · EST. SEPTEMBER 2022
            </span>
            <h2 className="text-2xl md:text-4xl font-black uppercase tracking-wide text-white mb-5 [text-wrap:balance]">
              Aerospace Technologies and Research Applications
            </h2>
            <p className="text-sm md:text-base text-white leading-relaxed mb-4 [text-wrap:pretty]">
              Chaitanya ASTRA is a student-led aerospace and space technology club at CBIT, formed in September 2022 and now 75+ members strong.
            </p>
            <p className="text-sm md:text-base text-white leading-relaxed mb-7 [text-wrap:pretty]">
              Guided by faculty coordinators Dr. Ravi Degala and Dr. Rahul, students take projects through the full cycle (design, build, and flight-ready testing) across national and global stages.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/wings" className="btn btn-solid">
                <div className="hover" />
                <span>Explore Wings</span>
              </Link>
              <Link href="/contact" className="btn">
                <div className="hover" />
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
