import { Hours } from '@/components/chrome';
import { PageIntro } from '@/components/editorial';
import { Photo } from '@/components/photo';
import { ReservationForm } from '@/components/reservation-form';
import { photos } from '@/lib/photos';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta('Reservations', 'Try the Maison Ember reservation demonstration. Choose a dinner date, time, and party size. No real booking is created.');

export default function ReservationsPage() {
  return (
    <>
      <PageIntro eyebrow="Reservations" description="Try the reservation experience for dinner at our fictional restaurant. No actual booking is created.">
        A table <em>for the evening.</em>
      </PageIntro>
      <div className="frame service-grid">
        <ReservationForm />
        <aside className="service-aside" aria-label="Dinner service">
          <Photo photo={photos.service} sizes="(max-width: 800px) 95vw, 34vw" />
          <div className="aside-copy">
            <p className="eyebrow line-label">Dinner service</p>
            <Hours />
            <p>Dinner times are in Mumbai local time (IST). Try a date within the next 90 days for up to eight guests.</p>
          </div>
        </aside>
      </div>
    </>
  );
}
