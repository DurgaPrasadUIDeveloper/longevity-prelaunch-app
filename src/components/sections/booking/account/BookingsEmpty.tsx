import Link from 'next/link';
import { bookingLink } from '@/lib/routes';

/** Nothing booked yet, with ways in. */
export function BookingsEmpty({ text }: { text: string }) {
  return (
    <div className="empty">
      <p>{text}</p>
      <div className="row-btns">
        <Link className="btn" href={bookingLink.horizon()}>
          Book a Horizon
        </Link>
        <Link className="btn ghost" href={bookingLink.sessions()}>
          Book a session
        </Link>
      </div>
    </div>
  );
}
