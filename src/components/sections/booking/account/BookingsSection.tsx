'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { cardById } from '@/data/booking/cards';
import { useAccount } from '@/hooks/useAccount';
import { count, forWho, pidOf, upcoming } from '@/lib/booking/account';
import { memberCard } from '@/lib/booking/cart';
import { person } from '@/lib/booking/rules';
import { bookingLink } from '@/lib/routes';
import { BookingsEmpty } from './BookingsEmpty';
import { CardMembersEdit } from './CardMembersEdit';
import { Journey } from './Journey';
import { PeopleChips } from './PeopleChips';

/** Bookings: your membership card, then each booking as a journey (for everyone, or one person). */
export function BookingsSection() {
  const { u, mine, who, open, memOpen, setMemOpen } = useAccount();
  // Opened from the overview: bring the picker or the cancel question into view.
  useEffect(() => {
    if (!open?.center) return;
    const raf = requestAnimationFrame(() =>
      document.querySelector('#pick, .ask')?.scrollIntoView({ block: 'center' }),
    );
    return () => cancelAnimationFrame(raf);
  }, [open]);
  const mc = memberCard();
  const cnt = (pid: string) =>
    count(
      mine
        .filter(upcoming)
        .reduce(
          (k, b) => k + b.items.filter((it) => it.type !== 'card' && pidOf(it, u) === pid).length,
          0,
        ),
      'upcoming',
      'upcoming',
    );
  const list = mine.filter((b) => b.items.some((i) => i.type !== 'card' && forWho(i, u, who)));
  const p = who !== 'all' ? person(who) : null;
  const left = mc ? (cardById(mc.id)?.people ?? 1) - (mc.holders || []).length : 0;

  return (
    <>
      <PeopleChips label="Show bookings for" cnt={cnt} />
      {mc && (
        <>
          <section className="mem">
            <div>
              <h2>{mc.name}</h2>
              <p>{`Member price on every eligible session and half price on food, until ${mc.untilLabel}.`}</p>
              {(mc.holderNames || []).length > 0 && (
                <p className="mem-w">{`${(mc.holderNames || []).length > 1 ? 'Card members' : 'Card member'}: ${(mc.holderNames || []).join(', ')}`}</p>
              )}
              {left > 0 && (mc.holders || []).length > 0 && !memOpen && (
                <p className="mem-w">
                  <button
                    type="button"
                    className="linkbtn"
                    data-memadd=""
                    onClick={() => setMemOpen(true)}
                  >
                    {`Add ${left === 1 ? 'one more member' : left + ' more members'}`}
                  </button>
                </p>
              )}
            </div>
            <Link className="btn" href={bookingLink.sessions()}>
              Book a session
            </Link>
          </section>
          {memOpen && <CardMembersEdit mc={mc} />}
        </>
      )}
      {list.length ? (
        list.map((b) => <Journey key={b.ref} b={b} />)
      ) : p ? (
        <BookingsEmpty text={`Nothing booked for ${p.me ? 'you' : p.name} yet.`} />
      ) : (
        !mc && <BookingsEmpty text="No bookings yet." />
      )}
    </>
  );
}
