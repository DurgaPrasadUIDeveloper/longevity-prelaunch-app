'use client';

import { useState } from 'react';
import { InlineIcon } from '@/components/ui/InlineIcon';
import { CARD_RULE, cardById } from '@/data/booking/cards';
import { useAccount } from '@/hooks/useAccount';
import { useBookingUI } from '@/hooks/useBookingUI';
import { addCardMembers } from '@/lib/booking/account';
import { cardBlock, people, person } from '@/lib/booking/rules';
import type { OwnedCard, Person } from '@/types/booking';

/** Add the remaining card members later (checkout lets a card start with only some of them). */
export function CardMembersEdit({ mc }: { mc: OwnedCard }) {
  const { u, mine, setMemOpen, saveAll } = useAccount();
  const { addFamily, toast } = useBookingUI();
  const [pick, setPick] = useState<string[]>([]);
  const size = cardById(mc.id)?.people ?? 1;
  const had = mc.holders || [];
  const now = [...had, ...pick];
  const why = (p: Person) =>
    now.includes(p.id)
      ? ''
      : cardBlock(mc.id, now.map((id) => person(id)).filter(Boolean), size, p);
  return (
    <section className="mem-ed" aria-label={`Add members to your ${mc.name}`}>
      <div className="who-l">
        <span className="who-n">Card members</span>
        <span className="who-q">{`${now.length} of ${size} chosen`}</span>
      </div>
      <p className="meta">{CARD_RULE[mc.id] || ''}</p>
      <div className="who-c" role="group" aria-label={`Who the ${mc.name} is for`}>
        {people().map((p) => {
          const fixed = had.includes(p.id);
          const on = fixed || pick.includes(p.id);
          const w = why(p);
          return (
            <button
              key={p.id}
              type="button"
              className={`chip${on ? ' on' : ''}${fixed ? ' fixed' : ''}`}
              role="checkbox"
              aria-checked={on}
              data-mp={p.id}
              disabled={fixed || !!w}
              title={fixed ? 'Already on the card' : w || undefined}
              onClick={() =>
                setPick(pick.includes(p.id) ? pick.filter((v) => v !== p.id) : [...pick, p.id])
              }
            >
              {p.me ? 'You' : p.name}
              {!fixed && w && <small>{w}</small>}
            </button>
          );
        })}
        <button type="button" className="chip add" data-mpnew="" onClick={() => addFamily({})}>
          <InlineIcon name="add" />
          New
        </button>
      </div>
      <div className="mem-ed-a">
        <button
          type="button"
          className="btn"
          data-mpsave=""
          disabled={!pick.length}
          onClick={() => {
            if (!addCardMembers(mine, pick, u.name)) return;
            saveAll();
            setMemOpen(false);
            toast('Card members saved');
          }}
        >
          Save card members
        </button>
        <button type="button" className="linkbtn" data-mpno="" onClick={() => setMemOpen(false)}>
          Cancel
        </button>
      </div>
    </section>
  );
}
