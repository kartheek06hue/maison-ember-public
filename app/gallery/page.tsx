import { PageIntro, ReservationCta } from '@/components/editorial';
import { GalleryView, type GalleryEntry } from '@/components/gallery-view';
import { photos } from '@/lib/photos';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta('Gallery', 'See the imagined Maison Ember dining room, live-fire kitchen, and signature plates in a gallery of original concept imagery.');

const entries: readonly GalleryEntry[] = [
  { photo: photos.hero, caption: 'The dining room' },
  { photo: photos.corn, caption: 'Ember-roasted corn' },
  { photo: photos.service, caption: 'Dinner by candlelight' },
  { photo: photos.kitchen, caption: 'Finishing touches' },
  { photo: photos.seabass, caption: 'Saffron beurre blanc seabass' },
  { photo: photos.drink, caption: 'Kokum at dusk' },
  { photo: photos.corner, caption: 'A table for two' },
  { photo: photos.chocolate, caption: 'Dark chocolate & cardamom' },
  { photo: photos.fire, caption: 'At the hearth' },
];

export default function GalleryPage() {
  return (
    <>
      <PageIntro dark eyebrow="Gallery" description="A look around the imagined dining room, from the hearth to the last course.">
        After <em>the lights dim.</em>
      </PageIntro>
      <section className="gallery-section" aria-label="Maison Ember concept imagery">
        <div className="frame"><GalleryView entries={entries} /></div>
      </section>
      <ReservationCta />
    </>
  );
}
