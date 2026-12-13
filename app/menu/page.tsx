import { MenuBrowser } from '@/components/menu-browser';
import { PageIntro, ReservationCta } from '@/components/editorial';
import { menu } from '@/lib/menu';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta('Dinner Menu', 'Explore the fictional Maison Ember dinner menu, with hearth-cooked starters, mains, desserts, zero-proof drinks, and INR prices.');

export default function MenuPage() {
  return (
    <>
      <PageIntro eyebrow="The dinner menu" description="European technique, Indian flavours and the quiet influence of a live hearth.">
        From <em>the fire.</em>
      </PageIntro>
      <div className="frame menu-frame">
        <MenuBrowser dishes={menu} />
      </div>
      <ReservationCta />
    </>
  );
}
