'use client';

import Link from 'next/link';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { cardById, cards } from '@/data/booking/cards';
import { useAccount } from '@/hooks/useAccount';
import { useBookingUI } from '@/hooks/useBookingUI';
import { WORDS, andJoin, firstName, putCardInVisit } from '@/lib/booking/account';
import { cart, memberCard } from '@/lib/booking/cart';
import { inr } from '@/lib/booking/rules';
import { bookingLink } from '@/lib/routes';
import type { CardId } from '@/types/booking';
import { MemberCard } from '../MemberCard';
import { JxIcon } from './JxIcon';

/** Membership on the overview: your card and who is on it, or the three cards to add to the visit. */
export function MembershipPanel() {
  const { goTo, setMemOpen } = useAccount();
  const { toast, openCart } = useBookingUI();
  const mc = memberCard();
  if (mc) {
    const k = cardById(mc.id);
    const hs = (mc.holderNames || []).map(firstName);
    const left = (k?.people ?? 1) - (mc.holders || []).length;
    const places =
      left === 1
        ? 'One place'
        : String(WORDS[left] || left).replace(/^./, (c) => c.toUpperCase()) + ' places';
    return (
      <section className="jx-pan deep jx-mem">
        <small>Membership</small>
        <h2>{`${mc.name} member`}</h2>
        <p>
          {`Valid until ${mc.untilLabel}. ${hs.length ? `${andJoin(hs)} ${hs.length > 1 ? 'are' : 'is'} on the card.${left > 0 ? ` ${places} left.` : ''}` : 'Member price on every eligible session and half price on food.'}`}
        </p>
        <div className="jx-row">
          <Link className="btn" href={bookingLink.sessions()}>
            Book a session
            <JxIcon name="arr" />
          </Link>
          {left > 0 && hs.length > 0 && (
            <button
              type="button"
              className="lk"
              data-go="mem"
              onClick={() => {
                setMemOpen(true);
                goTo('bookings');
              }}
            >
              Add a member
            </button>
          )}
        </div>
      </section>
    );
  }
  const inC = cart.items.find((i) => i.type === 'card')?.id;
  const add = (id: CardId) => {
    const k = cardById(id);
    if (!k) return;
    const was = putCardInVisit(k);
    toast(
      was
        ? `Switched to the ${k.name} card.`
        : `${k.name} card added. Member prices now apply to sessions.`,
    );
    setTimeout(() =>
      document.querySelector<HTMLElement>('.jx-tier.on .btn')?.focus({ preventScroll: true }),
    );
  };
  const row = (term: string, def: string) => (
    <div>
      <dt>{term}</dt>
      <dd>{def}</dd>
    </div>
  );
  return (
    <section className="jx-pan deep jx-mem jx-buy" aria-label="Membership cards">
      <small>Membership</small>
      <h2>One card, one year.</h2>
      <p>Half the fee on wellness sessions and half price on food at Yoda, all year.</p>
      <div className="jx-tiers">
        {cards.map((k) => (
          <article key={k.id} className={`jx-tier${inC === k.id ? ' on' : ''}`}>
            <MemberCard id={k.id} name={k.name} tilt />
            <div className="jx-tb">
              <h3>{`${k.name} card`}</h3>
              <p className="jx-pr">
                <span className="price">{inr(k.price)}</span> a year
              </p>
              <dl className="jx-ft">
                {row('Who', k.who)}
                {row('Wellness sessions', 'Half the fee')}
                {row('Food at Yoda', 'Half price')}
                {row('Visits', 'As many as you like')}
              </dl>
              {inC === k.id ? (
                <button type="button" className="btn inv" data-cart-open="" onClick={openCart}>
                  <span>
                    <InlineIcon name="check" />
                    In your visit
                  </span>
                  <JxIcon name="arr" />
                </button>
              ) : (
                <button
                  type="button"
                  className={inC ? 'btn sw' : 'btn'}
                  data-card={k.id}
                  onClick={() => add(k.id)}
                >
                  {inC ? 'Switch to this card' : 'Add to your visit'}
                  <JxIcon name="arr" />
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
      <p className="jx-note">
        Member prices are for the people on the card. Horizon assessments are not included. A
        clinician checks suitability for children on a family card.
      </p>
    </section>
  );
}
