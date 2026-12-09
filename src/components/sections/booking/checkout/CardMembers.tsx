'use client';

import { useRef } from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { useBookingUI } from '@/hooks/useBookingUI';
import { CARD_RULE, cardById } from '@/data/booking/cards';
import { cart } from '@/lib/booking/cart';
import { cardItem, cardNames } from '@/lib/booking/checkout';
import { afterDraw, flashRow } from '@/lib/booking/fx';
import { cardBlock, people, person } from '@/lib/booking/rules';
import type { CardItem, Person } from '@/types/booking';

interface CardMembersProps {
  /** Your name as typed (the card's names are matched on it). */
  me: string;
  /** Redraw the details step. */
  redraw: () => void;
}

/**
 * A card belongs to named people, not to a phone number. Individual: one person. Couple: any two people.
 * Family: two adults and two children aged 7 to 17.
 */
export function CardMembers({ me, redraw }: CardMembersProps) {
  const { addFamily } = useBookingUI();
  const box = useRef<HTMLDivElement>(null);
  const c = cardItem();
  if (!c) return <div id="cardwho" ref={box}></div>;
  const k = cardById(c.id);
  const size = k?.people ?? 1;
  if (!c.holders) c.holders = ['me'];
  cardNames(c, me);
  const holders = c.holders;
  const full = holders.length >= size;
  const why = (p: Person): string =>
    holders.includes(p.id) || size === 1
      ? ''
      : cardBlock(
          c.id,
          holders.map((id) => person(id)),
          size,
          p,
        );
  const done = (card: CardItem) => {
    cardNames(card, me);
    cart.emit();
  };

  return (
    <div id="cardwho" ref={box}>
      <p className="sub-h">Card members</p>
      <div className="who-r open cw">
        <div className="who-l">
          <span className="who-n">{c.name}</span>
          <span className={`who-q${holders.length ? ' ok' : ''}`}>
            {size === 1
              ? holders.length
                ? 'In their name'
                : 'Who is it for?'
              : `${holders.length} of ${size} chosen`}
          </span>
        </div>
        <p className="meta cw-n">{CARD_RULE[c.id as keyof typeof CARD_RULE] || ''}</p>
        <div className="who-c" role="group" aria-label={`Who the ${c.name} is for`}>
          {people().map((p) => {
            const on = holders.includes(p.id);
            const w = why(p);
            return (
              <button
                key={p.id}
                type="button"
                className={`chip${on ? ' on' : ''}`}
                role={size === 1 ? 'radio' : 'checkbox'}
                aria-checked={on}
                data-ch={p.id}
                disabled={!!w}
                title={w || undefined}
                onClick={() => {
                  c.holders =
                    size === 1
                      ? [p.id]
                      : on
                        ? holders.filter((x) => x !== p.id)
                        : [...holders, p.id];
                  done(c);
                  afterDraw(() => flashRow(`[data-ch="${p.id}"]`, box.current));
                }}
              >
                {p.me ? 'You' : p.name}
                {w && <small>{w}</small>}
              </button>
            );
          })}
          <button
            type="button"
            className="chip add"
            data-chnew=""
            onClick={() =>
              addFamily({
                onSaved: (p) => {
                  if (size === 1) c.holders = [p.id];
                  else if (!full) c.holders = [...holders, p.id];
                  done(c);
                  redraw();
                },
              })
            }
          >
            <InlineIcon name="add" />
            New
          </button>
        </div>
      </div>
    </div>
  );
}
