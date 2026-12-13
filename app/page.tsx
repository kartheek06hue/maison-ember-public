import { ArrowUpRight, Flame } from 'lucide-react';
import Link from 'next/link';
import { Hours } from '@/components/chrome';
import { Action, ScrollToStory } from '@/components/editorial';
import { Photo } from '@/components/photo';
import { menu, priceInINR } from '@/lib/menu';
import { photos } from '@/lib/photos';

const signatures = [
  { id: 'corn', photo: photos.corn },
  { id: 'seabass', photo: photos.seabass },
  { id: 'chocolate', photo: photos.chocolate },
] as const;

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <Photo photo={photos.hero} className="hero-photo" priority decorative />
        <div className="frame hero-layout">
          <div className="hero-content">
            <p className="eyebrow line-label">Contemporary fine dining · Mumbai</p>
            <h1 id="home-title">Where fire<br />meets <em>finesse.</em></h1>
            <p className="hero-description">A live-fire kitchen, European technique, and the unmistakable warmth of Mumbai.</p>
            <div className="hero-actions">
              <Action href="/menu/">Explore the menu</Action>
              <Action href="/reservations/" style="outline">Reserve a table</Action>
            </div>
          </div>
          <div className="hero-foot">
            <ScrollToStory />
            <span>Portfolio demonstration</span>
          </div>
        </div>
      </section>

      <section className="home-intro" id="introduction">
        <div className="frame intro-grid">
          <div>
            <p className="eyebrow line-label">The Maison Ember story</p>
            <h2>A little smoke.<br /><em>A lot of soul.</em></h2>
          </div>
          <div className="intro-body">
            <p>At Maison Ember, the evening begins at the hearth. European technique meets the ingredients and memories of an Indian kitchen, from the sweetness of corn over coals to the perfume of cardamom at the end of dinner.</p>
            <Action href="/about/" style="text">Discover our story</Action>
          </div>
        </div>
      </section>

      <section className="signatures">
        <div className="frame">
          <div className="section-header">
            <div>
              <p className="eyebrow line-label">From the kitchen</p>
              <h2>House <em>signatures.</em></h2>
            </div>
            <Action href="/menu/" style="text">View the full menu</Action>
          </div>
          <div className="signature-grid">
            {signatures.map(({ id, photo }) => {
              const dish = menu.find((item) => item.id === id);
              if (!dish) return null;
              return (
                <article key={id} className="signature">
                  <Photo photo={photo} sizes="(max-width: 620px) 94vw, (max-width: 820px) 46vw, 30vw" />
                  <div className="signature-title"><h3>{dish.name}</h3><span>{priceInINR(dish.price)}</span></div>
                  <p>{dish.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="home-experience">
        <div className="frame experience-grid">
          <Photo photo={photos.corner} sizes="(max-width: 760px) 95vw, 53vw" className="experience-photo" />
          <div className="experience-copy">
            <p className="eyebrow line-label">The dining room</p>
            <h2>Stay a little <em>longer.</em></h2>
            <p>Low light, warm walnut and a table set with care. Settle in for a slow dinner, with enough room between courses for a good conversation.</p>
            <Action href="/gallery/" style="text">Step inside</Action>
          </div>
        </div>
      </section>

      <section className="home-hours">
        <div className="frame hours-grid">
          <div>
            <p className="eyebrow line-label">Dinner service</p>
            <h2>Join us <em>after dark.</em></h2>
            <p>Mumbai, India · Fictional dining concept</p>
            <Link prefetch={false} className="text-link" href="/contact/">Find us <ArrowUpRight size={16} aria-hidden /></Link>
          </div>
          <Hours />
        </div>
      </section>

      <section className="closing-cta">
        <div className="frame">
          <Flame className="cta-icon" size={33} strokeWidth={1.25} aria-hidden />
          <h2>There’s a seat <em>for you.</em></h2>
          <p>For a celebration, a quiet evening, or simply something worth lingering over.</p>
          <Action href="/reservations/">Reserve a table</Action>
        </div>
      </section>
    </>
  );
}
