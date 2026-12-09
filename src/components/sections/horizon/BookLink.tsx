import Link from 'next/link';
import { bookHorizonCta } from '@/data/navigation';
import { bookingLink } from '@/lib/routes';
import type { HorizonId } from '@/types/content';

interface BookLinkProps {
  horizon: HorizonId;
  /** "open-register-hdr" (header booking bar) or "open-register-hero" (hero). */
  id: string;
}

/**
 * "Book your Horizon" in the header bar and the hero: a link to this Horizon on the booking page. It sits in the
 * `.dd-register-picker` box the static site's CSS styles (there it was a <summary> that redirected on click).
 */
export function BookLink({ horizon, id }: BookLinkProps) {
  return (
    <div className="dd-register-picker">
      <Link id={id} href={bookingLink.horizon(horizon)}>
        {bookHorizonCta.label}
      </Link>
    </div>
  );
}
