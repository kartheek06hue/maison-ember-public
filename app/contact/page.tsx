import { Hours } from '@/components/chrome';
import { ContactForm, WhatsAppDemo } from '@/components/contact-form';
import { PageIntro } from '@/components/editorial';
import { Photo } from '@/components/photo';
import { photos } from '@/lib/photos';
import { pageMeta, restaurant } from '@/lib/site';

export const metadata = pageMeta('Contact', 'See fictional location and dinner hours, and try the Maison Ember contact and WhatsApp enquiry demonstrations.');

export default function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Contact" description="Explore our fictional location and dinner hours, or try a sample enquiry.">
        Get <em>in touch.</em>
      </PageIntro>
      <div className="frame service-grid">
        <ContactForm />
        <aside className="service-aside" aria-label="Demonstration details">
          <Photo photo={photos.corner} sizes="(max-width: 800px) 95vw, 34vw" />
          <div className="aside-copy">
            <p className="eyebrow line-label">Demonstration details</p>
            <h2>An imagined address</h2>
            <p>Ember Court, a fictional lane in Mumbai, India. There’s no venue at this address.</p>
            <p className="demo-email">{restaurant.email} <span>(demo email)</span></p>
            <Hours />
            <WhatsAppDemo />
          </div>
        </aside>
      </div>
    </>
  );
}
