import Link from 'next/link';
import { bookingLink } from '@/lib/routes';

/** An empty visit: say so, with ways in, instead of asking to sign in first. */
export function CheckoutEmpty() {
  return (
    <main className="wrap" id="main" data-page="checkout">
      <h1 className="co-h">Checkout.</h1>
      <div className="done-box" style={{ textAlign: 'left', padding: '40px 0 120px' }}>
        <h2 style={{ fontSize: 28 }}>Your visit is empty.</h2>
        <p style={{ margin: '12px 0 28px' }}>
          Book a Horizon assessment or a single session, then come back here to pay.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link className="btn" href={bookingLink.horizon()}>
            Book your Horizon
          </Link>
          <Link className="btn ghost" href={bookingLink.sessions()}>
            Book a session
          </Link>
        </div>
      </div>
    </main>
  );
}
