'use client';

import Link from 'next/link';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { HELP, PREP } from '@/data/booking/account';
import { MAP_URL } from '@/data/booking/rules';
import { useAccount } from '@/hooks/useAccount';
import { WORDS, downloadIcs, firstName, isPast, nextUp, timedOf } from '@/lib/booking/account';
import { initials } from '@/lib/booking/rules';
import { prepSeen } from '@/lib/booking/storage';
import { dayLabel, hoursTo, inDays, label, longDay, sortKey } from '@/lib/booking/time';
import { bookingLink } from '@/lib/routes';
import { JxIcon } from './JxIcon';

/** The overview's first panel: the next visit with who is coming and a checklist, or nothing booked yet. */
export function NextVisitPanel() {
  const { u, mine, goTo } = useAccount();
  const L = nextUp(mine);
  if (!L.length) {
    const past = mine
      .filter((b) => !b.cancelReq && isPast(b))
      .map((b) => timedOf(b).slice(-1)[0])
      .filter(Boolean)
      .sort((x, y) => sortKey(y.obj).localeCompare(sortKey(x.obj)))[0];
    return (
      <section className="jx-pan fill jx-none" aria-label="Your next visit">
        <p className="cx-k">Next visit</p>
        <h2>Nothing booked yet.</h2>
        <p>{`${past ? `Your last visit was on ${dayLabel(past.obj.day)}. ` : ''}Book a Horizon to see where your body stands, or a session in the lounge.`}</p>
        <div className="jx-row">
          <Link className="btn" href={bookingLink.horizon()}>
            Book a Horizon
            <JxIcon name="arr" />
          </Link>
          <Link className="btn ghost" href={bookingLink.sessions()}>
            Book a session
          </Link>
        </div>
      </section>
    );
  }
  const { b } = L[0];
  const day = L[0].t.obj.day;
  const V = L.filter((x) => x.b === b && x.t.obj.day === day);
  const s0 = Math.min(...V.map((x) => x.t.obj.m));
  const e0 = Math.max(...V.map((x) => x.t.obj.m + x.t.dur));
  const hz = V.find((x) => x.it.type === 'horizon');
  const fast = V.some((x) => x.it.type === 'horizon' && x.it.fast === 'lounge');
  const prep: readonly string[] = hz ? PREP.horizon : PREP.sessionNext;
  const done = prepSeen.all()[b.ref] || [];
  const nDone = prep.filter((_, i) => done.includes(i)).length;
  const ng = new Set(V.map((x) => x.it.guest || u.name || 'You')).size;
  const soon = hoursTo(L[0].t.obj) < 24;
  const later = L.filter((x) => !V.includes(x)).slice(0, 3);
  const tick = (i: number) => {
    const o = prepSeen.all();
    const l = o[b.ref] || [];
    o[b.ref] = l.includes(i) ? l.filter((v) => v !== i) : [...l, i];
    prepSeen.set(o);
  };
  const ics = (
    <>
      <JxIcon name="dl" />
      Add to calendar
    </>
  );

  return (
    <section className="jx-pan fill jx-nv" aria-label="Your next visit">
      <div className="jx-ph2">
        <p className="cx-k">{`Next visit · ${inDays(day)}`}</p>
        <div className="jx-lks">
          <button type="button" className="jx-l" data-ics={b.ref} onClick={() => downloadIcs(b)}>
            {ics}
          </button>
          <a className="jx-l" href="#bookings">
            View booking
            <JxIcon name="arr" />
          </a>
        </div>
      </div>
      <h2 className="jx-date">{longDay(day)}</h2>
      <p className="jx-time">{`${label(s0)} - ${label(e0)}${ng > 1 ? ` · ${WORDS[ng] || ng} guests` : ''}`}</p>
      <div className="jx-cols">
        <ul className="jx-who">
          {V.map((x) => {
            const g = x.it.guest || u.name || 'You';
            const me = !x.it.guest || x.it.guest === u.name;
            return (
              <li key={x.t.key}>
                <span className="pf-av">{initials(g)}</span>
                <span>
                  <b>{x.t.name}</b>
                  <small>{`${me ? 'You' : firstName(g)}${x.it.type === 'horizon' && x.it.place ? ' · place ' + x.it.place : ''}`}</small>
                </span>
              </li>
            );
          })}
        </ul>
        <div className="jx-addr">
          <b>Yoda Longevity</b>
          Inorbit Mall Road, Madhapur, Hyderabad
          {fast && (
            <>
              <br />
              Fasting sample at the lounge when you arrive
            </>
          )}
        </div>
      </div>
      <div className="jx-chk">
        <p className="cx-k">{`Get ready · ${nDone} of ${prep.length} done`}</p>
        <ul>
          {prep.map((p, i) => (
            <li key={i}>
              <button
                type="button"
                role="checkbox"
                aria-checked={done.includes(i)}
                data-prep={`${b.ref}|${i}`}
                onClick={() => tick(i)}
              >
                <span className="cx-bx">
                  <InlineIcon name="check" />
                </span>
                <span className="cx-pt">{p}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="jx-row">
        <a className="btn" href={MAP_URL} target="_blank" rel="noopener">
          Directions
          <JxIcon name="arr" />
        </a>
        <span className="jx-u">
          {!b.cancelReq && !soon && (
            <button
              type="button"
              className="lk"
              data-go={`chg|${b.ref}|${L[0].t.key}`}
              onClick={() =>
                goTo('bookings', { ref: b.ref, key: L[0].t.key, kind: 'chg', center: true })
              }
            >
              Change time
            </button>
          )}
          <button
            type="button"
            className="lk"
            data-go={`cancel|${b.ref}`}
            onClick={() => goTo('bookings', { ref: b.ref, key: '', kind: 'cancel', center: true })}
          >
            Cancel booking
          </button>
          <button
            type="button"
            className="lk jx-mo"
            data-ics={b.ref}
            onClick={() => downloadIcs(b)}
          >
            Add to calendar
          </button>
        </span>
        {soon && !b.cancelReq && (
          <p className="cx-soon">
            Less than 24 hours to go. To change the time, call{' '}
            <a href={`tel:${HELP.tel}`}>{HELP.phone}</a>.
          </p>
        )}
      </div>
      {later.length > 0 && (
        <div className="jx-later">
          <p className="cx-k">Also booked</p>
          {later.map((x) => (
            <p key={x.b.ref + x.t.key}>
              <b>{`${dayLabel(x.t.obj.day)}, ${label(x.t.obj.m)}`}</b>
              {`${x.t.name}${x.it.guest && x.it.guest !== u.name ? ' · ' + firstName(x.it.guest) : ''}`}
            </p>
          ))}
        </div>
      )}
    </section>
  );
}
