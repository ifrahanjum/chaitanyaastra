'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MoveUpRight } from 'lucide-react';
import { HeroScroll } from '@/components/HeroScroll';
import { cn } from '@/lib/utils';

type WingId = 'rpl' | 'sat' | 'dart';

interface WingHeroConfig {
  id: WingId;
  label: string;
  href: string;
  sequenceId: string;
  folderPath: string;
  frameCount: number;
  fallbackImageUrl: string;
  scrollHint: string;
  block1Label: string;
  block1Title: string;
  block1Body: string;
  block2Label: string;
  block2Title: string;
  block2Body: string;
}

const WING_CONFIGS: WingHeroConfig[] = [
  {
    id: 'rpl',
    label: 'RPL',
    href: '/rpl',
    sequenceId: 'hero-rocket-launch',
    folderPath: '/homesequence',
    frameCount: 263,
    fallbackImageUrl: '/img/section-a.webp',
    scrollHint: 'SCROLL TO EXPLORE',
    block1Label: 'OUR MISSION',
    block1Title: 'REAL AEROSPACE SYSTEMS',
    block1Body:
      'To turn students into innovators by building real aerospace systems (rockets, satellites, and drones that actually fly) and give students a hands-on path from classroom theory to hardware that leaves the ground.',
    block2Label: 'OUR VISION',
    block2Title: 'NEXT-GEN LAUNCHPAD',
    block2Body:
      "To become the team every young engineer wants to build with, and to be the launchpad where India's next generation of aerospace engineers takes off.",
  },
  {
    id: 'sat',
    label: 'SAT',
    href: '/sat',
    sequenceId: 'satellite-deployment',
    folderPath: '/satellitesequencev2',
    frameCount: 279,
    fallbackImageUrl: '/img/dragon.webp',
    scrollHint: 'SCROLL TO EXPLORE',
    block1Label: 'TEAM ASTRASAT',
    block1Title: 'CANSAT & CUBESAT',
    block1Body:
      'Completed its CanSat launch at the IN-SPACe finals after clearing PDR, CDR, and FRR, integrating LoRa telemetry, BMP280 & MPU6050 sensor fusion, and passive spill-hole parachute recovery.',
    block2Label: 'IGNITIA AEROFEST 2026',
    block2Title: '1ST PLACE · KCG CANSAT',
    block2Body:
      'National Champion in the KCG CanSat Competition at Ignitia Aerofest 2026, recognized for modular multi-deck hardware, telemetry, and mission execution.',
  },
  {
    id: 'dart',
    label: 'DART',
    href: '/dart',
    sequenceId: 'drone-landing',
    folderPath: '/dronesequence',
    frameCount: 108,
    fallbackImageUrl: '/img/falcon-heavy.webp',
    scrollHint: 'SCROLL TO EXPLORE',
    block1Label: 'TEAM DART · VAYU & VEDA',
    block1Title: 'DUAL-DRONE & ROVERS',
    block1Body:
      'Built VAYU (VTOL autonomous scouting drone) and VEDA (autonomous aid-delivery drone) for disaster response alongside rovers for robotics challenges.',
    block2Label: 'NIDAR 2025–26',
    block2Title: 'GOLD · ₹2.1L PRIZES',
    block2Body:
      'Secured Gold for Outstanding Business Strategy in Disaster Management among 600+ teams nationwide, finishing Top 10 overall.',
  },
];

