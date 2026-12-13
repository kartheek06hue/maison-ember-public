import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';

export function Action({ href, children, style = 'gold' }: {
  href: string;
  children: ReactNode;
  style?: 'gold' | 'outline' | 'text' | 'dark';
}) {
  return (
    <Link prefetch={false} href={href} className={style === 'text' ? 'text-link' : `button button-${style}`}>
      {children}
      {style === 'text' ? <ArrowRight size={17} aria-hidden /> : <ArrowUpRight size={16} aria-hidden />}
    </Link>
  );
}

export function PageIntro({ eyebrow, children, description, dark = false }: {
  eyebrow: string;
  children: ReactNode;
  description: string;
  dark?: boolean;
}) {
  return (
    <section className={`page-intro ${dark ? 'page-intro-dark' : ''}`}>
      <div className="frame">
        <p className="eyebrow line-label">{eyebrow}</p>
        <h1>{children}</h1>
        <p className="intro-description">{description}</p>
      </div>
    </section>
  );
}

export function ScrollToStory() {
  return <a className="hero-scroll" href="#introduction"><ArrowDown size={17} aria-hidden /> Explore the house</a>;
}

export function ReservationCta() {
  return (
    <section className="closing-cta">
      <div className="frame">
        <p className="eyebrow line-label">Reservations</p>
        <h2>There’s a seat <em>for you.</em></h2>
        <p>For a celebration, a quiet evening, or simply something worth lingering over.</p>
        <Action href="/reservations/">Reserve a table</Action>
      </div>
    </section>
  );
}
