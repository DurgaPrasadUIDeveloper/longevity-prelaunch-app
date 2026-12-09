import Link from 'next/link';
import type { DoneFact } from '@/lib/booking/checkout';
import { routes } from '@/lib/routes';

export interface DoneState {
  ref: string;
  free: boolean;
  /** The whole "We have sent your …" sentence. */
  text: string;
  facts: DoneFact[];
}

/** The confirmation that replaces the checkout once paid (or the request is sent). */
export function CheckoutDone({ ref, free, text, facts }: DoneState) {
  return (
    <main className="wrap" id="main" data-page="checkout">
      <div className="done-box">
        <p className="meta" style={{ margin: '0 0 10px' }}>
          Booking reference
        </p>
        <p className="ref">{ref}</p>
        <h1>{free ? 'Request sent.' : 'You are booked.'}</h1>
        <p>{text}</p>
        {facts.length > 0 && (
          <dl className="done-l">
            {facts.map((f, i) => (
              <div key={i}>
                <dt>{f.term}</dt>
                <dd>
                  {f.visits
                    ? f.visits.map((v, k) => (
                        <span className="done-v" key={k}>
                          <b>{v.time}</b>
                          {` ${v.label}`}
                        </span>
                      ))
                    : f.text}
                </dd>
              </div>
            ))}
          </dl>
        )}
        <Link className="btn" href={`${routes.account}#bookings`}>
          View my bookings
        </Link>
      </div>
    </main>
  );
}