export default function HomePage() {
  const [activeWing, setActiveWing] = useState<WingId>('rpl');
  const current = WING_CONFIGS.find((w) => w.id === activeWing) ?? WING_CONFIGS[0];
  const isLight = activeWing === 'dart';

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const wingSwitcher = (
    <div className="flex flex-col items-center gap-3.5 sm:gap-4 mt-7 md:mt-10">
      <div
        role="radiogroup"
        aria-label="Select subsystem animation"
        className="flex items-center justify-center gap-2 sm:gap-3"
      >
        {WING_CONFIGS.map((wing) => {
          const isChecked = wing.id === activeWing;
          return (
            <button
              key={wing.id}
              type="button"
              role="radio"
              aria-checked={isChecked}
              onClick={() => setActiveWing(wing.id)}
              className={cn(
                'min-w-[88px] sm:min-w-[116px] py-2.5 sm:py-3 px-3.5 sm:px-7 font-mono text-[11px] sm:text-xs font-bold tracking-[0.2em] sm:tracking-[0.22em] pl-[calc(0.875rem+0.2em)] sm:pl-[calc(1.75rem+0.22em)] uppercase border-2 transition-colors duration-200 cursor-pointer',
                isLight
                  ? isChecked
                    ? 'bg-black text-white border-black focus-visible:outline-black'
                    : 'bg-white text-black border-black hover:bg-black hover:text-white focus-visible:outline-black'
                  : isChecked
                    ? 'bg-white text-black border-white'
                    : 'bg-black text-white border-white hover:bg-white hover:text-black'
              )}
            >
              {wing.label}
            </button>
          );
        })}
      </div>

      <Link
        href={current.href}
        className={cn(
          'inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] sm:tracking-[0.25em] uppercase hover:underline py-1',
          isLight ? 'text-black focus-visible:outline-black' : 'text-white'
        )}
      >
        <span>Explore {current.label}</span>
        <MoveUpRight className="w-3.5 h-3.5" aria-hidden="true" />
      </Link>
    </div>
  );

  return (
    <div>
      {/* Cinematic Scroll Sequence driven by selected wing (default: RPL) */}
      <HeroScroll
        sequenceId={current.sequenceId}
        folderPath={current.folderPath}
        frameCount={current.frameCount}
        fallbackImageUrl={current.fallbackImageUrl}
        tone={isLight ? 'light' : 'dark'}
        scrollHint={current.scrollHint}
        block1Label={current.block1Label}
        block1Title={current.block1Title}
        block1Body={current.block1Body}
        block2Label={current.block2Label}
        block2Title={current.block2Title}
        block2Body={current.block2Body}
        heroSlot={wingSwitcher}
      />

      {/* Section B: Mission & About */}
      <section className="section-b" id="section-b">
        {/* Seamless black top transition between HeroScroll animation and Who We Are */}
        <div
          className="absolute inset-x-0 top-0 h-40 pointer-events-none z-10"
          style={{ background: 'linear-gradient(to bottom, #000000 0%, rgba(0,0,0,0.8) 45%, rgba(0,0,0,0) 100%)' }}
          aria-hidden="true"
        />
        <div className="section-inner">
          <h4>WHO WE ARE</h4>
          <h2>75+ BUILDERS. EST. 2022.</h2>
          <p>
            Chaitanya ASTRA is a student-led aerospace and space technology club at CBIT, formed in September 2022. We unite students serious about aerospace engineering and turn curiosity into real hardware, because we don&apos;t just study space, we build for it.
          </p>
          <Link href="/work#about" className="btn">
            <div className="hover"></div>
            <span>About ASTRA</span>
          </Link>
        </div>
        <button
          type="button"
          className="scroll-arrow"
          aria-label="Scroll to technical teams"
          onClick={() => scrollToSection('section-c')}
        >
          <svg width="30px" height="20px" aria-hidden="true">
            <path
              stroke="#ffffff"
              fill="none"
              strokeWidth="2px"
              d="M2.000,5.000 L15.000,18.000 L28.000,5.000 "
            ></path>
          </svg>
        </button>
      </section>

      {/* Section C: Teams */}
      <section className="section-c" id="section-c">
        <div className="section-inner">
          <h4>THREE TECHNICAL TEAMS</h4>
          <h2>RPL, SATELLITE &amp; DART</h2>
          <p>
            <strong>RPL:</strong> Rocket Propulsion Laboratory, designs and launches rockets.<br />
            <strong>Team Satellite:</strong> CanSat and CubeSat systems for real missions.<br />
            <strong>Team DART:</strong> Drones, Aeromodelling &amp; Robotic Tech, builds drones and rovers.
          </p>
          <Link href="/wings" className="btn">
            <div className="hover"></div>
            <span>Explore Wings</span>
          </Link>
        </div>
        <button
          type="button"
          className="scroll-arrow"
          aria-label="Scroll to competitions and achievements"
          onClick={() => scrollToSection('section-d')}
        >
          <svg width="30px" height="20px" aria-hidden="true">
            <path
              stroke="#ffffff"
              fill="none"
              strokeWidth="2px"
              d="M2.000,5.000 L15.000,18.000 L28.000,5.000 "
            ></path>
          </svg>
        </button>
      </section>

      {/* Section D: Competitions & Achievements */}
      <section className="section-d" id="section-d">
        <div className="section-inner">
          <h4>COMPETITIONS &amp; ACHIEVEMENTS</h4>
          <h2>PROVEN NATIONWIDE</h2>
          <p>
            8th Research Day 1st Prize, NIDAR 2025–26 Gold (600+ teams), Ignitia 2026 CanSat 1st Place, AP SpaceTech Summit 4th Place (350+ teams), BSX 2026, IN-SPACe Finals &amp; IROC 2025.
          </p>
          <Link href="/work#competitions" className="btn">
            <div className="hover"></div>
            <span>View Achievements</span>
          </Link>
        </div>
        <button
          type="button"
          className="scroll-arrow"
          aria-label="Scroll to flagship events"
          onClick={() => scrollToSection('section-e')}
        >
          <svg width="30px" height="20px" aria-hidden="true">
            <path
              stroke="#ffffff"
              fill="none"
              strokeWidth="2px"
              d="M2.000,5.000 L15.000,18.000 L28.000,5.000 "
            ></path>
          </svg>
        </button>
      </section>

      {/* Section E: Events */}
      <section className="section-e" id="section-e">
        <div className="section-inner">
          <h4>FLAGSHIP EVENTS</h4>
          <h2>COSMOCON &amp; CELESTE</h2>
          <p>
            From COSMOCON 2025 (Oct 9–12, 600+ participants, 750+ registrations) and CELESTE at SUDHEE (incl. Circuit Showdown with IEEE-RAS) to National Space Day, Research Day, Technical Talks, and LAUNCHPAD.
          </p>
          <Link href="/work#events" className="btn">
            <div className="hover"></div>
            <span>Discover Events</span>
          </Link>
        </div>
        <button
          type="button"
          className="scroll-arrow"
          aria-label="Scroll to join section"
          onClick={() => scrollToSection('section-f')}
        >
          <svg width="30px" height="20px" aria-hidden="true">
            <path
              stroke="#ffffff"
              fill="none"
              strokeWidth="2px"
              d="M2.000,5.000 L15.000,18.000 L28.000,5.000 "
            ></path>
          </svg>
        </button>
      </section>

      {/* Section F: Contact */}
      <section className="section-f" id="section-f">
        <div className="section-inner">
          <h4>GET IN TOUCH</h4>
          <h2>CONTACT US</h2>
          <p>
            Reach out for collaborations, sponsorships, events, or queries.<br />
            First-year recruitment via LAUNCHPAD opens through Google Forms.
          </p>
          <Link href="/contact" className="btn">
            <div className="hover"></div>
            <span>Contact Us</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
