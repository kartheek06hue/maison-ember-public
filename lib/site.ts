import type { Metadata } from 'next';

export const restaurant = {
  name: 'Maison Ember',
  tagline: 'Where fire meets finesse.',
  location: 'Mumbai, India',
  email: 'hello@maisonember.example',
  hours: [
    { days: 'Tuesday – Thursday', service: '6:00 – 10:30 pm' },
    { days: 'Friday – Sunday', service: '6:00 – 11:00 pm' },
    { days: 'Monday', service: 'Closed' },
  ],
} as const;

export const navigation = [
  { href: '/menu/', label: 'Menu' },
  { href: '/about/', label: 'Our story' },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/contact/', label: 'Contact' },
] as const;

export function pageMeta(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: { title: `${title} | Maison Ember`, description },
  };
}
