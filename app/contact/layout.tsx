import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Chaitanya ASTRA at CBIT for collaborations, sponsorships, events, or general queries.',
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
