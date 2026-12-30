import type { Metadata } from 'next';
import ImageReveal, { type ImageRevealItem } from '@/components/ui/image-reveal';
import StackingCards, { StackingCardItem } from '@/components/ui/stacking-cards';
import { StatsCounter } from '@/components/StatsCounter';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'About Chaitanya ASTRA, our domains, timeline, national competitions and achievements, and flagship aerospace events at CBIT.',
};

const aboutCards = [
  {
    index: '01',
    eyebrow: 'WHO WE ARE · EST. SEPTEMBER 2022',
    title: 'About Us',
    body: "Chaitanya ASTRA (AeroSpace Technologies and Research Applications) is a student-led aerospace and space technology club under the Department of Mechanical Engineering at CBIT, formed in September 2022 and now 75+ members strong. We unite students who are serious about aerospace engineering and turn that curiosity into real hardware, because we don't just study space, we build for it. Organized into three technical teams: RPL (Rocket Propulsion Laboratory), Team Satellite (CanSat and CubeSat systems), and Team DART (Drones, Aeromodelling & Robotic Tech), students take projects through the full cycle: design, build, and flight-ready testing.",
  },
  {
    index: '02',
    eyebrow: 'OUR HOME GROUND',
    title: 'About CBIT',
    body: "Chaitanya Bharathi Institute of Technology (CBIT) is one of Hyderabad's premier engineering institutions, known for its strong focus on research, innovation, and hands-on learning. It's the home ground where ASTRA's student engineers turn classroom theory into real aerospace hardware.",
  },
  {
    index: '03',
    eyebrow: 'CORE DISCIPLINES',
    title: 'Our Domains',
    pillars: [
      { label: 'Rockets', detail: 'Designing, building, and launching model rockets, from structures to propulsion.' },
      { label: 'Satellites', detail: 'CanSat and CubeSat systems that carry out real, mission-like operations.' },
      { label: 'Drones', detail: 'UAVs built and flown for aeromodelling and competition.' },
      { label: 'Rovers', detail: 'Ground robots built for navigation, control, and real-world challenges.' },
      { label: 'Avionics', detail: 'Flight computers, sensors, and onboard control systems that keep a vehicle alive in flight.' },
      { label: 'Propulsion', detail: 'The systems that generate thrust, from rocket motors to the design and testing behind them.' },
      { label: 'GN&C', detail: 'Guidance, Navigation & Control: tracking where a vehicle is, where it is going, and steering it there.' },
    ],
  },
  {
    index: '04',
    eyebrow: '2022 - 2026',
    title: 'Timeline',
    pillars: [
      { label: '2022', detail: 'Club Founded (September 2022).' },
      { label: '2024', detail: 'National Space Day · Research Day · Launchpad.' },
      { label: '2025', detail: 'IROC · IN-SPACe Model Rocket · IN-SPACe CanSat.' },
      { label: '2026', detail: 'NIDAR Gold · Ignitia CanSat 1st · AP SpaceTech 4th · BSX 2026 · IN-SPACe Finals · NSD 2026 · 8th Research Day 1st.' },
    ],
  },
];

const domainItems: ImageRevealItem[] = [
  {
    id: 'project-arka',
    tag: 'RPL · Model Rocketry',
    title: 'Project ARKA (RPL)',
    subtitle:
      'Flagship student-built model rocket featuring a custom mechanical ejection system for CanSat payload deployment.',
    bullets: [
      'Cleared PDR, CDR & FRR under the IN-SPACe Model Rocketry Competition and reached the launch pad at Narayani Rocketry Cup 2026 (Kushinagar)',
      'Earned invite to Bengaluru Space Expo 2026 (BSX, BIEC) and praised by Indian astronaut Shubhanshu Shukla',
      'Supported by Thrust Tech India Pvt. Ltd & 3D printing partner Regal 3D Systems',
    ],
    src: '/img/comp-inspace-rocket.webp',
    alt: 'Team ASTRA with ARKA rocket at IN-SPACe Model Rocket Program',
  },
  {
    id: 'team-satellite',
    tag: 'Team Satellite · ASTRASAT',
    title: 'CanSat & CubeSat Systems',
    subtitle: 'Modular multi-deck student satellites built for real telemetry, descent, and recovery missions.',
    bullets: [
      'Completed CanSat launch at the IN-SPACe CanSat Competition finals',
      '1st Place at KCG CanSat Competition, Ignitia Aerofest 2026',
      'Integrates LoRa telemetry, onboard data logging, BMP280 & MPU6050 sensor fusion, and passive spill-hole parachute',
    ],
    src: '/img/comp-inspace-cansat.webp',
    alt: 'Team ASTRA holding CanSat at IN-SPACe CanSat Mission',
  },
  {
    id: 'team-dart',
    tag: 'Team DART · VAYU & VEDA',
    title: 'Drones & Rovers',
    subtitle:
      'Dual-drone disaster management systems (VAYU VTOL & VEDA delivery) plus autonomous ground rovers.',
    bullets: [
      'VAYU: VTOL autonomous reconnaissance & scouting platform',
      'VEDA: autonomous payload delivery platform for disaster-response zones',
      'Gold Award at NIDAR 2025–26 (Top 10 of 600+ teams, ₹2.1L total prizes) & IROC 2025 participation',
    ],
    src: '/img/comp-nidar.webp',
    alt: 'Team ASTRA winning Gold at NIDAR 2026 with drone',
  },
];

