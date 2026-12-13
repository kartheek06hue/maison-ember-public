import { Action, PageIntro, ReservationCta } from '@/components/editorial';
import { Photo } from '@/components/photo';
import { photos } from '@/lib/photos';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta('Our Story', 'Step inside the fictional Maison Ember kitchen and discover the ideas behind its Mumbai-inspired menu and warm dining room.');

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="Our story" description="A fictional dining house imagined for Mumbai, built around the warmth of a live hearth.">
        A house built <em>around fire.</em>
      </PageIntro>
      <section className="frame story-grid">
        <Photo photo={photos.fire} sizes="(max-width: 760px) 95vw, 44vw" />
        <div className="story-copy">
          <p className="eyebrow line-label">The beginning</p>
          <h2>Two kitchens, <em>one hearth.</em></h2>
          <p>Maison Ember began with a simple idea. What would a European dining room feel like if its kitchen had grown up with the flavours of Mumbai? Butter and spice share the same pan. Tamarind gives a familiar sauce a sharper edge. Everything returns to the fire.</p>
          <p>Seasonal produce sets the pace. We imagine green tomatoes in their tartest moment, corn blistered just before service and fennel softened over embers until sweet.</p>
        </div>
      </section>
      <section className="story-band">
        <div className="frame story-grid story-reverse">
          <Photo photo={photos.kitchen} sizes="(max-width: 760px) 95vw, 44vw" />
          <div className="story-copy">
            <p className="eyebrow line-label">The chef concept</p>
            <h2>Meet <em>Chef Mira.</em></h2>
            <p>Mira Sen is an imagined chef created for this portfolio demonstration. Her fictional kitchen works with the precision of a European brigade and the instinct of a home cook who knows when a dish needs more heat, acidity or time.</p>
            <p>Her favourite ingredient is smoke, used as sparingly as a pinch of salt.</p>
          </div>
        </div>
      </section>
      <section className="frame story-grid">
        <Photo photo={photos.service} sizes="(max-width: 760px) 95vw, 44vw" />
        <div className="story-copy">
          <p className="eyebrow line-label">Hospitality</p>
          <h2>Room to <em>linger.</em></h2>
          <p>The room is designed for an unhurried evening. Tables are generously spaced, conversation stays close and the light settles low enough to mark the end of the day.</p>
          <Action href="/gallery/" style="text">See the dining room</Action>
        </div>
      </section>
      <ReservationCta />
    </>
  );
}
