import { Flame } from 'lucide-react';
import Link from 'next/link';
import { Navigation } from '@/components/navigation';
import { navigation, restaurant } from '@/lib/site';

function Wordmark() {
  return (
    <Link prefetch={false} href="/" className="wordmark" aria-label="Maison Ember home">
      <Flame size={25} strokeWidth={1.35} aria-hidden />
      <span>Maison<span className="wordmark-gap"> Ember</span></span>
    </Link>
  );
}

export function Hours({ className = '' }: { className?: string }) {
  return (
    <dl className={`hours ${className}`}>
      {restaurant.hours.map(({ days, service }) => (
        <div key={days}><dt>{days}</dt><dd>{service}</dd></div>
      ))}
    </dl>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="frame header-inner">
        <Wordmark />
        <Navigation />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="frame">
        <div className="footer-grid">
          <div>
            <Wordmark />
            <p>Contemporary European dining.<br />Inspired by Mumbai, India.</p>
          </div>
          <nav aria-label="Footer">
            <h2 className="eyebrow">Explore</h2>
            {navigation.map(({ href, label }) => <Link prefetch={false} key={href} href={href}>{label}</Link>)}
            <Link prefetch={false} href="/reservations/">Reservations</Link>
          </nav>
          <div>
            <h2 className="eyebrow">Dinner service</h2>
            <Hours />
          </div>
        </div>
        <div className="footer-note">
          <span>Maison Ember · Portfolio demonstration</span>
          <span>Fictional restaurant. No bookings or messages are sent.</span>
        </div>
      </div>
    </footer>
  );
}