const competitionItems: ImageRevealItem[] = [
  {
    id: 'comp-research-day-8',
    tag: '1st Prize · Dec 2026',
    title: '8th Research Day, CBIT',
    subtitle:
      'Secured First Prize at the 8th Research Day organized by CBIT, Hyderabad.',
    bullets: [
      'Presented model rocket, CanSat, and disaster-management drone',
      'Led by G Sai Srinivas and Vaibhav Reddyshetty under Dr. Ravi Degala & Dr. Rahul',
      'Evaluated on student-led research, innovation, and real-world engineering impact',
    ],
    src: '/img/gallery/research-day-demo.webp',
    alt: 'Team ASTRA presenting hardware at CBIT Research Day',
  },
  {
    id: 'comp-nidar-2026',
    tag: 'Gold Award · ₹2.1L Prizes',
    title: 'NIDAR 2025–26',
    subtitle:
      'Gold for Outstanding Business Strategy in Disaster Management & Top 10 overall among 600+ teams (DFI, MeitY & SwaYaan).',
    bullets: [
      'Dual-drone system: VAYU (VTOL scouting) & VEDA (autonomous aid delivery)',
      '₹60,000 cash + ₹1.5 lakh vouchers for PDRL Indigenous Flight Controllers',
      'Hosted at Gautam Buddha University, Noida; awarded at Electronics Niketan, New Delhi',
    ],
    src: '/img/social/ig-nidar-delhi.webp',
    alt: 'Team ASTRA receiving NIDAR Gold Award plaque in New Delhi',
  },
  {
    id: 'comp-inspace-rocket',
    tag: 'Finals · PDR / CDR / FRR',
    title: 'IN-SPACe Narayani Rocketry Cup 2026',
    subtitle:
      'Team ARKA cleared PDR, CDR, and FRR and advanced to the launch pad at the IN-SPACe Model Rocketry Competition finals (Kushinagar).',
    bullets: [
      'Custom mechanical ejection system built to deploy a CanSat payload',
      'Praised by Indian astronaut Shubhanshu Shukla at the IN-SPACe showcase',
      'Supported by Thrust Tech India Pvt. Ltd & Regal 3D Systems',
    ],
    src: '/img/social/ig-inspace-wrap.webp',
    alt: 'Team ASTRA IN-SPACe Narayani Rocketry Cup 2026 wrap poster',
  },
  {
    id: 'comp-inspace-cansat',
    tag: 'Launch Completed · Finals',
    title: 'IN-SPACe CanSat Mission',
    subtitle:
      'Team ASTRASAT reached the finals and successfully completed its CanSat launch after clearing PDR, CDR, and FRR.',
    bullets: [
      'Payload integration, telemetry communication, and onboard electronics',
      'Sensor fusion, recovery systems, and ground station development',
      'Simulated end-to-end aerospace subsystem design and mission operations',
    ],
    src: '/img/comp-inspace-cansat.webp',
    alt: 'Team ASTRA holding CanSat system',
  },
  {
    id: 'comp-bsx-2026',
    tag: 'BIEC · Select Teams',
    title: 'Bengaluru Space Expo 2026',
    subtitle:
      'Following a successful Preliminary Design Review (PDR), Team ARKA was invited to participate in BSX 2026 at BIEC.',
    bullets: [
      'Engaged with Skyroot Aerospace, Dhruva Space, Nekkanti, and Thrust Tech India',
      'Witnessed ISRO × NASA sessions live at Bengaluru Space Expo',
    ],
    src: '/img/social/ig-bsx-2026.webp',
    alt: 'Team ASTRA at Bengaluru Space Expo 2026',
  },
  {
    id: 'comp-ignitia',
    tag: '1st Place · National Champion',
    title: 'Ignitia Aerofest 2026: KCG CanSat',
    subtitle:
      'Team ASTRASAT secured 1st Place in the National CanSat Assemble & Testing Challenge at Ignitia Aerofest 2026.',
    bullets: [
      'Modular multi-deck CanSat with LoRa telemetry & onboard data logging',
      'BMP280 & MPU6050 sensor fusion with passive spill-hole parachute recovery',
      'Supported by 3D printing partner Regal 3D Systems',
    ],
    src: '/img/social/ig-ignitia-cansat.webp',
    alt: 'Team ASTRASAT winning 1st Place at Ignitia Aerofest 2026',
  },
  {
    id: 'comp-ap-spacetech',
    tag: '4th Place · 2026',
    title: 'Andhra Pradesh SpaceTech Summit 2026',
    subtitle:
      '4th Place in the National Project Expo among 350+ teams, showcasing VTOL, ARKA, and CanSat.',
    bullets: [
      'Engaged with Prakash Chauhan (Director, NRSC) & G. Satheesh Reddy (Former Chairman, DRDO)',
      'Aligned with ISRO, Swarna Andhra Pradesh, and Viksit Bharat 2047',
    ],
    src: '/img/comp-ap-spacetech.webp',
    alt: 'Team ASTRA at Andhra Pradesh SpaceTech Summit 2026',
  },
  {
    id: 'comp-iroc',
    tag: 'National Participation · 2025',
    title: 'ISRO Robotics Challenge (IROC)',
    subtitle:
      'Represented CBIT at IROC 2025 alongside engineering institutions from across India.',
    bullets: [
      'Focused on autonomous robotic systems, navigation, and control',
      'Real-world engineering problem-solving and embedded systems integration',
    ],
    src: '/img/gallery/rover-field-demo.webp',
    alt: 'Team ASTRA demonstrating rover outdoors',
  },
  {
    id: 'comp-s2step',
    tag: 'National Initiative',
    title: 'S2-STEP Program',
    subtitle:
      'Selected for a national aerospace development initiative aimed at developing future aerospace engineers.',
    bullets: [
      'Advanced technical learning, mentorship, and collaborative engineering activities',
      'Engaged with industry experts on aerospace design and systems engineering',
    ],
    src: '/img/gallery/seminar-hall.webp',
    alt: 'S2-STEP aerospace development seminar',
  },
];

