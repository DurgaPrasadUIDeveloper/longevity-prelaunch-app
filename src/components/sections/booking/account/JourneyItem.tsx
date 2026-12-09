'use client';

import { InlineIcon } from '@/components/ui/InlineIcon';
import { HELP } from '@/data/booking/account';
import { useAccount } from '@/hooks/useAccount';
import { whenOf, type BookedTime } from '@/lib/booking/account';
import { inr } from '@/lib/booking/rules';
import { hoursTo } from '@/lib/booking/time';
import type { Booking, PaidItem } from '@/types/booking';
import { BookingPicker } from './BookingPicker';
import { Lines } from './Lines';
import { MrYodaLink } from './MrYodaLink';

interface JourneyItemProps {
  b: Booking;
  it: PaidItem;
  i: number;
  /** This item's times (Change time shows only before the visit). */
  times: BookedTime[];
  beforeVisit: boolean;
}

/** One line of a booking: when, who for, Change time, and the lounge doctor's review note. */
export function JourneyItem({ b, it, i, times, beforeVisit }: JourneyItemProps) {
  const { open, setOpen } = useAccount();
  const forG = it.guest ? ` · for ${it.guest}` : '';
  const sub =
    it.type === 'addon'
      ? (it.labWin != null ? it.when : 'Home collection · Mr Yoda calls you to fix a time') +
        forG +
        '<br>Fulfilled by Mr Yoda. Track it in your Mr Yoda app with the same mobile number.'
      : it.type === 'request'
        ? (it.when || 'Request') + ' · our care team calls you' + forG
        : 'day' in it && it.day && it.m != null
          ? whenOf({ day: it.day, m: it.m }, it) + forG
          : it.when + forG;
  const flag = !!it.screen && ['review', 'high'].includes(it.screen.state);
  const acts = [
    ...(it.type === 'addon' && !b.cancelReq ? [<MrYodaLink key="my" bookingRef={b.ref} />] : []),
    ...(beforeVisit && !b.cancelReq
      ? times.map((t) =>
          hoursTo(t.obj) < 24 ? (
            <span className="lk-off" key={t.key}>
              {`Less than 24 hours to go. To change the time, call ${HELP.phone}.`}
            </span>
          ) : (
            <button
              type="button"
              className="lk"
              key={t.key}
              data-chg={`${b.ref}|${t.key}`}
              onClick={() =>
                setOpen(
                  open && open.key === t.key && open.kind === 'chg'
                    ? null
                    : { ref: b.ref, key: t.key, kind: 'chg' },
                )
              }
            >
              Change time
            </button>
          ),
        )
      : []),
  ];
  const picking = open && open.ref === b.ref && open.kind === 'chg' && open.key === `${i}`;
  return (
    <div className="it">
      <div>
        {it.name}
        <small>
          <Lines text={sub} />
          {flag && (
            <>
              <br />
              <span className="hq-flag">
                <InlineIcon name="info" />
                Lounge doctor review before use. The doctor may suggest another session, or refund
                it in full if declined.
              </span>
            </>
          )}
        </small>
      </div>
      <div className="cp">{inr(it.paid)}</div>
      {acts.length > 0 && <div className="acts">{acts}</div>}
      {picking && <BookingPicker b={b} tkey={open.key} />}
    </div>
  );
}
