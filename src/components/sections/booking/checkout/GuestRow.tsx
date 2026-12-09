'use client';

import { InlineIcon } from '@/components/ui/InlineIcon';
import { cart } from '@/lib/booking/cart';
import { fits, ineligible, people, person, rule, sexBad, sexFor } from '@/lib/booking/rules';
import type { CartItem, Person } from '@/types/booking';
import { NewGuestForm } from './NewGuestForm';

interface GuestRowProps {
  it: CartItem;
  i: number;
  /** The chips show (when tapped, or when nobody is chosen yet). */
  open: boolean;
  /** The inline "New" form shows. */
  adding: boolean;
  onToggle: () => void;
  onPick: (pid: string) => void;
  onNew: () => void;
  onAdded: (pid: string) => void;
}

/** Why a person cannot have this item, in full (title) and short (in the chip). */
function whyNot(it: CartItem, q: Person): { why: string; short: string } {
  const r = rule(it);
  const own = (q.me ? 'You have' : q.name + ' has') + ' ';
  const why = !fits(it, q)
    ? ineligible(it, q) || r?.[2] || ''
    : it.type === 'horizon' &&
        cart.items.some((x) => x !== it && x.type === 'horizon' && x.pid === q.id)
      ? `${own}a Horizon in this visit`
      : it.type !== 'horizon' &&
          cart.items.some((x) => x !== it && x.type === it.type && x.id === it.id && x.pid === q.id)
        ? `${own}${it.name} already`
        : '';
  const short = !why
    ? ''
    : sexBad(it, q)
      ? `For ${sexFor(it) === 'm' ? 'men' : 'women'}`
      : !fits(it, q)
        ? r && r[0] >= 18
          ? '18+'
          : `Ages ${r?.[0]}–${r?.[1]}`
        : it.type === 'horizon'
          ? 'Has a Horizon'
          : 'Already added';
  return { why, short };
}

/** One item and who it is for. */
export function GuestRow({ it, i, open, adding, onToggle, onPick, onNew, onAdded }: GuestRowProps) {
  const p = person(it.pid);
  return (
    <div className={`who-r${open ? ' open' : ''}`}>
      <div className="who-l">
        <span className="who-n">{it.name}</span>
        {p ? (
          <button
            type="button"
            className="who-p"
            data-wo={i}
            aria-expanded={open}
            onClick={onToggle}
          >
            {p.me ? 'You' : p.name}
            <InlineIcon name="expand_more" />
          </button>
        ) : (
          <span className="who-q">Who is it for?</span>
        )}
      </div>
      {open && (
        <div className="who-c" role="radiogroup" aria-label={`Who ${it.name} is for`}>
          {people().map((q) => {
            const { why, short } = whyNot(it, q);
            const nm = q.me ? 'You' : q.name;
            return (
              <button
                key={q.id}
                type="button"
                className={`chip${it.pid === q.id ? ' on' : ''}`}
                role="radio"
                aria-checked={it.pid === q.id}
                data-pick={`${i}|${q.id}`}
                disabled={!!why}
                title={why || undefined}
                aria-label={why ? `${nm}, ${why}` : undefined}
                onClick={() => onPick(q.id)}
              >
                {nm}
                {short && <small>{short}</small>}
              </button>
            );
          })}
          <button
            type="button"
            className={`chip add${adding ? ' on' : ''}`}
            data-new={i}
            onClick={onNew}
          >
            <InlineIcon name="add" />
            New
          </button>
        </div>
      )}
      {adding && <NewGuestForm it={it} onAdded={onAdded} />}
    </div>
  );
}