const eventItems: ImageRevealItem[] = [
  {
    id: 'event-cosmocon',
    tag: 'Oct 9–12, 2025 · Space Carnival',
    title: 'COSMOCON 2025',
    subtitle:
      "ASTRA's flagship 4-day student-led space carnival at CBIT bringing together 600+ participants and 750+ registrations across India.",
    bullets: [
      'Day 1 (Oct 9): Online Orientation Session (6:00 PM – 8:00 PM)',
      'Day 2 (Oct 10): Grand Inaugural at Open Air Auditorium + core hands-on workshops',
      'Days 3–4 (Oct 11–12): Advanced workshops (Rocketry, CubeSat, Rover & Robotics), ProjExpo, keynotes & cultural evening',
      'Featuring distinguished leaders and scientists from ISRO, DRDO & NRSC',
    ],
    src: '/img/gallery/cosmocon-stage.webp',
    alt: 'COSMOCON flagship student space carnival stage',
  },
  {
    id: 'event-celeste',
    tag: 'SUDHEE · CBIT · CELESTE 1.0',
    title: 'CELESTE',
    subtitle:
      "ASTRA's signature aerospace event during SUDHEE, CBIT's annual technical festival, featuring interdisciplinary collaborations like Circuit Showdown with IEEE-RAS CBIT.",
    bullets: [
      'Real-world aerospace challenges, engineering design competitions, quizzes & mission activities',
      'Circuit Showdown (with IEEE-RAS CBIT): Round 1 electronics & soldering workshop (AC/DC, half-wave rectifiers, oscilloscope)',
      'Circuit Showdown Round 2: timed perf-board PCB assembly and soldering competition',
    ],
    src: '/img/gallery/exhibition-campus.webp',
    alt: 'CELESTE flagship technical event showcase on campus',
  },
  {
    id: 'event-nsd',
    tag: 'Sept 24, 2026 · Flagship',
    title: 'National Space Day (2025 & 2026)',
    subtitle:
      "Flagship celebrations honoring India's space achievements with keynote leaders, interactive discussions, and Space-Tech Expos.",
    bullets: [
      'NSD 2026 (Sept 24, 2026, SMS Seminar Hall): Chief Guest Mr. Manmohan Vishwakarma, Head of Avionics at Skyroot Aerospace',
      'NSD 2025: Guest lecture & Q&A with V. Seshagiri Rao (Former Distinguished Scientist & Associate Director, SDSC ISRO)',
      'Featured live demos of ASTRA’s rocket, CubeSat, and drone systems',
    ],
    src: '/img/social/ig-nsd-chief-guest.webp',
    alt: 'National Space Day 2026 Chief Guest Manmohan Vishwakarma poster',
  },
  {
    id: 'event-skyroot-visit',
    tag: 'Industry Engagement · Aug 2026',
    title: 'ASTRA × Skyroot Aerospace',
    subtitle:
      'Team ASTRA met Pawan Kumar Chandana, Co-founder & CEO of Skyroot Aerospace, exchanging ideas and learning from India’s private launch-vehicle journey.',
    bullets: [
      'Interactive session on rocketry, startups, and India’s space industry',
      'Supported by Student Tribe community organizers',
    ],
    src: '/img/social/ig-skyroot-ceo.webp',
    alt: 'Team ASTRA meeting Skyroot Aerospace CEO Pawan Kumar Chandana',
  },
  {
    id: 'event-inspace-workshop',
    tag: 'Hands-On Workshop · 2026',
    title: 'Essentials of Model Rocketry',
    subtitle:
      'Hands-on workshop conducted as part of the IN-SPACe Model Rocketry Competition 2026.',
    bullets: [
      'Interacted with scientists from ISRO, DRDO, and Skyroot Aerospace',
      'Mentorship from Thrust Tech India and Synodic Space',
    ],
    src: '/img/social/ig-inspace-workshop.webp',
    alt: 'IN-SPACe Model Rocketry Workshop 2026 group photo',
  },
  {
    id: 'event-talks',
    tag: 'Expert Sessions',
    title: 'Distinguished Technical Talks',
    subtitle:
      'Expert talks and interactive sessions with distinguished scientists, researchers, and professionals from ISRO, DRDO, IN-SPACe, and leading institutions.',
    bullets: [
      'Insights across rocketry, satellites, UAVs, propulsion, and space exploration',
      'Mentorship and career guidance from leading Indian aerospace experts',
    ],
    src: '/img/gallery/technical-panel.webp',
    alt: 'Distinguished technical panel talk in auditorium',
  },
  {
    id: 'event-research-day',
    tag: '7th & 8th CBIT Research Day',
    title: 'Research Day (1st Prize · 8th Ed.)',
    subtitle:
      'Awarded First Prize at the 8th CBIT Research Day presenting a model rocket, CanSat, and disaster-management drone, following showcase of VTOLs, quadcopters, and CubeSat/CanSat systems at the 7th edition.',
    bullets: [
      'Engaged with B. Vidyadhar Subudhi (Director, NIT Warangal) and defense/academic experts',
      'Highlighted research-driven innovation and practical aerospace engineering',
    ],
    src: '/img/gallery/research-day-demo.webp',
    alt: 'Team ASTRA showcasing CanSat and hardware at Research Day',
  },
  {
    id: 'event-launchpad',
    tag: 'First-Year Induction',
    title: 'LAUNCHPAD',
    subtitle:
      "ASTRA's annual recruitment and technical induction program designed exclusively for first-year students.",
    bullets: [
      'Hands-on workshops, design challenges, mentorship, and live project demonstrations',
      'Covers satellites, drones, rocketry, robotics, avionics, and guidance systems',
    ],
    src: '/img/gallery/workshop-build.webp',
    alt: 'Hands-on build workshop during LAUNCHPAD induction',
  },
  {
    id: 'event-aqua-rover-sos',
    tag: 'Challenge Events',
    title: 'Aqua Thrust · Rover Quest · Satellite SOS',
    subtitle:
      'Hands-on student aerospace challenge events hosted across rocketry, robotics, and satellite tracks.',
    bullets: [
      'Aqua Thrust: propulsion and rocketry challenge',
      'Rover Quest: rover navigation and robotics challenge',
      'Satellite SOS: satellite and mission-systems challenge',
    ],
    src: '/img/gallery/rover-ground-test.webp',
    alt: 'Team ASTRA rover ground testing outdoors',
  },
];

