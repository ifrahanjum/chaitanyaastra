import type { Metadata } from 'next';
import { GalleryExplorer, type GalleryGroup } from '@/components/GalleryExplorer';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Photos from Chaitanya ASTRA competitions, launches, workshops, events, and aerospace builds at CBIT.',
};

// Ordered by importance: National Wins & Major Milestones → Flagship Events → Flight Hardware → Team → Builds & Workshops
const galleryGroups: GalleryGroup[] = [
  {
    id: 'nidar-2026',
    tag: 'Competitions',
    title: 'NIDAR 2025–26: Gold Award',
    desc: 'Secured Gold for Outstanding Business Strategy in Disaster Management and Top 10 overall among 600+ teams nationwide (DFI, MeitY & SwaYaan). Dual-drone system featuring VAYU (VTOL scouting) and VEDA (autonomous aid delivery), awarded ₹2.1 lakh in total prizes at Electronics Niketan, New Delhi.',
    images: [
      {
        src: '/img/social/ig-nidar-delhi.webp',
        alt: 'Team ASTRA receiving NIDAR Gold Award plaque at Electronics Niketan New Delhi',
        caption: 'Receiving the Gold Award plaque at Electronics Niketan, New Delhi.',
      },
      {
        src: '/img/comp-nidar.webp',
        alt: 'Team ASTRA holding NIDAR 2026 Gold Award check with VTOL drone',
        caption: 'Team ASTRA with the ₹60,000 cash award check and VTOL drone.',
      },
      {
        src: '/img/social/ig-nidar-2026.webp',
        alt: 'NIDAR 2025-26 Gold winning team poster with VAYU drone',
        caption: 'NIDAR 2025–26: VAYU & VEDA dual-drone disaster management system.',
      },
      {
        src: '/img/gallery/nidar-gold-group.webp',
        alt: 'Team ASTRA group photo with NIDAR 2026 Gold Award',
        caption: 'Members of Team ASTRA celebrating the NIDAR Gold Award.',
      },
    ],
  },
  {
    id: 'inspace-rocketry',
    tag: 'Competitions',
    title: 'IN-SPACe Narayani Rocketry Cup 2026',
    desc: 'Cleared PDR, CDR, and FRR and advanced Project ARKA to the launch pad in Kushinagar. ARKA features a custom mechanical ejection system for CanSat deployment and was praised by Indian astronaut Shubhanshu Shukla.',
    images: [
      {
        src: '/img/comp-inspace-rocket.webp',
        alt: 'Team ASTRA with ARKA rocket at IN-SPACe Model Rocket Program',
        caption: 'Team ASTRA with Project ARKA and Indian astronaut Shubhanshu Shukla.',
      },
      {
        src: '/img/social/ig-inspace-wrap.webp',
        alt: 'IN-SPACe Narayani Rocketry Cup 2026 wrap poster',
        caption: 'Hyd → Kushinagar: IN-SPACe Narayani Rocketry Cup 2026 journey.',
      },
    ],
  },
  {
    id: 'inspace-cansat',
    tag: 'Competitions',
    title: 'IN-SPACe CanSat Mission',
    desc: 'Team ASTRASAT reached the finals and completed its CanSat launch after clearing PDR, CDR, and FRR, integrating payloads, telemetry, onboard electronics, sensor fusion, recovery systems, and ground stations.',
    images: [
      {
        src: '/img/comp-inspace-cansat.webp',
        alt: 'Team ASTRA holding CanSat system at IN-SPACe CanSat Mission',
        caption: 'Team ASTRASAT holding the CanSat assembly at the IN-SPACe mission finals.',
      },
    ],
  },
  {
    id: 'ignitia-2026',
    tag: 'Competitions',
    title: 'Ignitia Aerofest 2026: KCG CanSat (1st Place)',
    desc: 'Team ASTRASAT secured 1st Place in the National CanSat Assemble & Testing Challenge with a modular multi-deck CanSat integrating LoRa telemetry, onboard data logging, BMP280 & MPU6050 sensor fusion, and passive spill-hole parachute recovery.',
    images: [
      {
        src: '/img/social/ig-ignitia-cansat.webp',
        alt: 'Team ASTRASAT winning 1st place at KCG CanSat Competition Ignitia Aerofest 2026',
        caption: '1st Place victory moments at KCG Ignitia Aerofest 2026.',
      },
      {
        src: '/img/comp-ignitia.webp',
        alt: 'Team ASTRASAT winning 1st Place at Ignitia Aerofest',
        caption: 'Team ASTRASAT with the first-prize award check.',
      },
      {
        src: '/img/gallery/ignitia-check-cansat.webp',
        alt: 'Ignitia Aerofest first prize check alongside CanSat hardware',
        caption: 'Close-up of the winning CanSat hardware and award check.',
      },
    ],
  },
  {
    id: 'ap-spacetech-2026',
    tag: 'Competitions',
    title: 'Andhra Pradesh SpaceTech Summit 2026',
    desc: 'Represented CBIT in the National Project Expo, securing 4th Place among 350+ teams while showcasing VTOL, Project ARKA, and CanSat systems.',
    images: [
      {
        src: '/img/comp-ap-spacetech.webp',
        alt: 'Team ASTRA at Andhra Pradesh SpaceTech Summit 2026',
        caption: 'Team ASTRA with certificates at Andhra Pradesh SpaceTech Summit 2026.',
      },
    ],
  },
  {
    id: 'bsx-2026',
    tag: 'Competitions',
    title: 'Bengaluru Space Expo 2026 (BSX)',
    desc: 'Following a successful Preliminary Design Review (PDR), Team ARKA was invited to BSX 2026 at BIEC, engaging with Skyroot Aerospace, Dhruva Space, Nekkanti, Thrust Tech India, and ISRO × NASA sessions.',
    images: [
      {
        src: '/img/social/ig-bsx-2026.webp',
        alt: 'Team ASTRA at Bengaluru Space Expo 2026',
        caption: 'Team ASTRA at the 9th Bengaluru Space Expo (BIEC).',
      },
    ],
  },
  {
    id: 'cosmocon-nsd',
    tag: 'Events',
    title: 'COSMOCON & National Space Day',
    desc: "Flagship space celebrations at CBIT including COSMOCON 2025 (600+ participants, 750+ registrations) and National Space Day editions featuring leaders from ISRO, DRDO, NRSC, and Skyroot Aerospace.",
    externalLink: {
      href: 'https://drive.google.com/drive/folders/1r9YFa5EvgzmO10-ysJARkU-MBRxLN5AK',
      label: 'COSMOCON 2025 Photos',
    },
    images: [
      {
        src: '/img/gallery/cosmocon-stage.webp',
        alt: 'COSMOCON stage banner at CBIT',
        caption: 'Main stage of COSMOCON at CBIT.',
      },
      {
        src: '/img/social/ig-nsd-chief-guest.webp',
        alt: 'National Space Day 2026 Chief Guest Manmohan Vishwakarma poster',
        caption: 'National Space Day 2026 Chief Guest: Mr. Manmohan Vishwakarma (Avionics Lead, Skyroot Aerospace).',
      },
      {
        src: '/img/social/ig-nsd-2026.webp',
        alt: 'National Space Day September 24 2026 poster',
        caption: 'National Space Day, September 24, 2026.',
      },
      {
        src: '/img/gallery/isro-keynote.webp',
        alt: 'ISRO Headquarters virtual keynote address',
        caption: 'Virtual keynote address from Department of Space / ISRO Headquarters.',
      },
    ],
  },
  {
    id: 'talks-industry',
    tag: 'Events',
    title: 'Industry Engagements & Technical Talks',
    desc: 'Direct interactions and mentorship sessions with Pawan Kumar Chandana (Co-founder & CEO, Skyroot Aerospace), ISRO & DRDO scientists, Thrust Tech India, and Synodic Space.',
    images: [
      {
        src: '/img/social/ig-skyroot-ceo.webp',
        alt: 'Team ASTRA meeting Skyroot Aerospace CEO Pawan Kumar Chandana',
        caption: 'Meeting Pawan Kumar Chandana, Co-founder & CEO of Skyroot Aerospace.',
      },
      {
        src: '/img/social/ig-inspace-workshop.webp',
        alt: 'IN-SPACe Model Rocketry Workshop 2026 group photo',
        caption: 'Essentials of Model Rocketry Workshop (IN-SPACe 2026).',
      },
      {
        src: '/img/gallery/technical-panel.webp',
        alt: 'Panel discussion inside auditorium',
        caption: 'Auditorium panel session with invited aerospace experts.',
      },
      {
        src: '/img/gallery/seminar-hall.webp',
        alt: 'Technical presentation inside seminar hall',
        caption: 'Technical seminar session inside the hall.',
      },
    ],
  },
  {
    id: 'research-workshops',
    tag: 'Events',
    title: 'Research Day, Outreach & Workshops',
    desc: 'Student hardware showcases, LAUNCHPAD induction sessions, hands-on robotics and CAD workshops, and campus exhibitions at CBIT.',
    images: [
      {
        src: '/img/gallery/research-day-demo.webp',
        alt: 'Students demonstrating CanSat and electronics at Research Day',
        caption: 'Showcasing CanSat and aerospace hardware at CBIT Research Day.',
      },
      {
        src: '/img/gallery/workshop-build.webp',
        alt: 'Students collaborating during hands-on build workshop',
        caption: 'Hands-on student hardware build workshop.',
      },
      {
        src: '/img/gallery/robotic-arm-workshop.webp',
        alt: 'Students assembling robotic arm kit',
        caption: 'Robotic arm assembly and wiring session.',
      },
      {
        src: '/img/gallery/exhibition-campus.webp',
        alt: 'Campus exhibition and outreach crowd',
        caption: 'Campus aerospace demonstration and outreach.',
      },
      {
        src: '/img/gallery/classroom-session.webp',
        alt: 'Classroom workshop session',
        caption: 'Classroom induction session on aerospace fundamentals.',
      },
      {
        src: '/img/gallery/cad-lab-session.webp',
        alt: 'Students attending computer lab workshop',
        caption: 'Computer lab technical workshop at CBIT.',
      },
      {
        src: '/img/gallery/event-registration.webp',
        alt: 'Event registration desk with participants',
        caption: 'Participant check-in during a campus event.',
      },
    ],
  },
  {
    id: 'rpl-rocketry',
    tag: 'RPL',
    title: 'RPL: Rocketry & Project ARKA',
    desc: 'Launch tests, pre-flight field preparations, night operations, and technical briefings around the ARKA launch vehicle.',
    images: [
      {
        src: '/img/gallery/rocket-launch.webp',
        alt: 'Model rocket launching upward with smoke plume',
        caption: 'Outdoor model rocket launch leaving the pad.',
      },
      {
        src: '/img/gallery/arka-rocket-night.webp',
        alt: 'Team holding ARKA rocket at night launch event',
        caption: 'Team holding Project ARKA during night field operations.',
      },
      {
        src: '/img/gallery/rocket-field-prep.webp',
        alt: 'Field preparation before launch test',
        caption: 'Pre-flight vehicle preparation on the test field.',
      },
      {
        src: '/img/gallery/arka-cansat-briefing.webp',
        alt: 'Presenting ARKA rocket and CanSat system together',
        caption: 'ARKA launch vehicle and CanSat showcased together.',
      },
      {
        src: '/img/gallery/arka-briefing-1.webp',
        alt: 'Team ASTRA briefing dignitary on ARKA rocket',
        caption: 'Technical briefing on Project ARKA architecture.',
      },
      {
        src: '/img/gallery/arka-briefing-2.webp',
        alt: 'Team ASTRA discussing ARKA rocket structure',
        caption: 'Hardware walkthrough of the ARKA launch vehicle.',
      },
    ],
  },
  {
    id: 'dart-drones-rovers',
    tag: 'Team DART',
    title: 'Team DART: Drones & Rovers',
    desc: 'VTOL airframes, multirotor avionics integration, and outdoor rover field demonstrations and mobility testing.',
    images: [
      {
        src: '/img/gallery/nidar-drones-banner.webp',
        alt: 'ASTRA drones displayed in front of NIDAR banner',
        caption: 'Unmanned aerial platforms displayed at NIDAR 2026.',
      },
      {
        src: '/img/gallery/vtol-drone-closeup.webp',
        alt: 'Fixed-wing VTOL drone prototype',
        caption: 'Fixed-wing VTOL drone airframe built by Team DART.',
      },
      {
        src: '/img/gallery/drone-avionics-bench.webp',
        alt: 'Quadcopter drone avionics wiring on workbench',
        caption: 'Workbench wiring and flight electronics integration.',
      },
      {
        src: '/img/gallery/rover-field-demo.webp',
        alt: 'Rover field demonstration in front of audience',
        caption: 'Live outdoor rover demonstration.',
      },
      {
        src: '/img/gallery/rover-ground-test.webp',
        alt: 'Outdoor ground test of rover',
        caption: 'Rover ground mobility and remote control testing.',
      },
    ],
  },
  {
    id: 'sat-hardware',
    tag: 'Team Satellite',
    title: 'Team Satellite: CanSat & CubeSat Hardware',
    desc: 'Flight assemblies, modular stacked avionics bays, sensor integration, and benchtop CubeSat prototype testing.',
    images: [
      {
        src: '/img/gallery/cansat-orange-white.webp',
        alt: 'Orange and white CanSat assembly',
        caption: 'Assembled orange-and-white CanSat structure.',
      },
      {
        src: '/img/gallery/cansat-avionics-1.webp',
        alt: 'Internal CanSat avionics stack',
        caption: 'Internal stacked PCB and electronics chassis.',
      },
      {
        src: '/img/gallery/cansat-avionics-2.webp',
        alt: 'Close-up of CanSat stacked electronics layers',
        caption: 'Close-up of internal wiring, power, and sensor bay.',
      },
      {
        src: '/img/gallery/cubesat-electronics.webp',
        alt: 'CubeSat prototype internal electronics',
        caption: 'CubeSat frame with onboard microcontroller modules.',
      },
      {
        src: '/img/gallery/cubesat-module-bench.webp',
        alt: 'CubeSat LED telemetry module on lab bench',
        caption: 'Benchtop CubeSat prototype testing.',
      },
    ],
  },
  {
    id: 'team-astra',
    tag: 'Team ASTRA',
    title: 'Chaitanya ASTRA Team',
    desc: 'Group moments from CBIT, the 2026–27 Core Committee, campus visits including IIT Hyderabad, and national competition squads.',
    images: [
      {
        src: '/img/team-group.webp',
        alt: 'Chaitanya ASTRA team group photo with banner, drone, and ARKA rocket',
        caption: 'Chaitanya ASTRA with banner, drone, and ARKA rocket at CBIT.',
      },
      {
        src: '/img/social/ig-core-committee.webp',
        alt: 'Chaitanya ASTRA Core Committee 2026-27 official team photo',
        caption: 'Core Committee 2026–27.',
      },
      {
        src: '/img/gallery/team-squad-rover.webp',
        alt: 'Chaitanya ASTRA squad in black tees standing with rover',
        caption: 'Team ASTRA squad behind the rover on campus.',
      },
      {
        src: '/img/gallery/team-iith.webp',
        alt: 'Chaitanya ASTRA team members at IIT Hyderabad',
        caption: 'Team ASTRA visiting IIT Hyderabad.',
      },
      {
        src: '/img/gallery/team-banner-outdoor.webp',
        alt: 'Team ASTRA outdoor group photo holding banner and certificates',
        caption: 'Team members holding banner and competition certificates.',
      },
      {
        src: '/img/gallery/team-passes-circle.webp',
        alt: 'Team members holding event passes in a circle',
        caption: 'Competition squad passes.',
      },
    ],
  },
];

export default function GalleryPage() {
  return (
    <div className="bg-black min-h-screen pt-28 pb-20">
      <h1 className="sr-only">Chaitanya ASTRA Gallery</h1>
      <GalleryExplorer groups={galleryGroups} />
    </div>
  );
}
