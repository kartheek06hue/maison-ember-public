'use client';

import { ArrowUpRight, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { navigation } from '@/lib/site';

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const isCurrent = (href: string) => pathname.replace(/\/$/, '') === href.replace(/\/$/, '');
  const links = navigation.map(({ href, label }) => (
    <Link prefetch={false} key={href} href={href} aria-current={isCurrent(href) ? 'page' : undefined} onClick={() => setOpen(false)}>
      {label}
    </Link>
  ));

  return (
    <nav
      aria-label="Primary"
      className="header-navigation"
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="desktop-navigation">{links}</div>
      <Link prefetch={false} href="/reservations/" className="button button-outline header-book" aria-current={isCurrent('/reservations/') ? 'page' : undefined}>
        Reserve a table <ArrowUpRight size={15} aria-hidden />
      </Link>
      <button
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        type="button"
        className="mobile-toggle"
        onClick={() => setOpen((value) => !value)}
        ref={toggle}
      >
        {open ? <X size={25} aria-hidden /> : <Menu size={25} aria-hidden />}
      </button>
      <div id="mobile-navigation" className="mobile-navigation" hidden={!open}>
        {links}
        <Link prefetch={false} href="/reservations/" aria-current={isCurrent('/reservations/') ? 'page' : undefined} onClick={() => setOpen(false)}>
          Reserve a table <ArrowUpRight size={16} aria-hidden />
        </Link>
      </div>
    </nav>
  );
}