const cosmoconSpeakers = [
  { name: 'Dr. V. Narayanan', role: 'Chairman, ISRO (Valedictory Address)' },
  { name: 'Dr. Samir V. Kamat', role: 'Secretary, DD R&D & Chairman, DRDO (Inaugural)' },
  { name: 'Dr. R. V. Hara Prasad', role: 'DS & DG (NS&M), DRDO' },
  { name: 'Shri Vinod M. Bothale', role: 'IN-SPACe / Associate Director, NRSC' },
  { name: 'Dr. Santhi Sree', role: 'Scientist-G, NRSC ISRO' },
  { name: 'Dr. S. M. Srivastav', role: 'Scientist, DRDO' },
  { name: 'Dr. Surjeet Kumar Sinha', role: 'Scientist, DRDO' },
  { name: 'Dr. Amit Gupta', role: 'Scientist, DRDO' },
  { name: 'Retd. Maj. Gen. Ravada Ravi', role: 'Distinguished Guest' },
];

const cosmoconWorkshops = [
  {
    title: 'Rocketry Workshop',
    detail: 'Designing, building, and launching rockets alongside aerospace experts (including Advanced Model Rocketry).',
  },
  {
    title: 'CubeSat Workshop',
    detail: 'Building satellite prototypes equipped with real-time data acquisition systems.',
  },
  {
    title: 'Rover & Robotics Workshop',
    detail: 'Hands-on sessions to assemble and program rovers and robotic arms.',
  },
];

