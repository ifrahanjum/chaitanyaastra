import type { Metadata } from 'next';
import { Questrial } from 'next/font/google';
import { LenisProvider } from '@/lib/scroll';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ScrollToTop } from '@/components/ScrollToTop';
import Crosshair from '@/components/ui/Crosshair';
import './globals.css';

const questrial = Questrial({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-questrial',
});

const DEFAULT_SITE_URL = 'https://chaitanyaastra.vercel.app';
function getSafeMetadataBase(raw: string | undefined): URL {
  try {
    return new URL(raw?.trim() || DEFAULT_SITE_URL);
  } catch {
    return new URL(DEFAULT_SITE_URL);
  }
}

export const metadata: Metadata = {
  metadataBase: getSafeMetadataBase(process.env.NEXT_PUBLIC_SITE_URL),
  title: {
    default: 'Chaitanya ASTRA | Aerospace Technologies and Research Applications',
    template: '%s | Chaitanya ASTRA',
  },
  description:
    'Chaitanya ASTRA is a student-led aerospace and space technology club at CBIT, formed in September 2022 and now 75+ members strong. Building rockets, satellites, drones, and rovers.',
  keywords: ['Chaitanya ASTRA', 'ASTRA', 'Aerospace', 'Rocketry', 'Satellites', 'CanSat', 'CubeSat', 'Drones', 'Rovers', 'CBIT'],
  openGraph: {
    type: 'website',
    siteName: 'Chaitanya ASTRA',
    title: 'Chaitanya ASTRA | Aerospace Technologies and Research Applications',
    description:
      'Student-led aerospace and space technology club at CBIT building real rockets, satellites, drones, and rovers.',
    images: [{ url: '/img/section-a.webp', width: 1200, height: 630, alt: 'Chaitanya ASTRA Aerospace Club' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chaitanya ASTRA | Aerospace Technologies and Research Applications',
    description:
      'Student-led aerospace and space technology club at CBIT building real rockets, satellites, drones, and rovers.',
    images: ['/img/section-a.webp'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={questrial.variable}>
      <body className="antialiased min-h-screen flex flex-col bg-black text-white">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <LenisProvider>
          <Crosshair
            color="#ffffff"
            targetEffect="lock"
            thickness={1}
            opacity={0.85}
            smoothing={0.25}
            showCoordinates
            blendMode="difference"
          />
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-grow">
            {children}
          </main>
          <Footer />
          <ScrollToTop />
        </LenisProvider>
      </body>
    </html>
  );
}
