'use client';

import { useAccount } from '@/hooks/useAccount';
import { people } from '@/lib/booking/rules';

interface PeopleChipsProps {
  label: string;
  /** A count under each name. */
  cnt?: (pid: string) => string;
}

/** Everyone / each person, to show one person's bookings or reports (only with family). */
export function PeopleChips({ label, cnt }: PeopleChipsProps) {
  const { who, setWho } = useAccount();
  const P = people();
  if (P.length < 2) return null;
  return (
    <div className="fam-chips pf-chips" role="group" aria-label={label}>
      <button
        type="button"
        aria-pressed={who === 'all'}
        data-who="all"
        onClick={() => setWho('all')}
      >
        Everyone
      </button>
      {P.map((p) => (
        <button
          key={p.id}
          type="button"
          aria-pressed={who === p.id}
          data-who={p.id}
          onClick={() => setWho(p.id)}
        >
          {p.me ? 'You' : p.name}
          {cnt && <small>{cnt(p.id)}</small>}
        </button>
      ))}
    </div>
  );
}
