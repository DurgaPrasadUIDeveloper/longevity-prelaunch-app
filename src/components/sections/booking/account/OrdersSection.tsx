'use client';

import { InlineIcon } from '@/components/ui/InlineIcon';
import { useAccount } from '@/hooks/useAccount';
import { count, myStatus, orderStatus, plain } from '@/lib/booking/account';
import { inr } from '@/lib/booking/rules';
import { fmtDate } from '@/lib/booking/time';
import { BookingsEmpty } from './BookingsEmpty';
import { MrYodaLink } from './MrYodaLink';
import { MyOrderSteps } from './MyOrderSteps';

interface OrdersSectionProps {
  /** The order shown open. */
  openOd: string | null;
  setOpenOd: (ref: string | null) => void;
}

/** Every order, newest first as saved, each opening to its lines, Print receipt and View booking. */
export function OrdersSection({ openOd, setOpenOd }: OrdersSectionProps) {
  const { u, mine, printReceipt } = useAccount();
  if (!mine.length) return <BookingsEmpty text="No orders yet." />;
  return (
    <div className="ods">
      {mine.map((b) => {
        const st = orderStatus(b);
        const ex = openOd === b.ref;
        return (
          <article className={`od${ex ? ' ex' : ''}`} key={b.ref}>
            <button
              type="button"
              className="od-h"
              data-od={b.ref}
              aria-expanded={ex}
              onClick={() => setOpenOd(ex ? null : b.ref)}
            >
              <span className="od-m">
                <b>{b.ref}</b>
                <span className={`pill ${st[1]}`}>{st[0]}</span>
                <small>
                  {`Placed ${fmtDate(b.made)} · ${count(b.items.length, 'item', 'items')}${b.items.some((it) => it.type === 'addon') ? ' · also in your Mr Yoda app' : ''}`}
                </small>
              </span>
              <span className="od-p">{inr(b.total)}</span>
              <InlineIcon name="expand_more" />
            </button>
            {ex && (
              <div className="od-b">
                {b.items.map((it, i) => (
                  <div className="it" key={i}>
                    <div>
                      {it.name}
                      {it.type === 'addon' && <span className="my-by">Fulfilled by Mr Yoda</span>}
                      <small>
                        {[it.guest && it.type !== 'card' ? 'For ' + it.guest : '', plain(it.when)]
                          .filter(Boolean)
                          .join(' · ')}
                      </small>
                      {it.type === 'addon' && !b.cancelReq && (
                        <>
                          <MyOrderSteps step={myStatus(it, b, u).i} />
                          <div className="acts">
                            <MrYodaLink bookingRef={b.ref} />
                          </div>
                        </>
                      )}
                    </div>
                    <div className="cp">{it.type === 'request' ? 'No charge' : inr(it.paid)}</div>
                  </div>
                ))}
                <div className="tot-l">
                  <span>Paid, excluding GST</span>
                  <span className="price">{inr(b.total)}</span>
                </div>
                <div className="acts">
                  <a className="lk" href="#bookings">
                    View booking
                  </a>
                  <button
                    type="button"
                    className="lk"
                    data-print={b.ref}
                    onClick={() => printReceipt(b)}
                  >
                    Print receipt
                  </button>
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
