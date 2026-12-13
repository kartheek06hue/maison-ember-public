import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Footer, Header } from '@/components/chrome';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Maison Ember | Where fire meets finesse', template: '%s | Maison Ember' },
  description: 'Maison Ember is a fictional Mumbai-inspired fine-dining concept with contemporary European cooking, Indian influences, and a live-fire kitchen.',
  applicationName: 'Maison Ember',
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    siteName: 'Maison Ember',
    title: 'Maison Ember | Where fire meets finesse',
    description: 'A fictional fine-dining house inspired by the flavours and evenings of Mumbai.',
    locale: 'en_IN',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <a className="skip-link" href="#content">Skip to content</a>
        <Header />
        <main id="content" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
