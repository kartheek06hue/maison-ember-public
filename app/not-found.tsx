import { Action, PageIntro } from '@/components/editorial';

export default function NotFound() {
  return (
    <>
      <PageIntro eyebrow="Page unavailable" description="That page couldn’t be found.">A wrong turn.</PageIntro>
      <div className="frame pb-20"><Action href="/" style="dark">Back to Maison Ember</Action></div>
    </>
  );
}
