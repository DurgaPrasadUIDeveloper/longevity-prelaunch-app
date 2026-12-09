import Link from 'next/link';
import { nextStep } from '@/data/horizon/shared';
import { bookHorizonCta } from '@/data/navigation';
import { bookingLink, homeAnchor } from '@/lib/routes';
import type { HorizonId } from '@/types/content';

interface NextStepCtaProps {
  horizon: HorizonId;
}

/** "From results to a plan." with Book and Explore My Health (Men and Women only). */
export function NextStepCta({ horizon }: NextStepCtaProps) {
  return (
    <section className="dd-next dd-wrap" data-adult-only="">
      <div>
        <h2>{nextStep.title}</h2>
        <p>{nextStep.text}</p>
      </div>
      <div className="dd-next-actions">
        <Link className="dd-button" href={bookingLink.horizon(horizon)}>
          {bookHorizonCta.label}
        </Link>
        <Link href={homeAnchor('myhealth')}>{nextStep.explore}</Link>
      </div>
    </section>
  );
}
