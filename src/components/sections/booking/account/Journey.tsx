'use client';

import type { ReactNode } from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { HELP, PREP } from '@/data/booking/account';
import { MAP_URL } from '@/data/booking/rules';
import { useAccount } from '@/hooks/useAccount';
import { requestCancellation } from '@/lib/api/orders';
import { downloadIcs, forceAfter, forWho, timedOf, whenOf } from '@/lib/booking/account';
import { inr } from '@/lib/booking/rules';
import { dayLabel, hoursTo, todayKey } from '@/lib/booking/time';
import type { Booking } from '@/types/booking';
import { JourneyItem } from './JourneyItem';
import { JourneyResults } from './JourneyResults';
import { Lines } from './Lines';

/** One booking as a journey: Booked, Get ready, Your visit, Your results; then its lines and total. */
export function Journey({ b }: { b: Booking }) {
  const { u, all, who, open, setOpen } = useAccount();
  const fw = (it: Booking['items'][number]) => forWho(it, u, who);
  const TT = timedOf(b);
  const mineT = TT.filter((t) => fw(b.items[+t.key]));
  const T = mineT.length ? mineT : TT;
  const hz =
    b.items.find((i) => i.type === 'horizon' && fw(i)) ||
    (who === 'all' ? b.items.find((i) => i.type === 'horizon') : undefined);
  const first = T[0];
  const lastDay = T.length
    ? T.map((t) => t.obj.day)
        .sort()
        .slice(-1)[0]
    : null;
  const today = todayKey();
  const stage = b.cancelReq
    ? 1
    : forceAfter() || (first && first.obj.day < today)
      ? 3
      : first && first.obj.day === today
        ? 2
        : 1;
  const named =
    hz ||
    b.items.find((i) => i.type !== 'card' && fw(i)) ||
    b.items.find((i) => i.type !== 'card') ||
    b.items[0];
  const title = named.name + (who !== 'all' && hz?.guest ? ` · ${hz.guest}` : '');
  const prep: readonly string[] = hz ? PREP.horizon : PREP.session;
  const hzDay =
    hz && hz.type === 'horizon' && hz.day && hz.m != null ? { day: hz.day, m: hz.m } : null;
  const cancelOpen = open && open.ref === b.ref && open.kind === 'cancel';

  const ready = b.cancelReq ? null : (
    <>
      <ul className="chk">
        {prep.map((p, i) => (
          <li key={i}>
            <InlineIcon name="check" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
      <div className="acts">
        <a className="lk" href={MAP_URL} target="_blank" rel="noopener">
          Directions
        </a>
        {T.length > 0 && (
          <button type="button" className="lk" data-ics={b.ref} onClick={() => downloadIcs(b)}>
            Add to calendar
          </button>
        )}
        <button
          type="button"
          className="lk"
          data-cancel={b.ref}
          onClick={() => setOpen({ ref: b.ref, kind: 'cancel', key: '' })}
        >
          Cancel booking
        </button>
      </div>
      {cancelOpen &&
        (first && hoursTo(first.obj) < 48 ? (
          <div className="ask">
            <p>
              {
                'Your visit is less than 48 hours away, so it can no longer be cancelled online for a refund. Call us on '
              }
              <a href={`tel:${HELP.tel}`}>{HELP.phone}</a> and we will help.
            </p>
            <div className="row-btns">
              <button
                className="btn ghost sm"
                type="button"
                data-close=""
                onClick={() => setOpen(null)}
              >
                Keep my booking
              </button>
            </div>
          </div>
        ) : (
          <div className="ask">
            <p>{`Cancel ${b.ref}? Cancel up to 48 hours before for a full refund to the way you paid. We call you to confirm.`}</p>
            <div className="row-btns">
              <button
                className="btn sm"
                type="button"
                data-cancel-yes={b.ref}
                onClick={async () => {
                  await requestCancellation(all, b.ref);
                  setOpen(null);
                }}
              >
                Request cancellation
              </button>
              <button
                className="btn ghost sm"
                type="button"
                data-close=""
                onClick={() => setOpen(null)}
              >
                Keep my booking
              </button>
            </div>
          </div>
        ))}
      {b.changed && (
        <p className="note-ok">
          <InlineIcon name="check" />
          <span>New time saved. We confirm it by message.</span>
        </p>
      )}
    </>
  );
  const visitText = hz
    ? `About 150 minutes. Check in at reception, confirm your details and go through your health history. Reception gives you your Horizon wristband.${hz.type === 'horizon' && hz.meal ? ' ' + ((hz.m ?? 0) >= 600 ? 'Meal served before 7:45 PM.' : 'Your meal is ready after your visit.') : ''}`
    : 'Check in at reception, then your care team takes you to your room.';
  const after = hz
    ? 'Your physician takes you through every result before you leave. Your signed report is printed for you, and the same report opens in My Health.'
    : 'Book your next session whenever you like.';
  const stops: { h: string; s: string; x?: ReactNode }[] = [
    {
      h: 'Booked',
      s: `${b.ref} · paid ${inr(b.total)} · booked ${new Date(b.made).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`,
    },
    {
      h: 'Get ready',
      s: b.cancelReq
        ? 'Cancellation requested. We will call you to arrange it.'
        : hzDay
          ? whenOf(hzDay, hz)
          : first
            ? whenOf(first.obj)
            : 'Choose your visit times',
      x: ready,
    },
    { h: 'Your visit', s: visitText },
    {
      h: 'Your results',
      s:
        stage === 3
          ? hz
            ? 'Your signed report was printed for you and is in My Health.'
            : 'Thank you for visiting.'
          : after,
      x: stage === 3 ? <JourneyResults b={b} /> : null,
    },
  ];
  const cls = (i: number) => (i < stage ? 'stop done' : i === stage ? 'stop now' : 'stop later');

  return (
    <>
      <article className="jb">
        <div className="jb-h">
          <h2>{title}</h2>
          <span className="mute">
            {`${first ? dayLabel(first.obj.day) + (lastDay && lastDay !== first.obj.day ? ' to ' + dayLabel(lastDay) : '') : ''} · ${b.ref}`}
          </span>
        </div>
        {stops.map((st, i) => (
          <div className={cls(i)} key={st.h}>
            <span className="dot">{i < stage ? <InlineIcon name="check" /> : i + 1}</span>
            <div>
              <h3>{st.h}</h3>
              <p>
                <Lines text={st.s} />
              </p>
              {i === stage && st.x}
            </div>
          </div>
        ))}
      </article>
      <div className="its" style={{ margin: '-8px 0 28px' }}>
        {b.items.map((it, i) =>
          it.type === 'card' || !fw(it) ? null : (
            <JourneyItem
              key={i}
              b={b}
              it={it}
              i={i}
              times={T.filter((t) => t.key === `${i}`)}
              beforeVisit={stage === 1}
            />
          ),
        )}
        <div className="tot-l">
          <span>Paid, excluding GST</span>
          <span className="price">{inr(b.total)}</span>
        </div>
      </div>
    </>
  );
}
