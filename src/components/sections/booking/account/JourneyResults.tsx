import Link from 'next/link';
import { mh } from '@/lib/booking/account';
import { bookingLink } from '@/lib/routes';
import type { Booking } from '@/types/booking';
import { ExtLink } from './ExtLink';

/** After the visit: what each item gives you, the report in My Health and a results call. */
export function JourneyResults({ b }: { b: Booking }) {
  const seen = b.items
    .map((x, j) => (x.type === 'horizon' ? b.ref + ':' + j : ''))
    .filter(Boolean)
    .join(' ');
  return (
    <>
      <div className="its">
        {b.items
          .filter((it) => it.type !== 'card')
          .map((it, k) => (
            <div className="it" key={k}>
              <div>
                {it.name}
                {it.type === 'addon' && <span className="pend">Results after your visit</span>}
                <small>
                  {it.type === 'horizon'
                    ? 'Signed report printed for you and kept in My Health'
                    : it.type === 'addon'
                      ? 'Reaches My Health when ready, and your physician follows up'
                      : 'Done'}
                </small>
              </div>
            </div>
          ))}
      </div>
      <div className="btns">
        <ExtLink href={mh('reports', b.ref)} cls="btn" seen={seen}>
          View your report in My Health
        </ExtLink>
        <ExtLink href={mh('care')} cls="btn ghost">
          Book a results call
        </ExtLink>
      </div>
      <div className="acts">
        <Link className="lk" href={bookingLink.sessions()}>
          Book a recovery session
        </Link>
      </div>
    </>
  );
}