export default function WorkPage() {
  return (
    <div className="bg-black">
      <section className="hero-banner section-animate bg-black border-b border-white">
        <div className="section-inner-center">
          <h1>Our Work</h1>
          <p>About ASTRA, Technical Teams, Achievements &amp; Flagship Events</p>
          <div className="grid grid-cols-2 gap-2.5 max-w-[320px] mx-auto sm:flex sm:flex-wrap sm:justify-center sm:max-w-none sm:gap-3 mt-8">
            <a href="#about" className="filter-pill text-center">About</a>
            <a href="#projects" className="filter-pill text-center">Teams</a>
            <a href="#competitions" className="filter-pill text-center">Achievements</a>
            <a href="#events" className="filter-pill text-center">Events</a>
          </div>
        </div>
      </section>

      {/* About Section: Stacking Cards */}
      <div id="about" className="max-w-4xl mx-auto px-5 sm:px-6 pt-24 pb-12 scroll-mt-24">
        <div className="text-center mb-14">
          <div className="text-xs font-mono text-white tracking-[0.4em] uppercase mb-3">
            WHO WE ARE
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-wider uppercase text-white">
            About Chaitanya ASTRA
          </h2>
        </div>

        <StackingCards totalCards={aboutCards.length} scaleMultiplier={0.035} className="pb-24">
          {aboutCards.map((card, idx) => (
            <StackingCardItem key={card.title} index={idx}>
              <div className="rounded-none border border-white bg-black p-8 md:p-12 min-h-[260px]">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="font-mono text-xs text-white tracking-[0.3em] uppercase">
                    {card.eyebrow}
                  </span>
                </div>
                <h3 className="text-2xl md:text-4xl font-bold uppercase tracking-wide text-white mb-4">
                  {card.title}
                </h3>
                {card.body && (
                  <p className="text-sm md:text-base text-white leading-relaxed max-w-2xl">
                    {card.body}
                  </p>
                )}
                {card.pillars && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                    {card.pillars.map((pillar) => (
                      <div
                        key={pillar.label}
                        className="rounded-none border border-white bg-black p-4"
                      >
                        <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-white mb-1.5">
                          {pillar.label}
                        </h4>
                        <p className="text-xs text-white leading-relaxed">
                          {pillar.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </StackingCardItem>
          ))}
        </StackingCards>
      </div>

      {/* Technical Teams Section: Image Reveal */}
      <div className="border-t border-white">
        <div id="projects" className="max-w-6xl mx-auto px-5 sm:px-6 py-20 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-mono text-white tracking-[0.4em] uppercase mb-3">
              THREE TECHNICAL TEAMS
            </div>
            <h2 className="text-3xl md:text-5xl font-black tracking-wider uppercase text-white">
              RPL, Satellite &amp; DART
            </h2>
          </div>
          <p className="text-xs font-mono text-white tracking-[0.2em] uppercase">
            Hover to preview &bull; Click to expand
          </p>
        </div>
        <ImageReveal items={domainItems} />
        </div>
      </div>

      {/* Competitions / Achievements Section: Image Reveal */}
      <div className="border-t border-white">
        <div id="competitions" className="max-w-6xl mx-auto px-5 sm:px-6 py-20 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-mono text-white tracking-[0.4em] uppercase mb-3">
              NATIONAL &amp; GLOBAL STAGES
            </div>
            <h2 className="text-3xl md:text-5xl font-black tracking-wider uppercase text-white">
              Competitions &amp; Achievements
            </h2>
          </div>
          <p className="text-xs font-mono text-white tracking-[0.2em] uppercase">
            Hover to preview &bull; Click to expand
          </p>
        </div>
        <ImageReveal items={competitionItems} />
        </div>
      </div>

      {/* Events Section: Image Reveal */}
      <div className="border-t border-white">
        <div id="events" className="max-w-6xl mx-auto px-5 sm:px-6 py-20 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-mono text-white tracking-[0.4em] uppercase mb-3">
              CAMPUS &amp; NATIONAL OUTREACH
            </div>
            <h2 className="text-3xl md:text-5xl font-black tracking-wider uppercase text-white">
              Events
            </h2>
          </div>
          <p className="text-xs font-mono text-white tracking-[0.2em] uppercase">
            Hover to preview &bull; Click to expand
          </p>
        </div>
        <ImageReveal items={eventItems} />

        {/* COSMOCON 2025 Verified Program Details */}
        <div className="mt-16 border border-white bg-black p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white pb-6 mb-8">
            <div>
              <div className="font-mono text-xs text-white tracking-[0.3em] uppercase mb-2">
                OCTOBER 9 – 12, 2025 · CBIT HYDERABAD
              </div>
              <h3 className="text-2xl md:text-4xl font-black uppercase tracking-wide text-white">
                COSMOCON 2025 Program
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://drive.google.com/drive/folders/1r9YFa5EvgzmO10-ysJARkU-MBRxLN5AK"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-solid"
              >
                <div className="hover" />
                <span>COSMOCON 2025 Photos</span>
              </a>
              <a
                href="https://cosmocon-2025.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm"
              >
                <div className="hover" />
                <span>COSMOCON 2025 Website</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {cosmoconWorkshops.map((ws) => (
              <div key={ws.title} className="border border-white bg-black p-5">
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-white mb-2">
                  {ws.title}
                </h4>
                <p className="text-xs md:text-sm text-white leading-relaxed [text-wrap:pretty]">
                  {ws.detail}
                </p>
              </div>
            ))}
          </div>

          <div>
            <div className="font-mono text-xs text-white tracking-[0.3em] uppercase mb-4">
              Distinguished Speakers &amp; Guests
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {cosmoconSpeakers.map((speaker) => (
                <div key={speaker.name} className="border border-white bg-black p-4">
                  <div className="font-bold text-sm text-white uppercase tracking-wide">
                    {speaker.name}
                  </div>
                  <div className="font-mono text-[11px] text-white mt-1 leading-relaxed">
                    {speaker.role}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Unified Ground-Truth Stats */}
      <div className="border-t border-white">
        <div className="stats">
          <StatsCounter target={75} label="Active Members" suffix="+" />
          <StatsCounter target={600} label="NIDAR Teams Competed Against" suffix="+" />
          <StatsCounter target={600} label="COSMOCON Participants" suffix="+" />
        </div>
      </div>
    </div>
  );
}
